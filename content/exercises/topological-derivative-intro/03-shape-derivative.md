---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[가장자리로 갈수록 센 하중]
$f(x) = \lVert x \rVert^2$이고 $\Omega = B(0, R) \subseteq \mathbb{R}^2$라 하자.

1. $\Omega$에서 $-\operatorname{lap} u = f$이고 경계에서 $0$인 함수를 $\lVert x \rVert$의 다항식으로 구하고, 에너지 $E(\Omega)$를 구하라.
2. 모든 변형장 $V$에서 $\mathrm{d}E(\Omega)[V] = -\dfrac{R^6}{32}\,\mathrm{d}\!\operatorname{vol}(\Omega)[V]$임을 보여라.
3. $\Omega$에서 $V(x) = R^{-1}x$인 변형장에서 2의 값을 구하고, 1의 에너지를 $R$로 미분한 것과 견주어라.
4. $b \in \mathbb{R}^2$이고 $\Omega$에서 $V(x) = b$이면 $\mathrm{d}E(\Omega)[V]$는 얼마인가?
:::

:::solution
$\rho = \lVert x \rVert$로 쓴다.

**1.** $\rho^4 = (x_1^2 + x_2^2)^2$이므로 $\operatorname{lap}\rho^4 = 16\rho^2$이다. 따라서
$$
u(x) = \tfrac{1}{16}(R^4 - \rho^4)
$$
은 $\mathbb{R}^2$에서 $-\operatorname{lap} u = \rho^2$이고 $\rho = R$에서 $0$이다. $u$는 [[hadamard-formula|아다마르 공식]]의 (4)–(6)의 가정을 만족하고 해 $u_\Omega$를 준다. 이것을 확인하자. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_\Omega u \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$이다. $\partial_ju$의 약한 도함수도 보통의 도함수가 주므로([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)), [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
&\sum_j \langle \mathsf{D}_jv, J_\Omega(\partial_ju) \rangle \\
&\quad = -\langle v, J_\Omega\operatorname{lap} u \rangle = \langle v, J_\Omega f \rangle
\end{aligned}
$$
이다. 아래의 문제에서도 식으로 적은 해는 이 방법으로 확인한다.

[[shape-derivative-of-the-dirichlet-energy|에너지의 모양 미분]]의 (1)과 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해
$$
\begin{aligned}
E(\Omega) &= -\frac12\int_\Omega fu \\
&= -\frac{\pi}{16}\int_0^R \rho^3(R^4 - \rho^4)\,d\rho \\
&= -\frac{\pi R^8}{128}
\end{aligned}
$$
이다.

**2.** 경계에서 $\partial_\nu u = -\frac14R^3$이다. 아다마르 공식의 (4)와 (1)에 의해
$$
\begin{aligned}
\mathrm{d}E(\Omega)[V] &= -\frac12 \cdot \frac{R^6}{16}\int_{\partial\Omega} \langle V, \nu \rangle \\
&= -\frac{R^6}{32}\int_\Omega \operatorname{div} V
\end{aligned}
$$
이고, 마지막 적분은 [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (5)에 의해 $\mathrm{d}\!\operatorname{vol}(\Omega)[V]$이다.

**3.** $\int_\Omega \operatorname{div} V = \frac2R \cdot \pi R^2 = 2\pi R$이므로 값은 $-\frac{\pi R^7}{16}$이다. $-\frac{\pi R^8}{128}$을 $R$로 미분하면 $-\frac{8\pi R^7}{128}$로 같다. $0$에 가까운 $t$에서 $T_t(\Omega) = B(0, R + t)$이므로 같아야 한다.

**4.** $\operatorname{div} V = 0$이므로 2에 의해 $0$이다. 하중은 상수가 아니고 영역만 움직이지만, 원점이 중심인 원판에서는 평행이동이 에너지를 일차로 바꾸지 않는다.
:::

:::exercise[에너지가 크기의 거듭제곱인 하중]
$k \ge 0$인 실수 $k$에 대하여, 연속미분가능한 $f : \mathbb{R}^n \to \mathbb{R}$가 모든 $x$와 모든 양수 $s$에서 $f(sx) = s^kf(x)$를 만족한다고 하자. $\Omega$는 $\mathbb{R}^n$의 유계 열린집합이다.

1. $\Omega$에서 $V(x) = x$인 변형장 $V$에서 $\mathrm{d}E(\Omega)[V] = (n + 2 + 2k)\,E(\Omega)$임을 보여라.
2. $s\Omega = \{sx : x \in \Omega\}$라 하자. 모든 양수 $s$에서 $E(s\Omega) = s^{n + 2 + 2k}E(\Omega)$임을 1만으로 보여라.
3. 앞 문제의 원판에서 1을 확인하라.
:::

:::solution
**1.** $f(sx) = s^kf(x)$를 $s = 1$에서 미분하면 $\langle \operatorname{grad} f(x), x \rangle = kf(x)$이다. $\Omega$에서 $\operatorname{div} V = n$, $A'(0) = (n - 2)I_n$이고
$$
\begin{aligned}
\operatorname{div}(fV) &= nf + \langle \operatorname{grad} f, x \rangle \\
&= (n + k)f
\end{aligned}
$$
이다. [[shape-derivative-of-the-dirichlet-energy|에너지의 모양 미분]]의 (2)에 의해
$$
\begin{aligned}
\mathrm{d}E(\Omega)[V] = {}&\tfrac{n - 2}{2}\lVert \mathsf{D}u \rVert^2 \\
&- (n + k)\langle J_\Omega f, u \rangle
\end{aligned}
$$
이고, 같은 항목의 (1)에 의해 $\lVert \mathsf{D}u \rVert^2 = \langle J_\Omega f, u \rangle = -2E(\Omega)$이므로 값은
$$
\begin{aligned}
&-(n - 2)E(\Omega) + 2(n + k)E(\Omega) \\
&\quad = (n + 2 + 2k)E(\Omega)
\end{aligned}
$$
이다.

**2.** $g(s) = E(s\Omega)$로 쓰고 $s > 0$을 고정하자. $s\Omega$에서 $V(x) = x$인 변형장을 쓰면 $0$에 가까운 $t$에서 $T_t(s\Omega) = (1 + t)s\Omega$이다. 1을 $s\Omega$에 쓰면 $t$의 함수 $g((1 + t)s)$는 $0$에서 미분가능하고 미분계수는 $(n + 2 + 2k)g(s)$이다. 따라서 $g$는 $s$에서 미분가능하고
$$
s\,g'(s) = (n + 2 + 2k)\,g(s)
$$
이다. $p = n + 2 + 2k$로 두면 $s^{-p}g(s)$의 도함수는 $s^{-p-1}(s\,g'(s) - p\,g(s)) = 0$이므로 $s^{-p}g(s)$는 $(0, \infty)$에서 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)), 그 값은 $g(1) = E(\Omega)$이다.

**3.** $n = 2$, $k = 2$이므로 $n + 2 + 2k = 8$이다. 1의 값은 $8 \cdot \bigl(-\frac{\pi R^8}{128}\bigr) = -\frac{\pi R^8}{16}$이다. 앞 문제의 2에서 $V(x) = x$로 두면 $\mathrm{d}\!\operatorname{vol}(\Omega)[V] = 2\pi R^2$이므로 $-\frac{R^6}{32} \cdot 2\pi R^2 = -\frac{\pi R^8}{16}$으로 같다.
:::

:::exercise[원판을 아핀 변형장으로 밀 때의 물질 미분]
$\Omega = B(0, R) \subseteq \mathbb{R}^2$이고 $f = 1$이라 하자. $B$는 $2 \times 2$ 행렬, $b \in \mathbb{R}^2$이고 $\Omega$에서 $V(x) = Bx + b$이다.

1. 물질 미분이 $\dot{u}[V] = (\operatorname{tr} B)\,u$임을 보여라.
2. 1에서 컴플라이언스의 모양 미분을 구하고, 에너지의 모양 미분의 공식으로 얻은 값과 견주어라.
3. $B$의 첫째 행이 $(1, 0)$, 둘째 행이 $(0, -1)$이고 $b = 0$이면 $T_t(\Omega)$는 어떤 집합인가? 이때 물질 미분은 얼마인가?
:::

:::solution
$u$는 $\frac14(R^2 - \lVert x \rVert^2)$이 주는 원소이다([[shape-derivative-examples|모양 미분의 예]]의 (1)). $\beta = \operatorname{tr} B$로 쓴다.

**1.** $\mathsf{D}u$는 벡터장 $-\frac12x$가 준다. $\Omega$에서 $A'(0) = \beta I_2 - B - B^T$는 상수행렬이므로 $\mathsf{M}_{A'(0)}\mathsf{D}u$는 벡터장
$$
G(x) = -\tfrac12(\beta I_2 - B - B^T)x
$$
가 주는 원소이다. $G$의 발산은 상수이고
$$
\begin{aligned}
\operatorname{div} G &= -\tfrac12\operatorname{tr}(\beta I_2 - B - B^T) \\
&= -\tfrac12(2\beta - 2\beta) = 0
\end{aligned}
$$
이다. $G$의 성분은 유계 영역에서 연속미분가능하고 도함수가 유계이므로, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)과 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해 모든 $w \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
\langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}w \rangle &= -\langle J_\Omega\operatorname{div} G, w \rangle \\
&= 0
\end{aligned}
$$
이다. 또 $\operatorname{div}(fV) = \beta$이다. 그러므로 [[material-derivative|물질 미분]]의 (2)의 방정식은
$$
\langle \mathsf{D}\dot{u}, \mathsf{D}w \rangle = \beta\langle J_\Omega1, w \rangle
$$
이다. $u$의 방정식의 $\beta$배이므로 해의 유일성에 의해 $\dot{u} = \beta u$이다.

