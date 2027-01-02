---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[값이 가장 많이 줄어드는 자리 찾기]
$\Omega = B((0, 0), 1)$이고 $f$와 $h$는 $x$에서의 값이 각각 $1$, $4 + 16x_1$인 함수가 주는 원소이다. $r = \lVert x \rVert$로 쓴다. 구멍에서 디리클레 조건을 주는 방식 (나)와 $s(\varepsilon) = 1/\ln(1/\varepsilon)$을 쓴다.

1. $u$와 $q$를 주는 함수를 구하고 위상미분 $\mathrm{D}^{\mathrm{top}}_{s}J(z)$를 구하라.
2. 작은 구멍이 $J$의 값을 늘리는 자리와 줄이는 자리를 나누어라. 경계가 되는 직선 위의 점에서는 무엇을 말할 수 있는가?
3. 위상미분이 가장 작은 점을 구하라.
:::

:::solution
**1.** $U(x) = \frac{1}{4}(1 - r^2)$, $Q(x) = (1 - r^2)(1 + 2x_1)$로 둔다. $-\operatorname{lap}(1 - r^2) = 4$이고 $-\operatorname{lap}(2x_1(1 - r^2)) = 16x_1$이며 둘 다 단위원에서 $0$이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$, $q = J_\Omega Q$이다. [[topological-expansion-for-a-dirichlet-hole|디리클레 구멍의 위상미분]]의 (2)에 의해
$$
\begin{aligned}
&\mathrm{D}^{\mathrm{top}}_{s}J(z) = -2\pi U(z)Q(z) \\
&\quad = -\frac{\pi}{2}(1 - \lVert z \rVert^2)^2(1 + 2z_1)
\end{aligned}
$$
이다.

**2.** $\Omega$에서 $(1 - \lVert z \rVert^2)^2 > 0$이므로 부호는 $1 + 2z_1$이 정한다. $z_1 < -\frac{1}{2}$이면 위상미분이 양수여서 충분히 작은 구멍은 값을 늘리고, $z_1 > -\frac{1}{2}$이면 줄인다. $z_1 = -\frac{1}{2}$이면 $q(z) = 0$이므로 디리클레 구멍의 위상미분의 (4)에 의해 작은 $\varepsilon$에서 $|J(u_\varepsilon) - J(u)| \le A\varepsilon^2$인, $\varepsilon$에 따르지 않는 $A$가 있다. 변화가 $1/\ln(1/\varepsilon)$의 크기가 아니라 넓이 이하의 크기라는 것은 알지만, 이 정리만으로는 그 부호를 알 수 없다.

**3.** $\lVert z \rVert = t$를 고정하면 $1 + 2z_1$은 $z_1 = t$일 때 가장 크다. 따라서 $0 \le t < 1$에서 $g(t) = (1 - t^2)^2(1 + 2t)$의 값이 가장 큰 $t$를 찾으면 된다.
$$
\begin{aligned}
g'(t) &= -4t(1 - t^2)(1 + 2t) \\
&\quad + 2(1 - t^2)^2 \\
&= 2(1 - t^2)(1 - 2t - 5t^2)
\end{aligned}
$$
이고, $1 - 2t - 5t^2$은 $0 \le t < 1$에서 $t_0 = \frac{\sqrt6 - 1}{5}$을 지나며 양수에서 음수로 바뀐다. 그러므로 가장 작은 점은 $(t_0, 0)$ 하나이고 $t_0$은 $0.29$쯤이다. 상태 $u$만 보면 가운데가 가장 크지만, 비용 $h$가 오른쪽에 쏠려 있어 자리가 오른쪽으로 옮겨 간다.
:::

:::exercise[겹친 두 원판의 로뱅 상수 가두기]
$p = (1, 0)$이고 $\Omega = B((0, 0), 1) \cup B(p, 1)$이며 $z = (\frac{1}{2}, 0)$이다.

