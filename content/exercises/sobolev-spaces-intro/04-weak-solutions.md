---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[막대를 이어 붙이는 차례와 전체 저항]
$\Omega = (0, 1)$이고 $\gamma : \Omega \to \mathbb{R}$가 상자마다 적분가능하며 $0 < c \le \gamma \le C$라 하자. $u$를 $-\operatorname{div}(\gamma\operatorname{grad} u) = 0$의, 경계값이 $J_\Omega x$인 약한 해라 하고
$$
a(v, w) = \langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}w \rangle
$$
로 쓴다.

1. $\kappa = \Bigl(\int_0^1 \frac1\gamma\Bigr)^{-1}$이라 할 때 $\mathsf{D}u = J_\Omega(\kappa/\gamma)$이고 $a(u, u) = \kappa$임을 보여라.
2. $\gamma(x) = 1 + x$일 때 $u$를 주는 함수와 $a(u, u)$를 구하고, $v = J_\Omega x$의 $a(v, v)$와 비교하라.
3. $\Omega$를 열린구간 유한 개로 나누어(나누는 점은 빼고) 어떤 구간에서는 $\gamma = 1$, 나머지에서는 $\gamma = 4$라 하자. $\gamma = 1$인 구간의 길이의 합이 $\frac12$이면 $a(u, u)$는 구간의 차례와 개수에 관계없이 $\frac85$임을 보여라.
4. 3의 $\gamma$로 $Q = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$에서 계수를 $x$에서의 값이 $\gamma(x_1)$인 함수로 하고, 경계값을 $J_Qx_2$로 하자. $f = 0$, $F = 0$인 약한 해와 그 에너지 $\langle \mathsf{D}u, \mathsf{M}_\gamma\mathsf{D}u \rangle$를 구하라.
:::