**2.** [[pulled-back-poisson-problem|고정한 영역으로 당긴 푸아송 문제]]의 (3)의 (i)에 의해 $C(T_t(\Omega)) = \ell_t(\hat{u}_t)$이다. $\ell_t$의 도함수는 $\ell'(w) = \beta\langle J_\Omega1, w \rangle$이고 $\hat{u}_t$의 도함수는 $\beta u$이므로
$$
\begin{aligned}
&\ell_t(\hat{u}_t) - \ell_0(u) \\
&\ = (\ell_t - \ell_0)(\hat{u}_t) + \ell_0(\hat{u}_t - u)
\end{aligned}
$$
를 $t$로 나눈 극한은 $\ell'(u) + \ell_0(\beta u) = 2\beta C(\Omega)$이다. 곧 $\mathrm{d}C(\Omega)[V] = 2\beta C(\Omega)$이다.

한편 모양 미분의 예의 (2)에서 $\mathrm{d}E(\Omega)[V] = -\frac{R^2}{8} \cdot \beta\pi R^2$이고, [[shape-derivative-of-the-dirichlet-energy|에너지의 모양 미분]]의 (3)에 의해 $\mathrm{d}C(\Omega)[V] = \frac14\beta\pi R^4$이다. $C(\Omega) = -2E(\Omega) = \frac{\pi R^4}{8}$이므로 두 값은 같다.

