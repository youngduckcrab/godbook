---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[하중과 비용이 다른 원판에서 부호 읽기]
$\Omega = B((0, 0), 1)$이고 $f$와 $h$는 $x$에서의 값이 각각 $1$, $8x_1$인 함수가 주는 원소이다. $r = \lVert x \rVert$로 쓴다. 구멍의 원에서 노이만 조건을 주는 방식 (가)와 $s(\varepsilon) = \pi\varepsilon^2$을 쓴다.

1. $J(\Omega) = 0$임을 보이고, $\Omega$의 모든 점 $z$에서 $\mathrm{D}^{\mathrm{top}}_{s}J(z)$를 구하라.
2. 작은 구멍이 $J$의 값을 양수로 만드는 자리와 음수로 만드는 자리를 나누어라.
3. $r^2 < \frac{2}{3}$인 점 가운데 위상미분이 가장 작은 점을 구하라. 그 점은 $\Omega$ 전체에서도 위상미분이 가장 작은 점인가?
:::

:::solution
**1.** $U(x) = \frac{1}{4}(1 - r^2)$, $Q(x) = x_1(1 - r^2)$으로 둔다. $-\operatorname{lap} U = 1$, $-\operatorname{lap} Q = 8x_1$이고 둘 다 단위원에서 $0$이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$, $q = J_\Omega Q$이다. $J(\Omega)$는 $2x_1(1 - r^2)$의 $\Omega$ 위의 적분이고, 이 함수는 $x_1$의 부호를 바꾸면 부호가 바뀌므로 $J(\Omega) = 0$이다.