:::solution
**1.** $t$를 $1/t$로 보내는 함수는 $[c, C]$에서 연속이므로 $1/\gamma$은 유계이고 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (v)). [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (3)에 의해
$$
h(t) = \kappa\int_0^t \frac1\gamma
$$
로 정한 $h$는 연속이고 $J_\Omega h \in \mathbf{H}^1(\Omega)$이며 $\mathsf{D}(J_\Omega h) = J_\Omega(\kappa/\gamma)$이다. $h(0) = 0$, $h(1) = 1$이므로 $J_\Omega h$의 경계값은 $J_\Omega x$이다([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3)). 또 $v \in \mathbf{H}^1_0(\Omega)$이면
$$
\begin{aligned}
a(v, J_\Omega h) &= \langle \mathsf{D}v, J_\Omega(\gamma \cdot \kappa/\gamma) \rangle \\
&= \kappa\langle \mathsf{D}v, J_\Omega1 \rangle = 0
\end{aligned}
$$
이다([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)). 약한 해는 하나뿐이므로([[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]의 (1)) $u = J_\Omega h$이다. 그리고
$$
a(u, u) = \int_0^1 \gamma \cdot \frac{\kappa^2}{\gamma^2} = \kappa^2 \cdot \frac1\kappa = \kappa
$$
이다.

**2.** $\int_0^t \frac{dx}{1 + x} = \ln(1 + t)$이므로 $u$를 주는 함수는 $\dfrac{\ln(1 + t)}{\ln 2}$이고
$$
a(u, u) = \frac{1}{\ln 2} = 1.4426\cdots
$$
이다. $a(v, v) = \int_0^1 (1 + x)\,dx = \frac32$가 더 크다. $v$의 경계값도 $J_\Omega x$이므로 이것은 0 이 아닌 경계값의 (3)과 맞는다.

**3.** 나누는 점에서의 값은 적분을 바꾸지 않으므로
$$
\int_0^1 \frac1\gamma = \frac12 \cdot 1 + \frac12 \cdot \frac14 = \frac58
$$
이고, 이 값은 길이의 합에만 달려 있다. 1에 의해 $a(u, u) = \frac85$이다.

**4.** 약한 해는 $u = J_Qx_2$이다. $\mathsf{D}u = (0, J_Q1)$이므로 $\mathsf{M}_\gamma\mathsf{D}u = (0, J_Q\gamma)$이다. $\varphi \in C_c^1(Q)$이면 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)와 (3)에 의해
$$
\begin{aligned}
&\langle \mathsf{D}_2(J_Q\varphi), J_Q\gamma \rangle \\
&\ = \int_0^1 \gamma(x_1)\Bigl(\int_0^1 \partial_2\varphi\,dx_2\Bigr)dx_1 \\
&\ = 0
\end{aligned}
$$
이다. 안쪽 적분은 양 끝의 값 $0$의 차이기 때문이다. 따라서 $u$는 방정식을 약한 꼴로 만족하고 경계값은 $J_Qx_2$이다. 에너지는
$$
\int_Q \gamma(x_1)\,dx = \frac12 \cdot 1 + \frac12 \cdot 4 = \frac52
$$
이다. 1에서는 경계값이 층을 가로질러 변하고 여기서는 층을 따라 변한다. 앞의 것은 $\gamma$의 조화평균 $\frac85$, 뒤의 것은 산술평균 $\frac52$를 준다.
:::

:::exercise[영역과 힘이 함께 대칭일 때]
$\Omega \subseteq \mathbb{R}^n$이 유계 열린집합이고, $R$는 직교행렬이며 $T(x) = Rx$가 $T(\Omega) = \Omega$를 만족한다고 하자. $T$를 $\Omega$에서 $\Omega$로의 미분동형으로 본다. $f \in \mathbf{L}^2(\Omega)$이고 $u$를 $-\operatorname{lap} u = f$의 디리클레 문제의 약한 해라 하자.

1. $\sigma \in \{1, -1\}$이고 $T^*f = \sigma f$이면 $T^*u = \sigma u$임을 보여라.
2. $T(x) = (-x_1, x_2, \dots, x_n)$이고 $T^*f = -f$이면 $\langle u, J_\Omega1 \rangle = 0$임을 보여라.
3. $\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $f = J_\Omega x_1$일 때 $u$를 구하고 1을 확인하라.
:::

:::solution
**1.** [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (4)에 의해 $T^*$와 $(T^*)^{-1} = (T^{-1})^*$은 $\mathbf{H}^1_0(\Omega)$의 원소를 $\mathbf{H}^1_0(\Omega)$의 원소로 보낸다. $R^{-1}R^{-T}$는 단위행렬이고 $|\det R| = 1$이므로 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (3)에 의해 모든 $v, w \in \mathbf{H}^1(\Omega)$에서
$$
\langle \mathsf{D}v, \mathsf{D}w \rangle = \langle \mathsf{D}(T^*v), \mathsf{D}(T^*w) \rangle
$$
이다. $T^*$는 $\mathbf{L}^2(\Omega)$의 내적도 보존한다([[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (3)).

$v \in \mathbf{H}^1_0(\Omega)$라 하고 $v = T^*v_1$, $v_1 \in \mathbf{H}^1_0(\Omega)$로 쓰자. 그러면
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}(T^*u) \rangle \\
&\quad = \langle \mathsf{D}v_1, \mathsf{D}u \rangle = \langle v_1, f \rangle \\
&\quad = \langle T^*v_1, T^*f \rangle = \langle v, \sigma f \rangle
\end{aligned}
$$
이다. 곧 $T^*u$는 오른쪽이 $\sigma f$인 디리클레 문제의 약한 해이다. $\sigma u$도 그렇다. 약한 해는 하나뿐이므로([[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)) $T^*u = \sigma u$이다.

**2.** 1에 의해 $T^*u = -u$이고 $T^*(J_\Omega1) = J_\Omega1$이다. $T^*$는 내적을 보존하므로
$$
\begin{aligned}
\langle u, J_\Omega1 \rangle &= \langle T^*u, T^*(J_\Omega1) \rangle \\
&= -\langle u, J_\Omega1 \rangle
\end{aligned}
$$
이고, 따라서 이 값은 $0$이다.

**3.** $w(x) = \frac18x_1(1 - \lVert x \rVert^2)$이라 하자. $\operatorname{lap}(x_1\lVert x \rVert^2) = 8x_1$이므로 $-\operatorname{lap} w = x_1$이다. $w$는 $\overline{\Omega}$에서 연속이고 경계에서 $0$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega w$이다. $T(x) = (-x_1, x_2)$이면 $T^*f = -f$이고, 실제로 $w(T(x)) = -w(x)$이므로 $T^*u = -u$이다.
:::

:::exercise[큰 영역의 해와 작은 영역의 해]
$\Omega \subseteq \Omega' \subseteq \mathbb{R}^n$이 유계 열린집합이라 하자.

1. $a, b \in \mathbf{L}^2(\Omega)$가 $a \ge 0$, $b \ge 0$이면 $(a - b)^+ \le a$임을 보여라. 또 $w \in \mathbf{L}^2(\Omega')$이 $w \ge 0$이면 $\operatorname{ext}_{\Omega'}(\operatorname{res}_\Omega w) \le w$임을 보여라.
2. $f \in \mathbf{L}^2(\Omega')$이 $f \ge 0$이라 하자. $-\operatorname{lap} u = \operatorname{res}_\Omega f$의 $\Omega$에서의 디리클레 문제의 약한 해를 $u$, $-\operatorname{lap} u' = f$의 $\Omega'$에서의 디리클레 문제의 약한 해를 $u'$이라 하자. $0 \le \operatorname{ext}_{\Omega'}u \le u'$임을 보여라.
3. $f = J1$일 때의 약한 해 $u$에 대하여 $\tau(\Omega) = \langle u, J_\Omega1 \rangle$로 쓰자. 반지름이 $r$인 원판의 $\tau$를 구하고, 변의 길이가 $1$인 정사각형의 $\tau$가 $\frac{\pi}{128}$ 이상 $\frac{\pi}{32}$ 이하임을 보여라.
:::

:::solution
[[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]를 "부호 항목"이라 부른다.

**1.** $0$ 이상인 원소 $a$에 대하여, $J_\Omega\varphi_m$이 $a$로 수렴하는 $\varphi_m \in C_c(\Omega)$를 잡으면 $J_\Omega(\varphi_m^+) = (J_\Omega\varphi_m)^+$는 $a^+ = a$로 수렴한다(부호 항목의 (1)의 (i)과 (4)의 (i)). 따라서 $0$ 이상인 원소는 $0$ 이상인 $C_c(\Omega)$의 함수가 주는 원소의 극한이다. $\varphi, \psi \ge 0$이면 점마다 $(\varphi - \psi)^+ \le \varphi$이므로 $a = J_\Omega\varphi$, $b = J_\Omega\psi$일 때 첫째 부등식이 성립한다. $(a, b)$를 $a - (a - b)^+$로 보내는 사상은 연속이고 $0$ 이상인 원소의 집합은 닫혀 있으므로(부호 항목의 (4)의 (ii)) 일반의 경우도 성립한다.

둘째 부등식에서 $0 \le \varphi \in C_c(\Omega')$이라 하자. $w = J_{\Omega'}\psi$, $0 \le \psi \in C_c(\Omega')$이면
$$
\begin{aligned}
&\langle w - \operatorname{ext}_{\Omega'}(\operatorname{res}_\Omega w), J_{\Omega'}\varphi \rangle \\
&\quad = \int_{\Omega'} \psi\varphi - \int_\Omega \psi\varphi \ge 0
\end{aligned}
$$
이다([[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (ii)). 왼쪽은 $w$에 대하여 연속이므로 모든 $w \ge 0$에서 성립한다.

**2.** [[weak-maximum-principle-for-weak-solutions|약한 해의 비교 원리]]의 (2)에 의해 $u \ge 0$이고 $u' \ge 0$이다. $v = \operatorname{res}_\Omega u'$이라 하자. $v \ge 0$이고, [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (5)의 (i)에 의해 $v \in \mathbf{H}^1(\Omega)$는 $\Omega$에서 $-\operatorname{lap} v = \operatorname{res}_\Omega f$를 약한 꼴로 만족한다. 1에 의해
$$
0 \le (u - v)^+ \le u
$$
이고 $u \in \mathbf{H}^1_0(\Omega)$이므로 [[positive-part-in-h1|양의 부분과 절댓값]]의 (2)에 의해 $(u - v)^+ \in \mathbf{H}^1_0(\Omega)$이다. 비교 원리의 (2)를 오른쪽이 같은 두 해 $u$, $v$에 쓰면 $u \le v$이다. 영 연장은 $0$ 이상인 원소를 $0$ 이상인 원소로 보내므로 1과 합쳐
$$
0 \le \operatorname{ext}_{\Omega'}u \le \operatorname{ext}_{\Omega'}(\operatorname{res}_\Omega u') \le u'
$$
이다.

**3.** $B(p, r) \subseteq \mathbb{R}^2$에서 $\frac14(r^2 - \lVert x - p \rVert^2)$은 경계에서 $0$이고 $-\operatorname{lap}$이 $1$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 약한 해를 준다. 따라서
$$
\begin{aligned}
\tau(B(p, r)) &= 2\pi\int_0^r \frac{r^2 - \rho^2}{4}\,\rho\,d\rho \\
&= \frac{\pi r^4}{8}
\end{aligned}
$$
이다([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)).

$\Omega \subseteq \Omega'$이면 2에 의해
$$
\begin{aligned}
\tau(\Omega) &= \langle u, \operatorname{res}_\Omega(J_{\Omega'}1) \rangle \\
&= \langle \operatorname{ext}_{\Omega'}u, J_{\Omega'}1 \rangle \\
&\le \langle u', J_{\Omega'}1 \rangle = \tau(\Omega')
\end{aligned}
$$
이다. 변의 길이가 $1$인 정사각형은 중심이 같은 반지름 $\frac12$인 열린 원판을 포함하고 반지름 $\frac{1}{\sqrt2}$인 열린 원판에 포함된다. 그 둘의 $\tau$는 $\frac\pi8 \cdot \frac1{16} = \frac{\pi}{128}$와 $\frac\pi8 \cdot \frac14 = \frac{\pi}{32}$이다.
:::

:::exercise[정사각형의 해를 모르고 적분을 가두기]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이고 $u$를 $-\operatorname{lap} u = J_\Omega1$의 디리클레 문제의 약한 해라 하자. $\tau = \langle u, J_\Omega1 \rangle$로 쓴다.

1. $\tau = \lVert \mathsf{D}u \rVert^2$이고, $0$이 아닌 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \tau \ge \frac{\langle v, J_\Omega1 \rangle^2}{\lVert \mathsf{D}v \rVert^2}
   $$
   임을 보여라.
2. $G : \Omega \to \mathbb{R}^2$가 연속미분가능하고 $G_1$, $G_2$와 그 편도함수가 유계이며 $\Omega$의 모든 점에서 $\operatorname{div} G = -1$이면
   $$
   \tau \le \int_\Omega \lVert G(x) \rVert^2\,dx
   $$
   임을 보여라.
3. $\frac{5}{144} \le \tau \le \frac{1}{24}$임을 보여라.
:::

:::solution
**1.** 약한 해의 식에 $v = u$를 넣으면 $\lVert \mathsf{D}u \rVert^2 = \langle u, J_\Omega1 \rangle = \tau$이다([[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)). $v \in \mathbf{H}^1_0(\Omega)$이면
$$
\begin{aligned}
\langle v, J_\Omega1 \rangle^2 &= \langle \mathsf{D}v, \mathsf{D}u \rangle^2 \\
&\le \lVert \mathsf{D}v \rVert^2\,\tau
\end{aligned}
$$
이다. $v \ne 0$이면 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $\lVert \mathsf{D}v \rVert > 0$이므로 나눌 수 있다.

**2.** $J_\Omega G = (J_\Omega G_1, J_\Omega G_2)$라 하자. $G_j$와 편도함수가 유계이므로 $J_\Omega G_j \in \mathbf{H}^1(\Omega)$이고, [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해
$$
\begin{aligned}
\langle \mathsf{D}u, J_\Omega G \rangle &= -\sum_{j=1}^{2} \langle u, J_\Omega(\partial_jG_j) \rangle \\
&= \langle u, J_\Omega1 \rangle = \tau
\end{aligned}
$$
이다. 코시–슈바르츠 부등식과 1에 의해 $\tau \le \sqrt\tau\,\lVert J_\Omega G \rVert$이다. 따라서 $\tau \le \lVert J_\Omega G \rVert^2$이고, 오른쪽이 $G$의 크기의 제곱의 적분이다.

**3.** 아래쪽: $v$를 $x_1(1 - x_1)x_2(1 - x_2)$가 주는 원소라 하자. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $v \in \mathbf{H}^1_0(\Omega)$이다.
$$
\begin{gathered}
\int_0^1 t(1 - t)\,dt = \frac16, \\
\int_0^1 t^2(1 - t)^2\,dt = \frac{1}{30}, \\
\int_0^1 (1 - 2t)^2\,dt = \frac13
\end{gathered}
$$
이므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 $\langle v, J_\Omega1 \rangle = \frac{1}{36}$이고
$$
\lVert \mathsf{D}v \rVert^2 = 2 \cdot \frac13 \cdot \frac{1}{30} = \frac{1}{45}
$$
이다. 1에 의해 $\tau \ge \frac{45}{36^2} = \frac{5}{144}$이다.

위쪽: $G(x) = \frac12\bigl(\frac12 - x_1,\ \frac12 - x_2\bigr)$이면 $\operatorname{div} G = -1$이고
$$
\begin{aligned}
\int_\Omega \lVert G \rVert^2 &= 2 \cdot \frac14\int_0^1 \Bigl(\frac12 - t\Bigr)^2\,dt \\
&= \frac12 \cdot \frac{1}{12} = \frac{1}{24}
\end{aligned}
$$
이다. 2에 의해 $\tau \le \frac{1}{24}$이다.

$\frac{5}{144} = 0.0347\cdots$이고 $\frac{1}{24} = 0.0416\cdots$이다. 앞 문제에서 원판과 비교하여 얻은 $\frac{\pi}{128} = 0.0245\cdots$와 $\frac{\pi}{32} = 0.0981\cdots$보다 훨씬 좁다. 아래쪽은 경계 조건을 지키는 원소로, 위쪽은 방정식을 지키는 벡터장으로 얻었다.
:::

:::exercise[가운데가 잘 통하는 원판]
$\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $k > 0$이라 하자. $\gamma_k$는 $\lVert x \rVert \le \frac12$에서 $k$, $\frac12 < \lVert x \rVert < 1$에서 $1$이다. $u_k$를 $-\operatorname{div}(\gamma_k\operatorname{grad} u) = J_\Omega1$의 디리클레 문제의 약한 해라 하자.

1. $u_k$를 주는 연속함수를 구하라.
2. $\langle \mathsf{D}u_k, \mathsf{M}_{\gamma_k}\mathsf{D}u_k \rangle = \frac{\pi}{128}\bigl(15 + \frac1k\bigr)$임을 보여라.
3. $u_\infty$를 $\min\{\frac{3}{16}, \frac14(1 - \lVert x \rVert^2)\}$이 주는 원소라 하자. $\lVert \mathsf{D}(u_k - u_\infty) \rVert$를 구하고, $k \to \infty$일 때 $u_k$가 $\mathbf{H}^1(\Omega)$에서 $u_\infty$로 수렴함을 보여라.
:::

:::solution
$\rho = \lVert x \rVert$로 쓴다.

**1.** $\rho$에만 따르는 해를 찾는다. 평면에서 $\operatorname{lap}(\rho^2) = 4$이므로
$$
\begin{aligned}
&\bigl(\rho \le \tfrac12\bigr) \\
&\quad w(x) = \frac{3}{16} + \frac{1}{4k}\Bigl(\frac14 - \rho^2\Bigr), \\
&\bigl(\tfrac12 \le \rho \le 1\bigr) \\
&\quad w(x) = \frac14(1 - \rho^2)
\end{aligned}
$$
로 두자. $\rho = \frac12$에서 두 식은 모두 $\frac{3}{16}$이다. 안에서는 $-k\operatorname{lap} w = 1$, 밖에서는 $-\operatorname{lap} w = 1$이다. 원 $\rho = \frac12$ 위의 점에서 바깥쪽 법선 방향의 도함수는 안쪽 식이 $-\frac{\rho}{2k} = -\frac{1}{4k}$, 바깥쪽 식이 $-\frac\rho2 = -\frac14$이므로 안쪽의 $k$배가 바깥쪽과 같다. 두 식은 모두 $\mathbb{R}^2$에서 매끄러운 함수이므로 [[transmission-conditions|두 물질이 맞닿은 면의 조건]]의 (1)에 의해 $J_\Omega w$는 방정식을 약한 꼴로 만족한다.

$w$는 $\overline{\Omega}$에서 연속이고 $\rho = 1$에서 $0$이며, 원 $\rho = \frac12$ 밖에서 연속미분가능하고 편도함수가 유계이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이다. 약한 해는 하나뿐이므로 $u_k = J_\Omega w$이다.

**2.** 기울기의 크기는 안에서 $\frac{\rho}{2k}$, 밖에서 $\frac\rho2$이다. [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해
$$
\begin{aligned}
&\langle \mathsf{D}u_k, \mathsf{M}_{\gamma_k}\mathsf{D}u_k \rangle \\
&\ = 2\pi k\int_0^{1/2} \frac{\rho^3}{4k^2}\,d\rho + 2\pi\int_{1/2}^1 \frac{\rho^3}{4}\,d\rho \\
&\ = \frac{\pi}{128k} + \frac{15\pi}{128}
\end{aligned}
$$
이다. $k = 1$이면 $\frac\pi8$이다.

**3.** $\frac14(1 - \rho^2) \ge \frac{3}{16}$인 것은 정확히 $\rho \le \frac12$일 때이다. 그래서 $u_\infty$를 주는 함수는 안에서 상수 $\frac{3}{16}$이고 밖에서 $u_k$의 것과 같다. 1과 같은 까닭으로 $u_\infty \in \mathbf{H}^1_0(\Omega)$이고
$$
\begin{aligned}
\lVert \mathsf{D}(u_k - u_\infty) \rVert^2 &= 2\pi\int_0^{1/2} \frac{\rho^3}{4k^2}\,d\rho \\
&= \frac{\pi}{128k^2}
\end{aligned}
$$
이다. 곧 $\lVert \mathsf{D}(u_k - u_\infty) \rVert = \frac1k\sqrt{\frac{\pi}{128}}$이고, $k \to \infty$일 때 $0$으로 수렴한다. $u_k - u_\infty \in \mathbf{H}^1_0(\Omega)$이므로 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\mathbf{H}^1$의 노름도 $0$으로 수렴한다. 아주 잘 통하는 가운데 부분에서는 해가 평평해진다.
:::

:::exercise[포물선 하나로 하는 갤러킨 근사]
$\Omega = (0, 1)$이고 $u$를 $-\operatorname{lap} u + u = J_\Omega1$의 디리클레 문제의 약한 해라 하자. 곧 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{gathered}
a(v, u) = \langle v, J_\Omega1 \rangle, \\
a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle + \langle v, w \rangle
\end{gathered}
$$
이다. $b$를 $x(1 - x)$가 주는 원소, $V$를 $b$의 생성이라 하자.

1. $V$에서의 갤러킨 근사 $u_V$를 구하라.
2. $u$를 주는 함수와 $a(u, u)$를 구하라.
3. $\lVert u - u_V \rVert_{\mathbf{H}^1}$을 유효숫자 두 자리까지 구하라. 이것으로 $x = \frac12$에서 두 연속함수의 값의 차이가 $0.0021$보다 작음을 보이고, 실제의 차이와 비교하라.
:::

:::solution
$a$는 $\mathbf{H}^1_0(\Omega)$에서 $\mathbf{H}^1$의 내적이므로 상수 $1$로 유계이고 상수 $1$로 강압적이며 대칭이다.

**1.** $b \in \mathbf{H}^1_0(\Omega)$이고([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3))
$$
\begin{aligned}
a(b, b) &= \int_0^1 (1 - 2x)^2\,dx \\
&\quad + \int_0^1 x^2(1 - x)^2\,dx \\
&= \frac13 + \frac1{30} = \frac{11}{30}
\end{aligned}
$$
이며 $\langle b, J_\Omega1 \rangle = \frac16$이다. [[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]의 (5)에 의해 $u_V = sb$인 $s$는 $\frac{11}{30}s = \frac16$의 해이므로 $s = \frac{5}{11}$이고 $u_V = \frac{5}{11}b$이다.

**2.** $h(x) = 1 - \dfrac{\cosh(x - 1/2)}{\cosh(1/2)}$라 하자. $-h'' + h = 1$이고 $h(0) = h(1) = 0$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega h$이다. 약한 해의 식에 $v = u$를 넣으면
$$
\begin{aligned}
a(u, u) &= \langle u, J_\Omega1 \rangle = \int_0^1 h \\
&= 1 - \frac{2\sinh(1/2)}{\cosh(1/2)}
\end{aligned}
$$
이고, 이 값은 $0.0757656\cdots$이다.

**3.** $a(u_V, u_V) = \langle u_V, J_\Omega1 \rangle = \frac{5}{11} \cdot \frac16 = \frac{5}{66} = 0.0757575\cdots$이다. 갤러킨 방법과 세아의 보조정리의 (3)의 (ii)에 의해
$$
\begin{aligned}
\lVert u - u_V \rVert_{\mathbf{H}^1}^2 &= a(u, u) - a(u_V, u_V) \\
&= 8.109\cdots \times 10^{-6}
\end{aligned}
$$
이므로 $\lVert u - u_V \rVert_{\mathbf{H}^1}$은 약 $0.0028$이고 $0.0029$보다 작다.

$u - u_V$를 주는 연속함수를 $e$라 하면 $e(0) = 0$이므로 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)에 의해
$$
\begin{aligned}
\bigl|e\bigl(\tfrac12\bigr)\bigr| &\le \bigl(\tfrac12\bigr)^{1/2}\lVert \mathsf{D}(u - u_V) \rVert \\
&\le \frac{0.0029}{\sqrt2} < 0.0021
\end{aligned}
$$
이다. 실제로는 $h(\frac12) = 1 - \frac{1}{\cosh(1/2)} = 0.11318\cdots$이고 $\frac{5}{11} \cdot \frac14 = \frac{5}{44} = 0.11363\cdots$이므로 차이는 약 $0.00046$이다.
:::

:::exercise[영차항을 뺀 해와 비교하기]
$\Omega \subseteq \mathbb{R}^n$이 유계 열린집합이고 $(A, c_0)$이 $\Omega$에서 계수의 조건을 만족한다고 하자. 경계값 $g \in \mathbf{H}^1(\Omega)$가 같은 두 약한 해를 비교한다. $u$는 $-\operatorname{div}(A\operatorname{grad} u) + c_0u = 0$의 것이고, $u_0$은 영차항을 뺀 $-\operatorname{div}(A\operatorname{grad} u_0) = 0$의 것이다.

1. $\Omega = (0, 1)$이고 $A = 1$, $c_0 = 1$, $g = J_\Omega1$일 때 $u$와 $u_0$을 주는 함수를 구하라. $1 \le g$이지만 $1 \le u$는 아님을 확인하고, [[weak-maximum-principle-for-weak-solutions|약한 해의 비교 원리]]의 (3)과 어긋나지 않는 까닭을 말하라.
2. 일반의 경우에 $g \ge 0$이면 $0 \le u \le u_0$임을 증명하라.
3. 2에서 $g \ge 0$이라는 가정을 빼면 거짓임을 예로 보여라.
:::

:::solution
**1.** $h(x) = \dfrac{\cosh(x - 1/2)}{\cosh(1/2)}$는 $-h'' + h = 0$이고 $h(0) = h(1) = 1$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega h$이다. 상수함수 $1$은 영차항을 뺀 방정식을 만족하므로 $u_0 = J_\Omega1$이다. $h(\frac12) = \frac{1}{\cosh(1/2)} = 0.8868\cdots < 1$이고 $h$는 연속이므로 $1 \le u$가 아니다.

비교 원리의 (3)은 $c_0 = 0$이거나 $m \le 0 \le M$일 때의 진술이다. 여기서 $c_0 = 1$이고 $m = 1$이면 두 조건이 모두 깨진다. $m = 0$, $M = 1$로는 쓸 수 있고 $0 \le u \le 1$을 준다.

**2.** 모든 $\varphi \in C_c^1(\Omega)$에서 $a(J_\Omega\varphi, u) = 0$이고 $g \ge 0$, $u - g \in \mathbf{H}^1_0(\Omega)$이므로 비교 원리의 (1)에 의해 $u \ge 0$이다.

$w = u_0 - u$라 하자. $w = (u_0 - g) - (u - g) \in \mathbf{H}^1_0(\Omega)$이다. $0 \le \varphi \in C_c^1(\Omega)$이면 두 방정식을 빼서
$$
\langle \mathsf{D}(J_\Omega\varphi), \mathsf{M}_A\mathsf{D}w \rangle = \langle J_\Omega\varphi, \mathsf{M}_{c_0}u \rangle
$$
를 얻는다. 오른쪽이 $0$ 이상임을 보이자. $c_0$은 무시할 수 있는 집합 밖에서 $0$ 이상이므로 $c_0^+$와 같은 작용소를 준다([[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (2)의 (i)). 그래서
$$
\langle J_\Omega\varphi, \mathsf{M}_{c_0}u \rangle = \langle J_\Omega(c_0^+\varphi), u \rangle
$$
이고, $0 \le c_0^+\varphi$이고 $u \ge 0$이므로 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (4)의 (ii)와 (iii)에 의해 이 값은 $0$ 이상이다.

$(A, 0)$도 계수의 조건을 만족하고 $w \in \mathbf{H}^1_0(\Omega)$이므로 $w^- \in \mathbf{H}^1_0(\Omega)$이다([[positive-part-in-h1|양의 부분과 절댓값]]의 (1)). $(A, 0)$으로 비교 원리의 (1)을 쓰면 $w \ge 0$, 곧 $u \le u_0$이다.

**3.** 1에서 $g$를 $-J_\Omega1$로 바꾸면 해는 $-J_\Omega h$와 $-J_\Omega1$이 된다. $h \le 1$이고 $h(\frac12) < 1$이므로 $u_0 \le u$이고 $u_0 \ne u$이다. 따라서 $u \le u_0$이 아니다. 영차항은 해를 $0$ 쪽으로 당길 뿐, 아래로 미는 것이 아니다.
:::