**3.** $T_t(x) = ((1 + t)x_1,\ (1 - t)x_2)$이므로 $T_t(\Omega)$는 두 반축이 $(1 + t)R$와 $(1 - t)R$인 타원의 안쪽이다. $\operatorname{tr} B = 0$이므로 물질 미분은 $0$이다. 영역은 일차로 바뀌지만, 처음의 원판으로 당겨서 본 해는 일차로는 바뀌지 않는다.
:::

:::exercise[두 원판에 재료를 나누기]
$p_1, p_2 \in \mathbb{R}^2$, $R_1, R_2 > 0$이고 $R_1 + R_2 < \lVert p_1 - p_2 \rVert$라 하자. $\Omega_i = B(p_i, R_i)$, $\Omega = \Omega_1 \cup \Omega_2$이고 $f = 1$이다.

1. $\Omega_i$에서 $\frac14(R_i^2 - \lVert x - p_i \rVert^2)$인 함수가 $u_\Omega$를 줌을 보여라.
2. 모든 변형장 $V$에서
   $$
   \begin{aligned}
   &\mathrm{d}E(\Omega)[V] \\
   &\quad = -\frac18\sum_{i=1}^{2} R_i^2\int_{\Omega_i} \operatorname{div} V
   \end{aligned}
   $$
   임을 보여라.
3. $R_1 > R_2$이면 $\mathrm{d}\!\operatorname{vol}(\Omega)[V] = 0$이지만 $\mathrm{d}E(\Omega)[V] < 0$인 변형장 $V$가 있음을 보여라. 원판 하나에서는 왜 그런 $V$가 없는가?
:::

:::solution
$R_1 + R_2 < \lVert p_1 - p_2 \rVert$이므로 두 닫힌 원판 $C(p_i, R_i)$는 서로소이다.