$\operatorname{grad} U(x) = -\frac{1}{2}x$이고 $\operatorname{grad} Q(x) = (1 - r^2)(1, 0) - 2x_1x$이므로
$$
\begin{aligned}
&2\langle \operatorname{grad} U(x), \operatorname{grad} Q(x) \rangle \\
&\quad = -x_1(1 - r^2) + 2x_1r^2 \\
&\quad = x_1(3r^2 - 1)
\end{aligned}
$$
이다. $f_0Q + h_0U = x_1(1 - r^2) + 2x_1(1 - r^2) = 3x_1(1 - r^2)$이므로 [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 (3)에 의해
$$
\begin{aligned}
\mathrm{D}^{\mathrm{top}}_{s}J(z) &= z_1(3r^2 - 1) \\
&\quad - 3z_1(1 - r^2) \\
&= 2z_1(3r^2 - 2)
\end{aligned}
$$
이다. 여기서 $r = \lVert z \rVert$이다.

**2.** $J(\Omega) = 0$이므로 위상미분이 양수인 자리에서는 충분히 작은 모든 $\varepsilon$에서 $J(\Omega_\varepsilon) > 0$이고, 음수인 자리에서는 $J(\Omega_\varepsilon) < 0$이다. 양수인 자리는 $z_1 > 0$이고 $r^2 > \frac{2}{3}$인 점과 $z_1 < 0$이고 $r^2 < \frac{2}{3}$인 점이다. 음수인 자리는 $z_1 > 0$이고 $r^2 < \frac{2}{3}$인 점과 $z_1 < 0$이고 $r^2 > \frac{2}{3}$인 점이다. 직선 $z_1 = 0$과 원 $r^2 = \frac{2}{3}$ 위에서는 위상미분이 $0$이어서 이 계산만으로는 부호를 알 수 없다.

**3.** $r^2 < \frac{2}{3}$이면 $3r^2 - 2 < 0$이므로, $r$를 고정하면 $z_1 = r$일 때 가장 작고 그 값은 $-2(2r - 3r^3)$이다. $2r - 3r^3$의 도함수 $2 - 9r^2$은 $r = \frac{\sqrt2}{3}$에서 부호가 양에서 음으로 바뀐다. 따라서 가장 작은 점은 $(\frac{\sqrt2}{3}, 0)$이고 값은
$$
-2 \cdot \frac{\sqrt2}{3}\Bigl(2 - \frac{2}{3}\Bigr) = -\frac{8\sqrt2}{9}
$$
로 $-1.26$쯤이다.

$\Omega$ 전체에서는 그렇지 않다. $0 < t < 1$일 때 점 $(-t, 0)$에서의 값은 $-2t(3t^2 - 2)$이고 $t$가 $1$에 가까워지면 $-2$로 수렴하므로 $-\frac{8\sqrt2}{9}$보다 작은 값이 있다. 한편 $r^2 \ge \frac{2}{3}$이면 값은 $-2r(3r^2 - 2)$ 이상이고 이것은 $-2$보다 크다. 그러므로 $\Omega$ 전체에서 가장 작은 값은 없다.
:::

:::exercise[정사각형 판에서 구멍이 이로운 자리]
$\Omega = (0, \pi) \times (0, \pi)$이고 $f = h$는 $x$에서의 값이 $2\sin x_1\sin x_2$인 함수가 주는 원소이다. 방식 (가)와 $s(\varepsilon) = \pi\varepsilon^2$에 대한 컴플라이언스의 위상미분을 $D$로 쓴다.

1. $a = \sin^2x_1$, $b = \sin^2x_2$로 쓸 때 $D(x) = 2(a + b) - 8ab$임을 보여라.
2. 가운데 점 $(\frac{\pi}{2}, \frac{\pi}{2})$에서의 값을 구하고, 직선 $x_1 = \frac{\pi}{2}$ 위에서 $D$의 부호가 바뀌는 자리를 구하라.
3. $D$의 $\Omega$ 위의 적분을 직접 계산하고 [[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]의 (4)와 맞는지 보아라.
:::

:::solution
**1.** $U(x) = \sin x_1\sin x_2$는 $-\operatorname{lap} U = 2U$이고 정사각형의 둘레에서 $0$이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$이다. $\operatorname{grad} U(x) = (\cos x_1\sin x_2, \sin x_1\cos x_2)$이므로
$$
\begin{aligned}
\lVert \operatorname{grad} U \rVert^2 &= (1 - a)b + a(1 - b) \\
&= a + b - 2ab
\end{aligned}
$$
이고 $f_0U = 2ab$이다. 컴플라이언스와 에너지의 (1)에 의해
$$
\begin{aligned}
D &= 2(a + b - 2ab) - 4ab \\
&= 2(a + b) - 8ab
\end{aligned}
$$
이다.

**2.** 가운데에서는 $a = b = 1$이므로 $D = -4$이다. 직선 $x_1 = \frac{\pi}{2}$ 위에서는 $a = 1$이므로 $D = 2 - 6b$이다. 따라서 $\sin^2x_2 < \frac{1}{3}$이면 $D > 0$, $\sin^2x_2 > \frac{1}{3}$이면 $D < 0$이고, $\sin x_2 = \frac{1}{\sqrt3}$인 두 점에서 부호가 바뀐다. 가운데에서는 하중을 덜어 내는 이득이 크고, 변의 가운데에 가까운 곳에서는 기울기가 커서 구멍이 손해이다.

**3.** $\int_0^\pi \sin^2t\,dt = \frac{\pi}{2}$이므로
$$
\begin{aligned}
\int_\Omega 2(a + b) &= 2\Bigl(\frac{\pi^2}{2} + \frac{\pi^2}{2}\Bigr) = 2\pi^2, \\
\int_\Omega 8ab &= 8 \cdot \frac{\pi^2}{4} = 2\pi^2
\end{aligned}
$$
이다. 따라서 $D$의 적분은 $0$이고, 컴플라이언스와 에너지의 (4)와 맞는다.
:::

:::exercise[판을 통째로 늘일 때]
$\Omega$는 $\mathbb{R}^2$의 유계 열린집합이고, $f_0, h_0 \in \mathcal{R}^2(\Omega)$는 두 번 연속미분가능하며 $f = J_\Omega f_0$, $h = J_\Omega h_0$이다. $\lambda > 0$이고 $\Omega' = \{\lambda x : x \in \Omega\}$이며, $x \in \Omega'$에서 $f_0'(x) = f_0(\lambda^{-1}x)$, $h_0'(x) = h_0(\lambda^{-1}x)$로 둔다. 하중 $f_0'$과 $h_0'$으로 $\Omega'$에서 정한 범함수를 $J'$으로 쓴다. 방식은 (가)이고 $s(\varepsilon) = \pi\varepsilon^2$이다.

1. $\Omega$에서의 해를 주는 함수를 $U$라 하면, $\Omega'$에서의 해는 $x$에서의 값이 $\lambda^2U(\lambda^{-1}x)$인 함수가 줌을 보여라.
2. $J'(\Omega') = \lambda^4J(\Omega)$이고, 모든 $z \in \Omega$에서
   $$
   \mathrm{D}^{\mathrm{top}}_{s}J'(\lambda z) = \lambda^2\,\mathrm{D}^{\mathrm{top}}_{s}J(z)
   $$
   임을 보여라.
3. $J(\Omega) \ne 0$일 때 $\mathrm{D}^{\mathrm{top}}_{s}J(z)/J(\Omega)$는 몇 배가 되는가?
:::

:::solution
**1.** $T : \Omega' \to \Omega$를 $T(x) = \lambda^{-1}x$로 정하고, $u$를 $\Omega$에서의 약한 해, $u' = \lambda^2T^*u$라 하자. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (4)에 의해 $u' \in \mathbf{H}^1_0(\Omega')$이고, $\mathbf{H}^1_0(\Omega')$의 원소는 모두 $w \in \mathbf{H}^1_0(\Omega)$에 대한 $T^*w$의 꼴이다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (ii)에서 $n = 2$이므로 $w \in \mathbf{H}^1_0(\Omega)$마다 $\lVert \mathsf{D}(T^*w) \rVert = \lVert \mathsf{D}w \rVert$이다. 두 원소의 합과 차에 이 등식을 쓰면 $\langle \mathsf{D}(T^*w), \mathsf{D}(T^*u) \rangle = \langle \mathsf{D}w, \mathsf{D}u \rangle$이다. 또 $|\det DT| = \lambda^{-2}$이므로 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (i)에 의해 $\langle T^*w, T^*f \rangle = \lambda^2\langle w, f \rangle$이다. 그러므로
$$
\begin{aligned}
&\langle \mathsf{D}(T^*w), \mathsf{D}u' \rangle \\
&\quad = \lambda^2\langle \mathsf{D}w, \mathsf{D}u \rangle \\
&\quad = \lambda^2\langle w, f \rangle \\
&\quad = \langle T^*w, T^*f \rangle
\end{aligned}
$$
이다. $T^*f = J_{\Omega'}f_0'$이므로 $u'$은 $\Omega'$에서의 약한 해이고, $u' = J_{\Omega'}(\lambda^2\,U \circ T)$이다.

**2.** $J'(\Omega') = \langle T^*h, \lambda^2T^*u \rangle = \lambda^2 \cdot \lambda^2\langle h, u \rangle = \lambda^4J(\Omega)$이다.