1. $\Omega$에 포함되는 원판 $B((0, 0), 1)$로 $z$에서의 로뱅 상수 $\kappa_z$를 아래에서 어림하라.
2. $B(z, \frac{\sqrt3}{2}) \subseteq \Omega \subseteq B(z, \frac{3}{2})$임을 보이고, $\kappa_z$를 위아래에서 어림하라. 1의 아래 어림과 어느 쪽이 나은가?
3. $\varepsilon = 10^{-3}$일 때 $\operatorname{cap}_\Omega(z, \varepsilon)$을 위아래에서 어림하라.
:::

:::solution
**1.** [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 (6)에 의해 단위원판 $B((0, 0), 1)$의 $z$에서의 로뱅 상수는 $\ln(1 - \frac{1}{4}) = \ln\frac{3}{4}$이다. 그 (5)에 의해 $\kappa_z \ge \ln\frac{3}{4}$이고, 이 수는 $-0.288$쯤이다.

**2.** $\lVert w \rVert < \frac{\sqrt3}{2}$이고 $x = z + w$라 하자. $w_1 \le 0$이면
$$
\lVert x \rVert^2 = \tfrac{1}{4} + w_1 + \lVert w \rVert^2 < 1
$$
이고, $w_1 \ge 0$이면
$$
\lVert x - p \rVert^2 = \tfrac{1}{4} - w_1 + \lVert w \rVert^2 < 1
$$
이다. 어느 쪽이든 $x \in \Omega$이다. 또 $x \in \Omega$이면 $x$는 $(0, 0)$이나 $p$에서 거리가 $1$보다 작고 두 점은 $z$에서 거리가 $\frac{1}{2}$이므로, $\lVert x - z \rVert < \frac{3}{2}$이다.

로그 윤곽 함수와 로뱅 상수의 (6)에 의해 중심이 $z$이고 반지름이 $\rho$인 원판의 $z$에서의 로뱅 상수는 $\ln\rho$이다. 그 (5)를 두 번 쓰면
$$
\ln\frac{\sqrt3}{2} \le \kappa_z \le \ln\frac{3}{2}
$$
이고, 두 수는 $-0.144$와 $0.405$쯤이다. $\frac{\sqrt3}{2} > \frac{3}{4}$이므로 아래 어림은 1보다 이것이 낫다. 앞의 원판은 더 크지만 $z$가 그 가장자리에 치우쳐 있다.

**3.** [[capacity-of-a-small-disc|작은 원판의 용량]]의 (5)에서 $R_1 = \frac{\sqrt3}{2}$, $R_2 = \frac{3}{2}$으로 두면
$$
\begin{aligned}
\frac{2\pi}{\ln 1500} &\le \operatorname{cap}_\Omega(z, 10^{-3}) \\
&\le \frac{2\pi}{\ln(500\sqrt3)}
\end{aligned}
$$
이다. 왼쪽은 $0.859$쯤, 오른쪽은 $0.929$쯤이다.
:::

:::exercise[용량으로 로뱅 상수 읽기]
$\Omega$는 $\mathbb{R}^2$의 유계 열린집합이고 $z \in \Omega$이다.

1. $\displaystyle\lim_{\varepsilon \to 0^+} \Bigl(\frac{2\pi}{\operatorname{cap}_\Omega(z, \varepsilon)} - \ln\frac{1}{\varepsilon}\Bigr) = \kappa_z$임을 보여라.
2. $\lambda > 0$이고 $\Omega' = \{\lambda x : x \in \Omega\}$라 하자. $C(z, \varepsilon) \subseteq \Omega$인 모든 $\varepsilon > 0$에서 $\operatorname{cap}_{\Omega'}(\lambda z, \lambda\varepsilon) = \operatorname{cap}_\Omega(z, \varepsilon)$임을 보여라.
3. $\Omega'$의 $\lambda z$에서의 로뱅 상수는 $\kappa_z + \ln\lambda$임을 보여라.
:::