**1.** 적힌 함수를 $w$라 하고 $\partial\Omega$에서는 $0$으로 둔다. $w$는 $\overline{\Omega}$에서 연속이고 경계에서 $0$이며, $\Omega$에서 연속미분가능하고 도함수가 유계이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$이다. $\Omega$의 모든 점에서 $-\operatorname{lap} w = 1$이고 이계 편도함수는 유계이므로, 첫 문제의 1에서와 같이 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\langle \mathsf{D}v, \mathsf{D}(J_\Omega w) \rangle = \langle v, J_\Omega1 \rangle$이다. 곧 $J_\Omega w = u_\Omega$이다.

**2.** [[shape-derivative-of-the-dirichlet-energy|에너지의 모양 미분]]의 (2)의 두 내적은 $\Omega$ 위의 적분이고, 두 원판 위의 적분의 합이다. $w_i(x) = \frac14(R_i^2 - \lVert x - p_i \rVert^2)$은 $\mathbb{R}^2$에서 $-\operatorname{lap} w_i = 1$을 만족하므로 [[hadamard-formula|아다마르 공식]]의 (3)과 (1)에 의해, $i$번째 원판의 몫은
$$
\begin{aligned}
W = {}&\tfrac12\lVert \operatorname{grad} w_i \rVert^2\,V \\
&- \langle V, \operatorname{grad} w_i \rangle \operatorname{grad} w_i \\
&- w_i\,V
\end{aligned}
$$
에 대한 경계 적분 $\int_{\partial\Omega_i} \langle W, \nu \rangle$이다. 경계에서 $w_i = 0$이고 $\operatorname{grad} w_i = -\frac12R_i\nu$이므로
$$
\begin{aligned}
\langle W, \nu \rangle &= \bigl(\tfrac18 - \tfrac14\bigr)R_i^2\langle V, \nu \rangle \\
&= -\tfrac18R_i^2\langle V, \nu \rangle
\end{aligned}
$$
이다. 아다마르 공식의 (1)을 $V$에 쓰면 $i$번째 몫은 $-\frac18R_i^2\int_{\Omega_i} \operatorname{div} V$이다.

**3.** 두 닫힌 원판은 서로소인 콤팩트 집합이므로, [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)로 $C(p_i, R_i)$에서 $1$이고 다른 원판에서 $0$인 범프 함수 $\chi_i$를 잡을 수 있다($C(p_i, R_i)$를 품고 다른 닫힌 원판과 만나지 않는 조금 더 큰 열린 원판을 쓴다).
$$
\begin{aligned}
V(x) = {}&\frac{\chi_1(x)}{R_1^2}(x - p_1) \\
&- \frac{\chi_2(x)}{R_2^2}(x - p_2)
\end{aligned}
$$
로 두면 $\Omega_1$에서 $\operatorname{div} V = \frac{2}{R_1^2}$, $\Omega_2$에서 $\operatorname{div} V = -\frac{2}{R_2^2}$이다. 두 원판 위의 적분은 $2\pi$와 $-2\pi$이므로 넓이의 모양 미분은 $0$이고, 2에 의해
$$
\mathrm{d}E(\Omega)[V] = -\frac{\pi}{4}(R_1^2 - R_2^2) < 0
$$
이다. 작은 원판의 재료를 큰 원판으로 옮기면 에너지가 낮아진다.

원판 하나에서는 $(\partial_\nu u)^2$이 경계에서 상수이어서 에너지의 모양 미분이 넓이의 모양 미분의 상수배이다([[shape-derivative-examples|모양 미분의 예]]의 (2)). 두 원판에서는 이 상수가 경계의 두 원에서 $\frac14R_1^2$과 $\frac14R_2^2$으로 다르다.
:::

:::exercise[영역을 넓힐 때의 에너지]
$f : \mathbb{R}^n \to \mathbb{R}$는 연속미분가능하고 $\Omega$, $\Omega'$은 $\mathbb{R}^n$의 유계 열린집합이다.