수반 상태에도 1을 쓰면 $U'(x) = \lambda^2U(\lambda^{-1}x)$, $Q'(x) = \lambda^2Q(\lambda^{-1}x)$이다. 연쇄 법칙에 의해 $\operatorname{grad} U'(\lambda z) = \lambda\operatorname{grad} U(z)$이고 $Q'$도 그러하다. 따라서
$$
\begin{aligned}
&2\langle \operatorname{grad} U'(\lambda z), \operatorname{grad} Q'(\lambda z) \rangle \\
&\quad = 2\lambda^2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle
\end{aligned}
$$
이고 $f_0'(\lambda z)Q'(\lambda z) = \lambda^2f_0(z)Q(z)$, $h_0'(\lambda z)U'(\lambda z) = \lambda^2h_0(z)U(z)$이다. [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 (3)에 넣으면 등식이 나온다.

**3.** $\lambda^2/\lambda^4 = \lambda^{-2}$배이다. 같은 넓이의 작은 구멍이 값을 바꾸는 비율은, 첫 항만 보면 판의 넓이에 반비례한다.
:::

:::exercise[구멍의 원으로 흘려 넣기]
$\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$, $\mathbf{V}_\varepsilon$, 하중 $f$, $h$, $V$와 해 $u$, $q$, $u_\varepsilon$, $q_\varepsilon$, $Q$, 범함수 $J$는 [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 것이다. 실수 $\gamma$에 대하여 $w_{\varepsilon,\gamma} \in \mathbf{V}_\varepsilon$을 모든 $v \in \mathbf{V}_\varepsilon$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}w_{\varepsilon,\gamma} \rangle \\
&\quad = \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle + \Gamma_\gamma(v)
\end{aligned}
$$
인 원소라 하자. $\Gamma_\gamma$는 [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]의 범함수에서 $g$를 값이 $\gamma$인 상수함수로 둔 것이다. 구멍의 원에서 도함수가 $0$이라는 조건을, 원의 길이마다 $\gamma$만큼 흘려 넣는다는 조건으로 바꾼 것이다.

1. $w_{\varepsilon,\gamma}$가 정확히 하나 있고
   $$
   \langle \operatorname{res}_{\Omega_\varepsilon}h, w_{\varepsilon,\gamma} \rangle = J(\Omega_\varepsilon) + \Gamma_\gamma(q_\varepsilon)
   $$
   임을 보여라.
2. $\gamma$를 고정할 때 $\langle \operatorname{res}_{\Omega_\varepsilon}h, w_{\varepsilon,\gamma} \rangle$의 $J(\Omega)$에서의 $2\pi\varepsilon$에 대한 첫 계수는 $\gamma Q(z)$임을 보여라.
3. 흘려 넣는 전체 양 $m$을 고정하고 $\gamma = \frac{m}{2\pi\varepsilon}$으로 두면 $\varepsilon \to 0^+$일 때 $\langle \operatorname{res}_{\Omega_\varepsilon}h, w_{\varepsilon,\gamma} \rangle$는 어디로 수렴하는가?
:::

:::solution
$\Lambda = \ln\frac{R}{\varepsilon}$, $\operatorname{res} = \operatorname{res}_{\Omega_\varepsilon}$으로 쓴다.

**1.** 작은 원판 밖의 부등식의 (2)에 의해 $v, w \in \mathbf{V}_\varepsilon$에 대한 $\langle \mathsf{D}v, \mathsf{D}w \rangle$는 유계이고 강압적이며, 그 (3)에 의해 등식의 오른쪽은 $v$의 유계 범함수이다. $\mathbf{V}_\varepsilon$은 힐베르트 공간이므로([[function-space-with-a-hole|구멍 바깥의 함수공간]]의 (1)) [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 $w_{\varepsilon,\gamma}$가 정확히 하나 있다.

$d = w_{\varepsilon,\gamma} - u_\varepsilon$이라 하자. [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 (1)의 등식을 빼면 모든 $v \in \mathbf{V}_\varepsilon$에서 $\langle \mathsf{D}v, \mathsf{D}d \rangle = \Gamma_\gamma(v)$이다. $q_\varepsilon$의 등식을 $d$에 쓰고 이 등식에서 $v = q_\varepsilon$으로 두면
$$
\begin{aligned}
\langle \operatorname{res}h, d \rangle &= \langle \mathsf{D}d, \mathsf{D}q_\varepsilon \rangle \\
&= \Gamma_\gamma(q_\varepsilon)
\end{aligned}
$$
이고, $\langle \operatorname{res}h, u_\varepsilon \rangle = J(\Omega_\varepsilon)$이므로 구하는 식이 나온다.

**2.** $\Gamma_\gamma(q_\varepsilon)$을 $\Gamma_\gamma(\operatorname{res}q)$와 $\Gamma_\gamma(q_\varepsilon - \operatorname{res}q)$로 나눈다. $q$는 $V$에서 연속미분가능한 $Q$로 주어지므로 작은 원판 밖의 부등식의 (4)에 의해
$$
\begin{aligned}
&\Gamma_\gamma(\operatorname{res}q) \\
&\quad = \gamma\varepsilon\int_0^{2\pi} Q(z + \varepsilon\,y(\theta))\,d\theta
\end{aligned}
$$
이고, $Q$가 $z$에서 연속이므로 이것을 $2\pi\varepsilon$으로 나눈 것은 $\gamma Q(z)$로 수렴한다. 또 [[estimate-of-the-neumann-corrector|보정한 해의 어림]]의 (3)을 하중 $h$에 쓰면 $\varepsilon$에 따르지 않는 $A'$이 있어 $\lVert \mathsf{D}(q_\varepsilon - \operatorname{res}q) \rVert \le A'\varepsilon$이므로, 작은 원판 밖의 부등식의 (3)에 의해
$$
\begin{aligned}
&|\Gamma_\gamma(q_\varepsilon - \operatorname{res}q)| \\
&\quad \le |\gamma|A'\varepsilon^2\sqrt{2\pi\Lambda}
\end{aligned}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\varepsilon^2\Lambda$가 $0$으로 수렴하므로 $\varepsilon\sqrt{\Lambda}$도 그러하고, 따라서 이것을 $2\pi\varepsilon$으로 나눈 것은 $0$으로 수렴한다.

노이만 구멍의 점근 전개의 (2)에 의해 $J(\Omega_\varepsilon) - J(\Omega)$는 $\varepsilon^2$의 상수배 이하의 크기이므로 $2\pi\varepsilon$으로 나누면 $0$으로 수렴한다. 1에 넣으면 첫 계수는 $\gamma Q(z)$이다. 흐름을 주지 않은 구멍의 효과는 넓이의 크기이지만, 정해진 세기로 흘려 넣는 효과는 원의 길이의 크기이다.

**3.** $\gamma = \frac{m}{2\pi\varepsilon}$으로 두면 2의 계산에서 $\Gamma_\gamma(\operatorname{res}q)$는 $mQ(z)$로 수렴하고, $|\Gamma_\gamma(q_\varepsilon - \operatorname{res}q)| \le \frac{|m|A'}{2\pi}\varepsilon\sqrt{2\pi\Lambda}$는 $0$으로 수렴한다. $J(\Omega_\varepsilon)$은 $J(\Omega)$로 수렴하므로 극한은 $J(\Omega) + mQ(z)$이다. 한 점에 모은 양 $m$의 하중이 비용에 주는 몫은 그 점에서의 수반 상태의 값 $Q(z)$의 $m$배이다.
:::

:::exercise[하중이 없는 자리에서 비용의 방향 돌리기]
$\Omega = B((0, 0), 1)$이고 $x$에서 $r = \lVert x \rVert$, $p(x) = \max\{0, r^2 - \frac{1}{4}\}$로 쓴다. 실수 $\alpha$, $\beta$는 $\alpha^2 + \beta^2 = 1$을 만족하고, $f$와 $h$는 $x$에서의 값이 각각 $x_1p(x)$, $(\alpha x_1 + \beta x_2)p(x)$인 함수가 주는 원소이다. 중심이 원점이고 반지름이 $\frac{1}{2}$인 원판에는 하중도 비용도 없다. $c = \frac{9}{512}$로 둔다. $\varphi$는 $0 < t \le \frac{1}{2}$에서 $\varphi(t) = c$이고 $t \ge \frac{1}{2}$에서
$$
\varphi(t) = \frac{15 + t^{-2} + 48t^2 - 64t^4}{1536}
$$
인 함수이다.

1. $u$는 $x$에서의 값이 $x_1\varphi(r)$인 함수가 줌을 보여라. 원점에서의 값은 $0$으로 둔다.
2. $0 < \varepsilon < \frac{1}{2}$이고 구멍의 중심이 원점일 때
   $$
   J(\Omega_\varepsilon) - J(\Omega) = \frac{2\pi c^2\alpha\,\varepsilon^2}{1 + \varepsilon^2}
   $$
   임을 보여라.
3. [[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]의 (3)은 하중이 없는 자리의 구멍이 컴플라이언스를 줄이지 않는다고 말한다. $h = f$라는 가정을 빼면 어떻게 되는가?
:::

:::solution
**1.** $1536\,\varphi(\frac{1}{2}) = 15 + 4 + 12 - 4 = 27$이므로 두 식은 $t = \frac{1}{2}$에서 같은 값 $c$를 갖는다. $t \ge \frac{1}{2}$의 식에서
$$
\begin{aligned}
1536\,\varphi'(t) &= -2t^{-3} + 96t - 256t^3, \\
1536\,\varphi''(t) &= 6t^{-4} + 96 - 768t^2
\end{aligned}
$$
이고, $t = \frac{1}{2}$을 넣으면 $-16 + 48 - 32 = 0$과 $96 + 96 - 192 = 0$이다. 따라서 $\varphi$는 두 번 연속미분가능하고, 원점 가까이에서 $x_1\varphi(r) = cx_1$이므로 $U(x) = x_1\varphi(r)$도 그러하다. $\operatorname{lap}(x_1\varphi(r)) = x_1(\varphi''(r) + 3r^{-1}\varphi'(r))$이고 $r \ge \frac{1}{2}$에서
$$
\begin{aligned}
&1536\bigl(\varphi''(r) + 3r^{-1}\varphi'(r)\bigr) \\
&\quad = 384 - 1536r^2
\end{aligned}
$$
이므로 $-\operatorname{lap} U = x_1(r^2 - \frac{1}{4})$이다. $r < \frac{1}{2}$에서는 $\operatorname{lap} U = 0$이다. $1536\,\varphi(1) = 15 + 1 + 48 - 64 = 0$이므로 $U$는 단위원에서 $0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$이다.

**2.** $t_\varepsilon = \frac{c\,\varepsilon^2}{1 + \varepsilon^2}$으로 두고 $x \ne (0, 0)$에서
$$
w(x) = U(x) + t_\varepsilon(r^{-2} - 1)x_1
$$
이라 하자. $r^{-2}x_1$과 $x_1$은 조화함수이므로([[corrector-for-a-neumann-hole|일차함수의 노이만 보정 함수]]의 (1)) $-\operatorname{lap} w = x_1p(x)$이다. $0 < r < \frac{1}{2}$에서 $w(x) = (c - t_\varepsilon + t_\varepsilon r^{-2})x_1$이므로, $x = \varepsilon(\cos\theta, \sin\theta)$에서 중심에서 멀어지는 방향의 도함수는
$$
\begin{aligned}
&(c - t_\varepsilon - t_\varepsilon\varepsilon^{-2})\cos\theta \\
&\quad = \Bigl(c - t_\varepsilon\,\frac{1 + \varepsilon^2}{\varepsilon^2}\Bigr)\cos\theta = 0
\end{aligned}
$$
이다. $w$의 식에서 $r^{-2}$을 $\max\{r, \varepsilon\}^{-2}$으로 바꾼 함수는 $\overline{\Omega}$에서 연속이고 단위원에서 $0$이며, 원 $r = \varepsilon$ 밖에서 연속미분가능하고 편도함수가 유계이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)와 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)에 의해 이 함수가 주는 원소는 $\mathbf{H}^1_0(\Omega)$에 들고, [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 (2)에 의해 $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$이다. 따라서 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 (4)에 의해 $u_\varepsilon = J_{\Omega_\varepsilon}w$이다.

$r < \frac{1}{2}$에서 비용이 $0$이므로 $J(\Omega_\varepsilon) - J(\Omega)$는 $\frac{1}{2} \le r < 1$에서
$$
\begin{aligned}
&t_\varepsilon(\alpha x_1 + \beta x_2)x_1 \\
&\quad \cdot \Bigl(r^2 - \frac{1}{4}\Bigr)(r^{-2} - 1)
\end{aligned}
$$
을 적분한 값이다. 반지름이 $r$인 원에서 $x_1^2$의 각에 대한 적분은 $\pi r^2$이고 $x_1x_2$의 적분은 $0$이므로, [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 이 값은
$$
\begin{aligned}
&\pi\alpha t_\varepsilon\int_{1/2}^1 \Bigl(r^2 - \frac{1}{4}\Bigr)(r - r^3)\,dr \\
&= \pi\alpha t_\varepsilon\Bigl[\frac{5r^4}{16} - \frac{r^6}{6} - \frac{r^2}{8}\Bigr]_{1/2}^{1} \\
&= \pi\alpha t_\varepsilon \cdot \frac{9}{256} = 2\pi c\alpha t_\varepsilon
\end{aligned}
$$
이다. $t_\varepsilon$을 넣으면 등식이 나온다.

**3.** 결론이 거짓이 될 수 있다. $\alpha = 1$이면 $h = f$이고 값이 커지지만, $\alpha < 0$이면 하중도 비용도 없는 자리에 구멍을 냈는데도 모든 $\varepsilon$에서 $J(\Omega_\varepsilon) < J(\Omega)$이다. $\alpha = 0$이면 $u_\varepsilon \ne \operatorname{res}_{\Omega_\varepsilon}u$인데도 $J$는 조금도 바뀌지 않는다. 방식 (가)와 $\pi\varepsilon^2$에 대한 위상미분은 $2c^2\alpha$이고, [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 (4)의 (i)에서 $\operatorname{grad} U(0) = (c, 0)$, $\operatorname{grad} Q(0) = (c\alpha, c\beta)$로 둔 값과 같다.
:::

:::exercise[하중을 덜어 낸 몫과 구멍을 낸 몫]
$\Omega$, $z$, $\rho_0$, $R$, $f$, $f_0$, $u$, $U$, $u_\varepsilon$과 컴플라이언스 $C$는 [[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]의 것이고 $0 < \varepsilon \le \frac{\rho_0}{2}$이다. $B_\varepsilon = B(z, \varepsilon)$으로 쓴다. $f$에서 원판 위의 하중만 덜어 낸 것을 $f_\varepsilon = f - \operatorname{ext}_\Omega(J_{B_\varepsilon}f_0)$이라 하고, 구멍을 내지 않은 $\Omega$에서 $-\operatorname{lap} \hat{u}_\varepsilon = f_\varepsilon$의 약한 해를 $\hat{u}_\varepsilon$, $\hat{C}(\varepsilon) = \langle f_\varepsilon, \hat{u}_\varepsilon \rangle$으로 둔다.

1. $C(\Omega_\varepsilon) \ge \hat{C}(\varepsilon)$임을 보여라.
2. 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \lVert \operatorname{res}_{B_\varepsilon}v \rVert \le \varepsilon\Bigl(\ln\frac{R}{\varepsilon}\Bigr)^{1/2}\lVert \mathsf{D}v \rVert
   $$
   임을 보여라.
3. $\hat{C}(\varepsilon)$의 $C(\Omega)$에서의 $\pi\varepsilon^2$에 대한 첫 계수를 구하고, $C(\Omega_\varepsilon) - \hat{C}(\varepsilon)$의 $0$에서의 첫 계수와 견주어라.
:::

:::solution
$\Lambda = \ln\frac{R}{\varepsilon}$로 쓴다.

**1.** $f_\varepsilon$과 $f$는 $\Omega_\varepsilon$으로 제한하면 같고 $\operatorname{res}_{B_\varepsilon}f_\varepsilon = 0$이다. [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)으로 $\Omega_\varepsilon$과 $B_\varepsilon$에 나누어 쓰고 $v = \operatorname{res}_{\Omega_\varepsilon}\hat{u}_\varepsilon$으로 두면 $\langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle = \langle \hat{u}_\varepsilon, f_\varepsilon \rangle$이고 $\lVert \mathsf{D}v \rVert \le \lVert \mathsf{D}\hat{u}_\varepsilon \rVert$이다. [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 (2)에 의해 $v \in \mathbf{V}_\varepsilon$이다. 약한 해의 등식에서 $\lVert \mathsf{D}\hat{u}_\varepsilon \rVert^2 = \hat{C}(\varepsilon)$이므로, [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 (1)에 의해
$$
\begin{aligned}
-\tfrac{1}{2}C(\Omega_\varepsilon) &\le \tfrac{1}{2}\lVert \mathsf{D}v \rVert^2 \\
&\quad - \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle \\
&\le \tfrac{1}{2}\hat{C}(\varepsilon) - \hat{C}(\varepsilon) \\
&= -\tfrac{1}{2}\hat{C}(\varepsilon)
\end{aligned}
$$
이다.

**2.** $\varphi \in C_c^1(\Omega)$이고 $0 < r < \varepsilon$이라 하자. $r < \frac{\rho_0}{2}$이므로 [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]의 (1)을 구멍의 반지름이 $r$일 때 원의 반지름도 $r$로 두고 쓸 수 있고, $\varphi^2$을 그 원에서 각에 대하여 적분한 값은 $\ln\frac{R}{r}\,\lVert \mathsf{D}(J_\Omega\varphi) \rVert^2$ 이하이다. $0 < \delta < \varepsilon$인 $\delta$에서 $r$를 곱해 $\delta$부터 $\varepsilon$까지 적분하고 $\delta \to 0$으로 보내면, [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)와
$$
\int_\delta^\varepsilon r\ln\frac{R}{r}\,dr \le \frac{\varepsilon^2}{2}\Lambda + \frac{\varepsilon^2}{4}
$$
에 의해
$$
\begin{aligned}
&\lVert \operatorname{res}_{B_\varepsilon}J_\Omega\varphi \rVert^2 \\
&\quad \le \frac{\varepsilon^2}{2}\Bigl(\Lambda + \frac{1}{2}\Bigr)\lVert \mathsf{D}(J_\Omega\varphi) \rVert^2 \\
&\quad \le \varepsilon^2\Lambda\,\lVert \mathsf{D}(J_\Omega\varphi) \rVert^2
\end{aligned}
$$
이다. 마지막에는 $\Lambda > \ln2 > \frac{1}{2}$을 썼다. (적분의 어림은 $\frac{r^2}{2}\ln\frac{R}{r} + \frac{r^2}{4}$이 $r\ln\frac{R}{r}$의 원시함수이고 $r = \delta$에서 양수라는 데서 나온다.) 부등식의 두 쪽은 $\mathbf{H}^1$의 노름에 대하여 연속이고 이런 $J_\Omega\varphi$는 $\mathbf{H}^1_0(\Omega)$에서 조밀하므로([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (i)) 모든 $v$에서 성립한다.

**3.** $g = \operatorname{ext}_\Omega(J_{B_\varepsilon}f_0)$이라 하고 $-\operatorname{lap} w = g$의 약한 해를 $w$라 하자. $\hat{u}_\varepsilon = u - w$이고, [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (4)의 대칭성에 의해 $\langle f, w \rangle = \langle g, u \rangle$이므로
$$
\begin{aligned}
\hat{C}(\varepsilon) &= \langle f - g, u - w \rangle \\
&= C(\Omega) - 2\langle g, u \rangle + \langle g, w \rangle
\end{aligned}
$$
이다. $\langle g, u \rangle = \int_{C(z,\varepsilon)} f_0U$이고 $f_0U$는 연속이므로 이것을 $\pi\varepsilon^2$으로 나눈 것은 $f_0(z)U(z)$로 수렴한다. $C(z, \frac{\rho_0}{2})$에서 $|f_0| \le F$라 하면 $\lVert g \rVert \le \sqrt{\pi}\,F\varepsilon$이고, 2에 의해
$$
\begin{aligned}
\lVert \mathsf{D}w \rVert^2 &= \langle g, w \rangle \\
&\le \lVert g \rVert\,\lVert \operatorname{res}_{B_\varepsilon}w \rVert \\
&\le \sqrt{\pi}\,F\varepsilon^2\sqrt{\Lambda}\,\lVert \mathsf{D}w \rVert
\end{aligned}
$$
이다. 따라서 $0 \le \langle g, w \rangle \le \pi F^2\varepsilon^4\Lambda$이고, 이것을 $\pi\varepsilon^2$으로 나눈 것은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $0$으로 수렴한다. 그러므로 $\hat{C}(\varepsilon)$의 첫 계수는 $-2f_0(z)U(z)$이다.

컴플라이언스와 에너지의 (1)에서 이것을 빼면, [[topological-derivative|위상미분]]의 (2)에 의해 $C(\Omega_\varepsilon) - \hat{C}(\varepsilon)$의 첫 계수는 $2\lVert \operatorname{grad} U(z) \rVert^2$이다. 위상미분의 두 항은 서로 다른 일에서 온다. $-2f_0(z)U(z)$는 원판 위의 하중을 덜어 낸 몫이고, $2\lVert \operatorname{grad} U(z) \rVert^2$은 하중이 이미 없는 자리의 재료를 들어낸 몫이다. 뒤의 것이 음수가 아닌 것은 1과 맞는다.
:::

:::exercise[영차항이 있는 방정식의 구멍]
$\Omega$, $z$, $\rho_0$, $R$, $V$, $f$, $h$, $f_0$, $h_0$은 [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 것이다. 이번에는 $u, q \in \mathbf{H}^1_0(\Omega)$가 각각
$$
\begin{aligned}
-\operatorname{lap} u + u &= f, \\
-\operatorname{lap} q + q &= h
\end{aligned}
$$
의 약한 해이고, 두 번 연속미분가능한 $U, Q \in \mathcal{R}^2(V)$가 있어 $\operatorname{res}_Vu = J_VU$, $\operatorname{res}_Vq = J_VQ$라 하자. $0 < \varepsilon \le \frac{\rho_0}{2}$일 때 $u_\varepsilon \in \mathbf{V}_\varepsilon$은 모든 $v \in \mathbf{V}_\varepsilon$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}u_\varepsilon \rangle + \langle v, u_\varepsilon \rangle \\
&\quad = \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle
\end{aligned}
$$
인 원소이고, $q_\varepsilon$은 $f$를 $h$로 바꾼 원소이다. $J(\Omega) = \langle h, u \rangle$, $J(\Omega_\varepsilon) = \langle \operatorname{res}_{\Omega_\varepsilon}h, u_\varepsilon \rangle$으로 둔다.

1. $u_\varepsilon$이 정확히 하나 있고, $\Gamma_{g_U}$가 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 것일 때
   $$
   \begin{aligned}
   &J(\Omega_\varepsilon) - J(\Omega) \\
   &\quad = \Gamma_{g_U}(q_\varepsilon) - \int_{C(z,\varepsilon)} h_0U
   \end{aligned}
   $$
   임을 보여라.
2. 방식 (가)와 $s(\varepsilon) = \pi\varepsilon^2$에 대하여
   $$
   \begin{aligned}
   &\mathrm{D}^{\mathrm{top}}_{s}J(z) \\
   &\ = 2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
   &\quad + U(z)Q(z) \\
   &\quad - f_0(z)Q(z) - h_0(z)U(z)
   \end{aligned}
   $$
   임을 보여라.

힌트: $u$는 하중이 $f - u$인 푸아송 문제의 해이다. 하중을 $f - u$, $h - q$로 둔 점근 전개와 견주어라.
:::

:::solution
$\Lambda = \ln\frac{R}{\varepsilon}$, $\operatorname{res} = \operatorname{res}_{\Omega_\varepsilon}$, $\Gamma = \Gamma_{g_U}$로 쓴다.

**1.** $u_\varepsilon$의 등식의 왼쪽은 $\mathbf{H}^1(\Omega_\varepsilon)$의 내적이다. [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 (1)에 의해 $\mathbf{V}_\varepsilon$은 이 내적으로 힐베르트 공간이고 오른쪽은 $v$의 유계 범함수이므로, [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 $u_\varepsilon$이 정확히 하나 있다.

$u$는 $-\operatorname{lap} u = f - u$의 약한 해이고, $f - u$는 $V$에서 두 번 연속미분가능한 $f_0 - U \in \mathcal{R}^2(V)$로 주어진다. 이 하중의 노이만 구멍의 푸아송 문제의 해를 $\hat{u}_\varepsilon$이라 하자. 노이만 구멍의 푸아송 문제의 (3)과 (1)에 의해 모든 $v \in \mathbf{V}_\varepsilon$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}(\operatorname{res}u) \rangle \\
&\quad = \langle \mathsf{D}v, \mathsf{D}\hat{u}_\varepsilon \rangle - \Gamma(v) \\
&\quad = \langle v, \operatorname{res}f - \operatorname{res}u \rangle - \Gamma(v)
\end{aligned}
$$
이다. $u_\varepsilon$의 등식에서 빼면 $d = u_\varepsilon - \operatorname{res}u$는
$$
\langle \mathsf{D}v, \mathsf{D}d \rangle + \langle v, d \rangle = \Gamma(v)
$$
를 만족한다. $v = q_\varepsilon$으로 두고 $q_\varepsilon$의 등식을 $d$에 쓰면 $\langle \operatorname{res}h, d \rangle = \Gamma(q_\varepsilon)$이다. [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)에 의해 $\langle \operatorname{res}h, \operatorname{res}u \rangle = J(\Omega) - \int_{C(z,\varepsilon)} h_0U$이므로 등식이 나온다.

**2.** $-\operatorname{lap} q = h - q$이고 $h - q$는 $V$에서 $h_0 - Q$로 주어진다. 하중을 $f - u$, 비용을 $h - q$로 둔 푸아송 문제의 범함수를 $\hat{J}$라 하자. 곧 $\hat{J}(\Omega) = \langle h - q, u \rangle$, $\hat{J}(\Omega_\varepsilon) = \langle \operatorname{res}(h - q), \hat{u}_\varepsilon \rangle$이다. $\hat{q}_\varepsilon$을 $h - q$의 노이만 구멍의 푸아송 문제의 해라 하면, 노이만 구멍의 푸아송 문제의 (1)과 (3)에 의해
$$
\begin{aligned}
&\langle \operatorname{res}(h - q), \hat{u}_\varepsilon - \operatorname{res}u \rangle \\
&\quad = \langle \mathsf{D}\hat{q}_\varepsilon, \mathsf{D}(\hat{u}_\varepsilon - \operatorname{res}u) \rangle \\
&\quad = \Gamma(\hat{q}_\varepsilon)
\end{aligned}
$$
이므로 1과 같은 계산으로
$$
\begin{aligned}
&\hat{J}(\Omega_\varepsilon) - \hat{J}(\Omega) \\
&\quad = \Gamma(\hat{q}_\varepsilon) - \int_{C(z,\varepsilon)} (h_0 - Q)U
\end{aligned}
$$
이다. $e = q_\varepsilon - \hat{q}_\varepsilon$으로 두고 1의 등식에서 빼면
$$
\begin{aligned}
&J(\Omega_\varepsilon) - J(\Omega) \\
&\quad = \hat{J}(\Omega_\varepsilon) - \hat{J}(\Omega) \\
&\qquad + \Gamma(e) - \int_{C(z,\varepsilon)} UQ
\end{aligned}
$$
이다. 오른쪽의 세 부분을 차례로 본다.

- 하중 $f - u$와 비용 $h - q$는 점근 전개의 가정을 만족하고 그 해는 $u$와 $q$이므로, 노이만 구멍의 점근 전개의 (3)에 의해 $\hat{J}$의 위상미분은
  $$
  \begin{aligned}
  &2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
  &\quad - (f_0(z) - U(z))Q(z) \\
  &\quad - (h_0(z) - Q(z))U(z)
  \end{aligned}
  $$
  이다. 이것은 구하는 값보다 $U(z)Q(z)$만큼 크다.
- $UQ$는 연속이므로 $\int_{C(z,\varepsilon)} UQ$를 $\pi\varepsilon^2$으로 나눈 것은 $U(z)Q(z)$로 수렴한다.
- $q_\varepsilon$과 $\hat{q}_\varepsilon$의 등식을 빼면 모든 $v \in \mathbf{V}_\varepsilon$에서
  $$
  \begin{aligned}
  &\langle \mathsf{D}v, \mathsf{D}e \rangle + \langle v, e \rangle \\
  &\quad = \langle v, \operatorname{res}q - \hat{q}_\varepsilon \rangle
  \end{aligned}
  $$
  이다. $\mu = \lVert \hat{q}_\varepsilon - \operatorname{res}q \rVert$라 하고 $v = e$로 두면 $\lVert \mathsf{D}e \rVert^2 + \lVert e \rVert^2 \le \mu\lVert e \rVert \le \frac{\mu^2}{4} + \lVert e \rVert^2$이므로 $\lVert \mathsf{D}e \rVert \le \frac{\mu}{2}$이다. [[estimate-of-the-neumann-corrector|보정한 해의 어림]]의 (2)를 하중 $h - q$에 쓰면 $\varepsilon$에 따르지 않는 $A$가 있어 $\mu \le A\varepsilon^2\sqrt{\Lambda}$이다. $C(z, \frac{\rho_0}{2})$에서 $\lVert \operatorname{grad} U \rVert \le G$라 하면 [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]의 (3)에 의해
  $$
  \begin{aligned}
  |\Gamma(e)| &\le G\varepsilon\sqrt{2\pi\Lambda}\,\lVert \mathsf{D}e \rVert \\
  &\le \frac{\sqrt{2\pi}}{2}\,GA\,\varepsilon^3\Lambda
  \end{aligned}
  $$
  이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 이것을 $\pi\varepsilon^2$으로 나눈 것은 $0$으로 수렴한다.

셋을 더하면 구하는 식이다. 영차항 $u$는 위상미분에 $U(z)Q(z)$를 하나 더한다.
:::