:::solution
**1.** $L_\varepsilon = \ln\frac{1}{\varepsilon} + \kappa_z$로 쓰고, $\rho_0$과 $A$를 [[capacity-of-a-small-disc|작은 원판의 용량]]의 (2)의 것이라 하자. $0 < \varepsilon \le \rho_0/8$이면 그 부등식의 역수를 취해
$$
\frac{L_\varepsilon}{1 + \frac{A\varepsilon^2L_\varepsilon}{2\pi}} \le \frac{2\pi}{\operatorname{cap}_\Omega(z, \varepsilon)} \le L_\varepsilon
$$
이다. $t \ge 0$이면 $\frac{1}{1 + t} \ge 1 - t$이므로 왼쪽은 $L_\varepsilon - \frac{A}{2\pi}\varepsilon^2L_\varepsilon^2$ 이상이다. $\varepsilon L_\varepsilon = \varepsilon\ln\frac{1}{\varepsilon} + \varepsilon\kappa_z$는 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $0$으로 수렴하므로 $\varepsilon^2L_\varepsilon^2$도 그러하다. 따라서 가운데의 수에서 $L_\varepsilon$을 뺀 것은 $0$으로 수렴하고, 이것이 구하는 등식이다.

**2.** $T : \Omega \to \Omega'$을 $T(x) = \lambda x$로 정한다. $C(\lambda z, \lambda\varepsilon) = T(C(z, \varepsilon)) \subseteq \Omega'$이다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (4)에 의해 $T^*$는 $\mathbf{H}^1_0(\Omega')$을 $\mathbf{H}^1_0(\Omega)$ 위로 일대일로 보낸다. [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (iv)에 의해 $v$가 $B(\lambda z, \lambda\varepsilon)$에서 상수 $1$인 것은 정확히 $T^*v$가 $B(z, \varepsilon)$에서 상수 $1$일 때이다. 또 $n = 2$이므로 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (ii)에 의해 $\lVert \mathsf{D}(T^*v) \rVert = \lVert \mathsf{D}v \rVert$이다. 그러므로 두 용량은 같은 수들의 가장 작은 값이다.

**3.** $\Omega'$의 $\lambda z$에서의 로뱅 상수를 $\kappa'$이라 하자. 1을 $\Omega'$에 쓰고 $\varepsilon$ 대신 $\lambda\varepsilon$을 넣으면, 2에 의해
$$
\begin{aligned}
\kappa' &= \lim_{\varepsilon \to 0^+} \Bigl(\frac{2\pi}{\operatorname{cap}_\Omega(z, \varepsilon)} - \ln\frac{1}{\lambda\varepsilon}\Bigr) \\
&= \kappa_z + \ln\lambda
\end{aligned}
$$
이다. 길이의 단위를 바꾸면 로뱅 상수에는 로그만큼의 상수가 더해진다.
:::

:::exercise[가운데에 하중이 없을 때의 정확한 변화]
$\Omega = B((0, 0), 1)$이고 $r = \lVert x \rVert$로 쓴다. $f$는 $r < \frac{1}{2}$에서 $0$, $r \ge \frac{1}{2}$에서 $1$인 함수가 주는 원소이고 $h = f$이다. 구멍의 중심은 원점이고 $0 < \varepsilon < \frac{1}{2}$이며, 구멍에서는 디리클레 조건을 준다.

1. $r \le \frac{1}{2}$에서 값이 $c = \frac{3}{16} - \frac{\ln 2}{8}$이고 $r \ge \frac{1}{2}$에서 값이 $\frac{1 - r^2}{4} + \frac{\ln r}{8}$인 함수가 $u$를 줌을 보여라.
2. $J(u_\varepsilon) - J(u) = -\dfrac{2\pi c^2}{\ln(1/\varepsilon)}$임을 보여라.
3. $J(u)$를 구하고, $\varepsilon = 10^{-6}$일 때 $J$가 몇 퍼센트쯤 줄어드는지 구하라.
:::

:::solution
**1.** 그 함수를 $U$라 하자. $r = \frac{1}{2}$에서 둘째 식의 값은 $\frac{3}{16} - \frac{\ln 2}{8}$이고, 중심에서 멀어지는 방향의 도함수 $-\frac{r}{2} + \frac{1}{8r}$은 $r = \frac{1}{2}$에서 $0$이다. 따라서 $U$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하며, 단위원에서 $0$이다. 편도함수가 유계이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $u_* = J_\Omega U$는 $\mathbf{H}^1_0(\Omega)$의 원소이고 $\mathsf{D}_ju_* = J_\Omega(\partial_jU)$이다.

$\partial_jU$는 연속이고, 원 $r = \frac{1}{2}$ 밖에서 연속미분가능하며 편도함수가 유계이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)에 의해 $\mathsf{D}_j(\mathsf{D}_ju_*) = J_\Omega(\partial_j\partial_jU)$이다. $r < \frac{1}{2}$에서 $\operatorname{lap} U = 0$이고, $r > \frac{1}{2}$에서는 $\ln r$가 조화함수이므로 $\operatorname{lap} U = -1$이다. 따라서 $v \in \mathbf{H}^1_0(\Omega)$이면 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해
$$
\begin{aligned}
\langle \mathsf{D}v, \mathsf{D}u_* \rangle &= -\sum_{j=1}^{2} \langle v, \mathsf{D}_j(\mathsf{D}_ju_*) \rangle \\
&= \langle v, f \rangle
\end{aligned}
$$
이고, 약한 해는 하나뿐이므로 $u = u_*$이다.