1. $\Omega \subseteq \Omega'$이면 $E(\Omega') \le E(\Omega)$임을 보여라.
2. $V$가 변형장이고 $0$에 가까운 모든 양수 $t$에서 $\Omega \subseteq T_t(\Omega)$이면 $\mathrm{d}E(\Omega)[V] \le 0$임을 보여라. 해가 경계까지 매끄럽다고 가정하지 않는다.
3. $n = 2$이고, 모든 $x \in \Omega$와 $0 < \lambda \le 1$에서 $\lambda x \in \Omega$라 하자. 해 $u = u_\Omega$에 대하여
   $$
   \langle J_\Omega(2f + \langle \operatorname{grad} f, x \rangle),\ u \rangle \ge 0
   $$
   임을 보여라. 여기서 $\langle \operatorname{grad} f, x \rangle$는 $x$에서의 값이 $\langle \operatorname{grad} f(x), x \rangle$인 함수이다.
4. $\Omega = B(0, 1)$이고 $f(x) = 1 - \alpha\lVert x \rVert^2$일 때 3의 왼쪽을 구하라. $0$이 되는 실수 $\alpha$는 무엇이고, 그때 경계에서 해의 기울기는 어떠한가?
:::

:::solution
**1.** $w = \operatorname{ext}_{\Omega'}u_\Omega$라 하자. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $w \in \mathbf{H}^1_0(\Omega')$이고 $\mathsf{D}_jw = \operatorname{ext}_{\Omega'}(\mathsf{D}_ju_\Omega)$이다. 영 연장은 내적을 보존하므로 $\lVert \mathsf{D}w \rVert = \lVert \mathsf{D}u_\Omega \rVert$이고, [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (ii)와 (1)에 의해
$$
\begin{aligned}
\langle J_{\Omega'}f, w \rangle &= \langle \operatorname{res}_\Omega(J_{\Omega'}f), u_\Omega \rangle \\
&= \langle J_\Omega f, u_\Omega \rangle
\end{aligned}
$$
이다. 따라서 $\frac12\lVert \mathsf{D}w \rVert^2 - \langle J_{\Omega'}f, w \rangle = E(\Omega)$이다. $E(\Omega')$은 이런 값 가운데 가장 작은 것이므로([[shape-derivative-of-the-dirichlet-energy|에너지의 모양 미분]]의 (1)) $E(\Omega') \le E(\Omega)$이다.

**2.** 1에 의해 $0$에 가까운 양수 $t$에서 $(E(T_t(\Omega)) - E(\Omega))/t \le 0$이다. 모양 미분은 있으므로(같은 항목의 (2)) 양수 쪽에서 본 극한과 같고, $0$ 이하이다.

**3.** $\Omega$에서 $V(x) = x$인 변형장을 쓴다. $0$에 가까운 양수 $t$에서 $T_t(\Omega) = (1 + t)\Omega$이다. $x \in \Omega$이면 가정에 의해 $(1 + t)^{-1}x \in \Omega$이므로 $x \in T_t(\Omega)$이다. 곧 $\Omega \subseteq T_t(\Omega)$이고 2에 의해 $\mathrm{d}E(\Omega)[V] \le 0$이다. $n = 2$이므로 $\Omega$에서 $A'(0) = 2I_2 - 2I_2 = 0$이고 $\operatorname{div}(fV) = 2f + \langle \operatorname{grad} f, x \rangle$이다. 에너지의 모양 미분의 (2)에 의해 $\mathrm{d}E(\Omega)[V]$는 문제의 내적에 $-1$을 곱한 것이다.

**4.** $\rho = \lVert x \rVert$로 쓰면 해는
$$
u = \tfrac14(1 - \rho^2) - \tfrac{\alpha}{16}(1 - \rho^4)
$$
이 준다. 경계에서 $\partial_\nu u = -\frac12 + \frac{\alpha}{4}$이므로 [[hadamard-formula|아다마르 공식]]의 (4)에 의해
$$
\begin{aligned}
\mathrm{d}E(\Omega)[V] &= -\frac12 \cdot 2\pi\Bigl(\frac{\alpha}{4} - \frac12\Bigr)^2 \\
&= -\frac{\pi}{16}(\alpha - 2)^2
\end{aligned}
$$
이다. 3의 왼쪽은 $\frac{\pi}{16}(\alpha - 2)^2$이다. 이것이 $0$인 것은 정확히 $\alpha = 2$일 때이고, 그때 경계에서 $\partial_\nu u = 0$이다. 해 $\frac18(1 - \rho^2)^2$은 경계에서 값과 기울기가 모두 $0$이어서, 경계를 조금 밀어도 에너지가 일차로 바뀌지 않는다.
:::

:::exercise[해의 적분의 모양 미분]
$f : \mathbb{R}^n \to \mathbb{R}$가 연속미분가능하고, $\mathbb{R}^n$의 유계 열린집합 $\Omega$마다 $u_\Omega$는 $-\operatorname{lap} u = J_\Omega f$의 디리클레 문제의 약한 해이다. $J(\Omega) = \langle J_\Omega1, u_\Omega \rangle$로 둔다. 하중은 $f$인데 해를 재는 데에는 값이 $1$인 함수를 쓰므로, 이것은 일반으로 컴플라이언스와 다르다.

1. $u = u_\Omega$이고 $q \in \mathbf{H}^1_0(\Omega)$를 $-\operatorname{lap} q = J_\Omega1$의 약한 해라 하자. 모든 변형장 $V$에서 $\mathrm{d}J(\Omega)[V]$가 있고
   $$
   \begin{aligned}
   &\mathrm{d}J(\Omega)[V] \\
   &\ = \langle J_\Omega\operatorname{div} V, u \rangle \\
   &\quad + \langle J_\Omega\operatorname{div}(fV), q \rangle \\
   &\quad - \langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}q \rangle
   \end{aligned}
   $$
   임을 보여라.
2. $n = 2$, $\Omega = B(0, R)$, $f(x) = \lVert x \rVert^2$이고 $\Omega$에서 $V(x) = x$일 때 1의 값을 구하고, $J(B(0, R))$를 직접 구해 확인하라.
:::

:::solution
**1.** [[pulled-back-poisson-problem|고정한 영역으로 당긴 푸아송 문제]]의 기호를 쓴다. 그 항목의 (1)의 둘째 등식은 모든 연속함수에서 성립하므로, $f$의 자리에 값이 $1$인 상수함수를 넣으면
$$
\begin{aligned}
J(T_t(\Omega)) &= \langle J_{\Omega_t}1, u_t \rangle \\
&= \langle J_\Omega\delta(t), \hat{u}_t \rangle
\end{aligned}
$$
이다. $m_t(w) = \langle J_\Omega\delta(t), w \rangle$로 두면, [[material-derivative|물질 미분]]의 (1)을 상수함수 $1$에 쓴 것에 의해 모임 $(m_t)$는 $0$에서 고르게 미분가능하고 도함수는 $m'(w) = \langle J_\Omega\operatorname{div} V, w \rangle$이다.

$\hat{u}_t$는 모임 $(a_t)$, $(\ell_t)$의 상태이고, 이 모임은 같은 항목의 (1)에 의해 고르게 미분가능하며 $a_0$은 강압적이다. [[adjoint-state|수반 상태]]의 (4)를 $b_t = 0$, $d_t = 0$으로 두고 쓰면 (3)의 가정이 성립하고 $\dot{J} = m'(u)$, $J'(h) = m_0(h) = \langle J_\Omega1, h \rangle$이다. 수반 상태의 방정식은 모든 $v$에서 $\langle \mathsf{D}v, \mathsf{D}q \rangle = \langle J_\Omega1, v \rangle$이므로 문제의 $q$가 그 해이다. 따라서 (3)에 의해 모양 미분이 있고 그 값은 $m'(u) + \ell'(q) - a'(u, q)$이다. 이것이 적힌 식이다.

**2.** $\Omega$에서 $\operatorname{div} V = 2$, $A'(0) = 0$이고 $\operatorname{div}(fV) = 2f + 2f = 4f$이다. 그러므로
$$
\mathrm{d}J(\Omega)[V] = 2J(\Omega) + 4\langle J_\Omega f, q \rangle
$$
이다. 두 방정식에서 $\langle J_\Omega f, q \rangle = \langle \mathsf{D}u, \mathsf{D}q \rangle = \langle J_\Omega1, u \rangle = J(\Omega)$이므로 값은 $6J(\Omega)$이다.

첫 문제의 1에서 $u$는 $\frac{1}{16}(R^4 - \lVert x \rVert^4)$이 주므로
$$
\begin{aligned}
J(\Omega) &= \frac{\pi}{8}\int_0^R \rho(R^4 - \rho^4)\,d\rho \\
&= \frac{\pi}{8} \cdot \frac{R^6}{3} = \frac{\pi R^6}{24}
\end{aligned}
$$
이다. 따라서 1의 값은 $\frac{\pi R^6}{4}$이다. 직접 보면 $J(T_t(\Omega)) = J(B(0, (1 + t)R)) = (1 + t)^6J(\Omega)$이고 $0$에서의 미분계수는 $6J(\Omega)$로 같다.
:::