**2.** $c > 0$이고 $\operatorname{res}_{B((0,0), \varepsilon)}u$는 상수 $c$가 주는 원소이다. 그러므로 $c^{-1}u$는 [[capacity-of-a-small-disc|작은 원판의 용량]]의 $K_\varepsilon$의 원소이고, 그 (1)에 의해 $u - P_\varepsilon u = c\,e_\varepsilon$이다. $h = f$이므로 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 (3)과 작은 원판의 용량의 (4)에 의해
$$
\begin{aligned}
J(u_\varepsilon) - J(u) &= -c^2\lVert \mathsf{D}e_\varepsilon \rVert^2 \\
&= -\frac{2\pi c^2}{\ln(1/\varepsilon)}
\end{aligned}
$$
이다. [[topological-expansion-for-a-dirichlet-hole|디리클레 구멍의 위상미분]]의 (1)에서 $\kappa_z = 0$, $u(z) = q(z) = c$인 경우이고, 여기서는 나머지가 아예 없다. 같은 하중에서 구멍의 원에 노이만 조건을 주면 $U$의 기울기가 그 원에서 $0$이므로, [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 (3)에 의해 해도 컴플라이언스도 바뀌지 않는다.

**3.** [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 $J(u)$는 $\frac{1}{2} \le r \le 1$에서 $2\pi r\,U$를 적분한 값이다. $r(1 - r^2)$의 원시함수 $\frac{r^2}{2} - \frac{r^4}{4}$와 $r\ln r$의 원시함수 $\frac{r^2}{2}\ln r - \frac{r^2}{4}$을 쓰면
$$
\begin{aligned}
\int_{1/2}^1 \frac{r(1 - r^2)}{4}\,dr &= \frac{9}{256}, \\
\int_{1/2}^1 \frac{r\ln r}{8}\,dr &= \frac{\ln 2}{64} - \frac{3}{128}
\end{aligned}
$$
이므로
$$
\begin{aligned}
J(u) &= 2\pi\Bigl(\frac{3}{256} + \frac{\ln 2}{64}\Bigr) \\
&= \frac{\pi(3 + 4\ln 2)}{128}
\end{aligned}
$$
이고 $0.1417$쯤이다. $c$는 $0.1009$쯤이고 $\ln 10^6$은 $13.82$쯤이므로 줄어드는 양은 $0.00463$쯤, 곧 $J(u)$의 $3.3$퍼센트쯤이다. 구멍의 넓이는 원판의 넓이의 $10^{-12}$배인데도 그렇다.
:::

:::exercise[원 위의 적분만 정할 때의 가장 작은 에너지]
$\Omega$, $z$, $\rho_0$, 내적 $a$는 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 것이고, $m_\varepsilon$은 [[circle-mean-functional|작은 원 위의 적분이 정하는 범함수]], $g_\varepsilon$과 $L_\varepsilon$은 [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 것이다. $0 < \varepsilon \le \frac{\rho_0}{4}$이다.

1. $m_\varepsilon(v) = 2\pi$인 $v \in \mathbf{H}^1_0(\Omega)$ 가운데 $\lVert \mathsf{D}v \rVert^2$의 값이 가장 작은 것은 $\frac{1}{L_\varepsilon}J_\Omega g_\varepsilon$ 하나이고, 그 값은 $\frac{2\pi}{L_\varepsilon}$임을 보여라.
2. $b \in \mathbb{R}^2$이고 $v \in \mathbf{H}^1_0(\Omega)$가 $B(z, \varepsilon)$에서 $x$에서의 값이 $1 + \langle b, x - z \rangle$인 함수로 주어지면 $\lVert \mathsf{D}v \rVert^2 \ge \frac{2\pi}{L_\varepsilon}$임을 보여라.
3. $\Omega = B(z, R)$이면, 1의 원소는 $C(z, \varepsilon)$의 용량을 주는 $e_\varepsilon$과 같음을 보여라.
:::

:::solution
**1.** $g = J_\Omega g_\varepsilon$, $v_0 = \frac{1}{L_\varepsilon}g$로 쓴다. 로그 윤곽 함수와 로뱅 상수의 (2)에 의해 $m_\varepsilon(g) = \lVert \mathsf{D}g \rVert^2 = 2\pi L_\varepsilon$이고 $L_\varepsilon > 0$이므로 $m_\varepsilon(v_0) = 2\pi$, $\lVert \mathsf{D}v_0 \rVert^2 = \frac{2\pi}{L_\varepsilon}$이다. $m_\varepsilon(v) = 2\pi$이고 $w = v - v_0$이라 하면 $m_\varepsilon(w) = 0$이므로 그 (1)에 의해 $a(v_0, w) = \frac{1}{L_\varepsilon}m_\varepsilon(w) = 0$이다. 따라서
$$
\begin{aligned}
\lVert \mathsf{D}v \rVert^2 &= \lVert \mathsf{D}v_0 \rVert^2 + \lVert \mathsf{D}w \rVert^2 \\
&\ge \frac{2\pi}{L_\varepsilon}
\end{aligned}
$$
이고, 등호는 $\mathsf{D}w = 0$일 때만 성립한다. $\lVert \mathsf{D}w \rVert$는 $\mathbf{H}^1_0(\Omega)$의 노름이므로([[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)) 그때 $w = 0$이다.

**2.** $1 + \langle b, x - z \rangle$는 $\mathbb{R}^2$의 조화함수이고([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (i)) $z$에서의 값이 $1$이므로, 작은 원 위의 적분이 정하는 범함수의 (3)에 의해 $m_\varepsilon(v) = 2\pi$이다. 1을 쓰면 된다. 구멍 위에서 값이 기울어져 있어도 가운데 값이 $1$이면 에너지를 이보다 줄일 수 없다.

**3.** $e_\varepsilon$은 $B(z, \varepsilon)$에서 상수 $1$로 주어지므로 2에서 $b = 0$인 경우처럼 $m_\varepsilon(e_\varepsilon) = 2\pi$이다. [[capacity-of-a-small-disc|작은 원판의 용량]]의 (4)에 의해 $\lVert \mathsf{D}e_\varepsilon \rVert^2 = \frac{2\pi}{\ln(R/\varepsilon)}$이고, 로그 윤곽 함수와 로뱅 상수의 (6)에 의해 $\kappa_z = \ln R$이므로 $L_\varepsilon = \ln\frac{R}{\varepsilon}$이다. 그러므로 $e_\varepsilon$은 1의 가장 작은 값을 갖고, 그런 원소는 하나뿐이므로 $e_\varepsilon = \frac{1}{L_\varepsilon}J_\Omega g_\varepsilon$이다. 이 경우에는 원판 전체에서 값을 $1$로 정하는 것과 원 위의 적분만 정하는 것이 같은 에너지를 요구한다.
:::

:::exercise[용량의 역수를 더하는 부등식]
$\Omega$는 $\mathbb{R}^2$의 유계 열린집합이고 $C(z, \rho) \subseteq \Omega$, $0 < \varepsilon < \rho$이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \frac{1}{\operatorname{cap}_\Omega(z, \varepsilon)} &\ge \frac{1}{\operatorname{cap}_\Omega(z, \rho)} \\
   &\quad + \frac{1}{2\pi}\ln\frac{\rho}{\varepsilon}
   \end{aligned}
   $$
2. $C(z, \rho) \subseteq \Omega$인 모든 $\rho > 0$에서 $\ln\frac{1}{\rho} + \kappa_z > 0$이고
   $$
   \operatorname{cap}_\Omega(z, \rho) \ge \frac{2\pi}{\ln(1/\rho) + \kappa_z}
   $$
   임을 보여라. $\rho$가 작다는 가정은 없다.
3. 1과 2에서 등호가 성립하는 $\Omega$를 하나 들어라.

힌트: 1에서는 작은 원판의 용량을 주는 원소와 큰 원판의 용량을 주는 원소를 섞어라. 2에서는 [[capacity-of-a-small-disc|작은 원판의 용량]]의 (2)를 쓰고 $\varepsilon \to 0^+$으로 보내라.
:::

:::solution
**1.** $B = B(z, \rho)$라 하고, $c_1 = \operatorname{cap}_B(z, \varepsilon)$, $c_2 = \operatorname{cap}_\Omega(z, \rho)$라 하자. 작은 원판의 용량의 (4)에 의해 $c_1 = 2\pi/\ln(\rho/\varepsilon) > 0$이다. $\Omega \subseteq B(z, R_2)$인 $R_2$를 잡으면 $R_2 > \rho$이고, 그 (3)과 (4)에 의해 $c_2 \ge 2\pi/\ln(R_2/\rho) > 0$이다.

$B$ 안에서 $c_1$을 주는 원소를 $e_1 \in \mathbf{H}^1_0(B)$, $\Omega$ 안에서 $c_2$를 주는 원소를 $e_2 \in \mathbf{H}^1_0(\Omega)$라 하자. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $\tilde{e}_1 = \operatorname{ext}_\Omega e_1$은 $\mathbf{H}^1_0(\Omega)$의 원소이고 $\mathsf{D}_j\tilde{e}_1 = \operatorname{ext}_\Omega(\mathsf{D}_je_1)$이다. 실수 $\alpha$에 대하여
$$
v = \alpha\tilde{e}_1 + (1 - \alpha)e_2
$$
로 두자. $B(z, \varepsilon)$에서 $\tilde{e}_1$과 $e_2$는 모두 상수 $1$로 주어지므로 $v$도 그러하다. $\operatorname{res}_Be_2$는 상수가 주는 원소이므로 $\operatorname{res}_B(\mathsf{D}_je_2) = 0$이고, [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
&\langle \mathsf{D}_j\tilde{e}_1, \mathsf{D}_je_2 \rangle \\
&\quad = \langle \mathsf{D}_je_1, \operatorname{res}_B(\mathsf{D}_je_2) \rangle = 0
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\operatorname{cap}_\Omega(z, \varepsilon) &\le \lVert \mathsf{D}v \rVert^2 \\
&= \alpha^2c_1 + (1 - \alpha)^2c_2
\end{aligned}
$$
이다. $\alpha = \frac{c_2}{c_1 + c_2}$로 두면 오른쪽은 $\frac{c_1c_2}{c_1 + c_2}$이다. 왼쪽도 $c_2$와 같은 까닭으로 양수이므로 역수를 취하면
$$
\frac{1}{\operatorname{cap}_\Omega(z, \varepsilon)} \ge \frac{1}{c_1} + \frac{1}{c_2}
$$
이고, $\frac{1}{c_1} = \frac{1}{2\pi}\ln\frac{\rho}{\varepsilon}$이다.

**2.** 작은 $\varepsilon$에서는 작은 원판의 용량의 (2)에 의해 $\operatorname{cap}_\Omega(z, \varepsilon) \ge 2\pi/(\ln\frac{1}{\varepsilon} + \kappa_z)$이고 분모는 양수이다. 1에 $2\pi$를 곱해 함께 쓰면
$$
\begin{aligned}
\ln\frac{1}{\varepsilon} + \kappa_z &\ge \frac{2\pi}{\operatorname{cap}_\Omega(z, \varepsilon)} \\
&\ge \frac{2\pi}{\operatorname{cap}_\Omega(z, \rho)} + \ln\frac{\rho}{\varepsilon}
\end{aligned}
$$
이다. 양쪽에서 $\ln\frac{1}{\varepsilon}$을 빼면
$$
\ln\frac{1}{\rho} + \kappa_z \ge \frac{2\pi}{\operatorname{cap}_\Omega(z, \rho)} > 0
$$
이고, 역수를 취하면 된다. ($\varepsilon$이 지워졌으므로 극한을 취할 필요도 없다.)

**3.** $\Omega = B(z, R)$이면 작은 원판의 용량의 (4)에 의해 1의 두 쪽은 $\frac{1}{2\pi}\ln\frac{R}{\varepsilon}$으로 같다. $\kappa_z = \ln R$이므로([[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 (6)) 2의 두 쪽도 $2\pi/\ln(R/\rho)$로 같다.
:::

:::exercise[두 반지름의 값으로 계수를 빨리 읽기]
[[topological-expansion-for-a-dirichlet-hole|디리클레 구멍의 위상미분]]의 가정에서 $a_0 = u(z)q(z) \ne 0$이라 하고 $\Delta(\varepsilon) = J(u_\varepsilon) - J(u)$로 쓴다. $a_0$을 모르고 작은 $\varepsilon$에서 $\Delta(\varepsilon)$만 잴 수 있다고 하자.

1. $\ln\frac{1}{\varepsilon}$을 써서 $a_1(\varepsilon) = -\frac{1}{2\pi}\Delta(\varepsilon)\ln\frac{1}{\varepsilon}$로 어림하자. $\varepsilon \to 0^+$일 때 $(a_1(\varepsilon) - a_0)\ln\frac{1}{\varepsilon}$은 $-\kappa_za_0$으로 수렴함을 보여라.
2. $0$의 오른쪽 가까이의 $\varepsilon$에서
   $$
   a_2(\varepsilon) = \frac{-\ln 2}{2\pi\Bigl(\dfrac{1}{\Delta(\varepsilon/2)} - \dfrac{1}{\Delta(\varepsilon)}\Bigr)}
   $$
   가 정해지고, $\varepsilon$에 따르지 않는 실수 $C$가 있어 $|a_2(\varepsilon) - a_0| \le C\bigl(\varepsilon\ln\frac{1}{\varepsilon}\bigr)^2$임을 보여라.
3. 반지름을 줄여 갈 때 두 어림 가운데 어느 쪽의 오차가 빨리 작아지는가?
:::

:::solution
$\ell = \ln\frac{1}{\varepsilon}$, $L = \ell + \kappa_z$로 쓴다.

**1.** $s(\varepsilon) = 1/\ell$이므로
$$
\begin{aligned}
&(a_1(\varepsilon) - a_0)\,\ell \\
&\quad = -\frac{1}{2\pi s(\varepsilon)^2}\bigl(\Delta(\varepsilon) + 2\pi a_0s(\varepsilon)\bigr)
\end{aligned}
$$
이고, 디리클레 구멍의 위상미분의 (2)의 극한에 의해 이것은 $-\kappa_za_0$으로 수렴한다.

**2.** 디리클레 구멍의 위상미분의 (1)에 의해 $\varepsilon$에 따르지 않는 $A \ge 0$이 있어, 작은 $\varepsilon$에서
$$
\begin{gathered}
\Delta(\varepsilon) = -\frac{2\pi a_0}{L} + \tau(\varepsilon), \\
|\tau(\varepsilon)| \le A\varepsilon^2
\end{gathered}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\varepsilon\ell$이 $0$으로 수렴하므로 $\varepsilon^2L$도 그러하다. 따라서 $0$의 오른쪽 가까이에서 $|\Delta(\varepsilon)| \ge \frac{\pi|a_0|}{L}$이고 $0 < L \le 2\ell$이다. 그러한 $\varepsilon$에서
$$
\begin{aligned}
\frac{1}{\Delta(\varepsilon)} + \frac{L}{2\pi a_0} &= \frac{L\,\tau(\varepsilon)}{2\pi a_0\Delta(\varepsilon)}, \\
\Bigl|\frac{1}{\Delta(\varepsilon)} + \frac{L}{2\pi a_0}\Bigr| &\le \frac{A\varepsilon^2L^2}{2\pi^2a_0^2} \\
&\le \frac{2A}{\pi^2a_0^2}(\varepsilon\ell)^2
\end{aligned}
$$
이다. $\varepsilon/2$에서도 같은 어림이 성립하고, 그때 $L$은 $L + \ln 2$로 바뀐다. $\varepsilon \le \frac{1}{2}$이면 $\frac{\varepsilon}{2}\ln\frac{2}{\varepsilon} \le \varepsilon\ell$이므로
$$
d(\varepsilon) = \frac{1}{\Delta(\varepsilon/2)} - \frac{1}{\Delta(\varepsilon)}
$$
은
$$
\begin{gathered}
d(\varepsilon) = -\frac{\ln 2}{2\pi a_0} + \sigma(\varepsilon), \\
|\sigma(\varepsilon)| \le \frac{4A}{\pi^2a_0^2}(\varepsilon\ell)^2
\end{gathered}
$$
를 만족한다. $\sigma(\varepsilon)$은 $0$으로 수렴하므로 $0$의 오른쪽 가까이에서 $|d(\varepsilon)| \ge \frac{\ln 2}{4\pi|a_0|}$이고, 특히 $d(\varepsilon) \ne 0$이어서 $a_2(\varepsilon)$이 정해진다. 또
$$
\begin{aligned}
a_2(\varepsilon) - a_0 &= -\frac{\ln 2 + 2\pi a_0d(\varepsilon)}{2\pi d(\varepsilon)} \\
&= -\frac{a_0\,\sigma(\varepsilon)}{d(\varepsilon)}
\end{aligned}
$$
이므로 그 크기는 $\frac{4\pi a_0^2}{\ln 2}|\sigma(\varepsilon)|$ 이하이고, $C = \frac{16A}{\pi\ln 2}$으로 둘 수 있다.

**3.** $\kappa_z \ne 0$이면 1에 의해 $a_1$의 오차는 $1/\ln\frac{1}{\varepsilon}$의 크기로만 줄고, $a_2$의 오차는 $(\varepsilon\ln\frac{1}{\varepsilon})^2$의 상수배 이하이다. 지수·로그·거듭제곱의 무한대에서의 극한의 (5)에 의해 $(\varepsilon\ln\frac{1}{\varepsilon})^2\ln\frac{1}{\varepsilon}$도 $0$으로 수렴하므로 $a_2$의 오차가 더 빨리 작아진다. 두 반지름의 값을 빼면 모르는 상수 $\kappa_z$가 지워지기 때문이다. $\kappa_z = 0$이면 1은 $a_1$의 오차가 $1/\ln\frac{1}{\varepsilon}$보다 빨리 작아진다는 것만 말하므로, 이 계산으로 둘을 견줄 수 없다.
:::