:::exercise[모든 모양 미분이 0 인데 가장 작지 않은 원판]
$f = 1$이고 목표 $u_{\mathrm{d}}$는 값이 양수 $c$인 상수함수라 하자. $J$는 이 목표의 추적 범함수이고 $\Omega = B(0, R) \subseteq \mathbb{R}^2$이다.

1. $\lVert x \rVert$의 다항식으로 수반 상태 $q$를 구하라.
2. 모든 변형장 $V$에서
   $$
   \begin{aligned}
   &\mathrm{d}J(\Omega)[V] \\
   &\quad = \frac{(R^2 - 4c)^2}{32}\int_{\partial\Omega} \langle V, \nu \rangle
   \end{aligned}
   $$
   임을 보여라.
3. $R = 2\sqrt{c}$이면 모든 방향의 모양 미분이 $0$이다. 이 원판에서 $J$는, 원점이 중심이고 반지름이 가까운 원판들 가운데 가장 작은 값을 갖는가?
4. $R = 2\sqrt{c}$일 때 해 $u_\Omega$와 목표는 원판의 어느 점에서 가장 가까운가? 이 원판이 목표를 잘 따라간다고 할 수 있는가?
:::

:::solution
$\rho = \lVert x \rVert$로 쓴다. $u_\Omega$는 $u = \frac14(R^2 - \rho^2)$이 준다.

**1.** $\operatorname{lap}\rho^2 = 4$, $\operatorname{lap}\rho^4 = 16\rho^2$이다. $-\operatorname{lap} q = u - c$의 해를 $\alpha + \beta\rho^2 + \gamma\rho^4$로 놓으면 $-4\beta = \frac14R^2 - c$, $-16\gamma = -\frac14$이고, $\rho = R$에서 $0$이라는 조건으로 $\alpha$를 정하면
$$
\begin{aligned}
q = {}&\tfrac{1}{64}(3R^4 - 4R^2\rho^2 + \rho^4) \\
&- \tfrac{c}{4}(R^2 - \rho^2)
\end{aligned}
$$
이다.

**2.** 경계에서 $\partial_\nu u = -\frac R2$이고
$$
\partial_\nu q = -\frac{R^3}{16} + \frac{cR}{2}
$$
이다. [[shape-derivative-of-the-tracking-functional|목표 추적 범함수의 모양 미분]]의 (3)에 의해 $\langle V, \nu \rangle$에 곱하는 수는
$$
\begin{aligned}
\frac{c^2}{2} + \partial_\nu u\,\partial_\nu q &= \frac{c^2}{2} + \frac{R^4}{32} - \frac{cR^2}{4} \\
&= \frac{(R^2 - 4c)^2}{32}
\end{aligned}
$$
이다. 이 수는 경계에서 상수이므로 적분 밖으로 나온다.

**3.** 아니다. $j(R) = J(B(0, R))$로 쓰자. 모든 $R > 0$에서 $B(0, R)$와 그 안에서 $V(x) = R^{-1}x$인 변형장에 2를 쓰면
$$
j'(R) = \frac{\pi R}{16}(R^2 - 4c)^2
$$
이다. $R \ne 2\sqrt{c}$이면 양수이다. 따라서 $(0, 2\sqrt{c}]$와 $[2\sqrt{c}, \infty)$의 각각에서 $j$는 순증가이고([[mean-value-theorem|평균값 정리]]), 합해서 $(0, \infty)$에서 순증가이다. 반지름을 조금 줄이면 $J$가 줄어든다. 모든 모양 미분이 $0$이라는 것은 가장 작기 위한 필요조건이고 충분조건이 아니다.

**4.** $R^2 = 4c$이면 $u = c - \frac14\rho^2$이므로 $u$와 목표의 차는 $\frac14\rho^2$이고, 중심에서 꼭 같고 경계에서 $c$만큼 다르다. 잘 따라간다고 할 수 없다. $J$의 값은
$$
\frac12 \cdot 2\pi\int_0^{2\sqrt{c}} \frac{\rho^5}{16}\,d\rho = \frac{2\pi c^3}{3}
$$
이고 더 작은 원판에서 $J$는 더 작다. 이 범함수는 목표에 맞지 않는 정도를 영역에서 적분하므로, 영역을 줄이는 것만으로도 값이 작아진다.
:::
