---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[재료를 바꿀 자리의 부호]
$\Omega = B((0, 0), 1)$이고 $f$와 $h$는 $x$에서의 값이 각각 $1$, $8x_1$인 함수가 주는 원소이다. $r = \lVert z \rVert$로 쓴다. 작은 원판의 전도율만 $1$에서 $k$로 바꾸는 방식 (다)와 $s(\varepsilon) = \pi\varepsilon^2$을 쓴다.

1. 위상미분 $\mathrm{D}^{\mathrm{top}}_{s}J(z)$를 $k$와 $z$의 식으로 구하라.
2. $k = 3$인 재료를 놓아 $J$의 값을 늘릴 수 있는 자리를 모두 구하라. $k = \frac{1}{3}$이면 어떻게 되는가? 위상미분이 $0$이 아닌 자리만 살펴라.
3. $k \to 0^+$일 때 1의 극한을, 같은 자리에 구멍을 내고 노이만 조건을 준 방식 (가)의 위상미분과 견주고 차이가 어디서 오는지 말하라.
:::

:::solution
**1.** $U(x) = \frac{1}{4}(1 - \lVert x \rVert^2)$, $Q(x) = x_1(1 - \lVert x \rVert^2)$은 $-\operatorname{lap} U = 1$, $-\operatorname{lap} Q = 8x_1$이고 단위원에서 $0$이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$, $q = J_\Omega Q$이다. $\operatorname{grad} U(z) = -\frac{1}{2}z$, $\operatorname{grad} Q(z) = (1 - r^2)(1, 0) - 2z_1z$이므로
$$
\begin{aligned}
&\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
&\quad = -\frac{z_1(1 - r^2)}{2} + z_1r^2 \\
&\quad = \frac{z_1}{2}(3r^2 - 1)
\end{aligned}
$$
이고, [[topological-expansion-for-an-inclusion|전도율이 다른 원판의 점근 전개]]의 (2)에 의해 위상미분은
$$
\frac{1 - k}{1 + k}\,z_1(3r^2 - 1)
$$
이다.

**2.** $k = 3$이면 앞의 수는 $-\frac{1}{2}$이므로 위상미분이 양수인 것은 $z_1(3r^2 - 1) < 0$일 때이다. 곧 $z_1 > 0$이고 $r < \frac{1}{\sqrt3}$인 자리와 $z_1 < 0$이고 $r > \frac{1}{\sqrt3}$인 자리이다. $k = \frac{1}{3}$이면 앞의 수가 $\frac{1}{2}$로 부호만 바뀌므로 값을 늘리는 자리와 줄이는 자리가 서로 바뀐다.

**3.** $k \to 0^+$일 때 $z_1(3r^2 - 1)$로 수렴한다. 방식 (가)의 위상미분은 [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 (3)에 의해
$$
\begin{aligned}
&z_1(3r^2 - 1) - Q(z) - 8z_1U(z) \\
&\quad = z_1(3r^2 - 1) - 3z_1(1 - r^2)
\end{aligned}
$$
이다. 차이인 $-f_0(z)Q(z) - h_0(z)U(z)$는 구멍을 내면 그 자리의 하중과 비용도 함께 없어지는 데서 온다. 방식 (다)에서는 전도율이 아무리 작아도 원판 위의 하중과 비용이 그대로 남는다.
:::

:::exercise[원하는 분극 인수를 주는 재료]
$\mu(k) = \frac{2(1 - k)}{1 + k}$는 [[polarization-factor|분극 인수]]이다.

1. $|t| < 2$이면 $\mu(k) = t$인 $k > 0$이 정확히 하나 있음을 보이고 그것을 구하라. $|t| \ge 2$이면 그런 $k$가 없음을 보여라.
2. $t = 1$과 $t = -1$일 때의 $k$를 구하라. $\mu(k)$를 일차 어림 $1 - k$로 바꾸어 풀면 어떤 값이 나오는가?
3. $k_1, k_2 > 0$일 때 $\mu(k_1) + \mu(k_2) = 0$인 것은 정확히 $k_1k_2 = 1$일 때임을 보여라.
:::

:::solution
**1.** 분극 인수의 (1)에 의해 모든 $k > 0$에서 $|\mu(k)| < 2$이므로 $|t| \ge 2$이면 그런 $k$가 없다. $|t| < 2$라 하자. $\mu(k) = t$는 $2(1 - k) = t(1 + k)$, 곧 $(2 + t)k = 2 - t$와 같고, $2 + t > 0$이므로 이것은 $k = \frac{2 - t}{2 + t}$와 같다. $2 - t > 0$이므로 이 수는 양수이다.

**2.** $t = 1$이면 $k = \frac{1}{3}$이고 $t = -1$이면 $k = 3$이다. 일차 어림으로 풀면 $1 - k = 1$에서 $k = 0$, $1 - k = -1$에서 $k = 2$가 나온다. 앞의 것은 허용되는 전도율이 아니고, 뒤의 것은 $\mu(2) = -\frac{2}{3}$이어서 원하는 $-1$에 미치지 못한다. 일차 어림은 $k$가 $1$에 가까울 때의 식이다.

**3.** 분극 인수의 (1)에 의해 $-\mu(k_2) = \mu(\frac{1}{k_2})$이므로 조건은 $\mu(k_1) = \mu(\frac{1}{k_2})$와 같다. 같은 번호에 의해 $\mu$는 순감소하므로 이것은 $k_1 = \frac{1}{k_2}$과 같다.
:::

:::exercise[두 극한의 순서]
$\Omega = B((0, 0), 1)$이고 $r = \lVert x \rVert$로 쓴다. $f = h$는 $x$에서의 값이 $x_1\max\{0, r^2 - \frac{1}{4}\}$인 함수가 주는 원소이고, 중심이 원점이고 반지름이 $\frac{1}{2}$인 원판에는 하중이 없다. $c = \frac{9}{512}$이고 $0 < \varepsilon < \frac{1}{2}$이며, 전도율이 $k$인 원판 $C((0, 0), \varepsilon)$을 놓는다. 다음은 써도 된다. $\mathbb{R}^2$에서 두 번 연속미분가능하고 $r \le \frac{1}{2}$에서 값이 $cx_1$인 함수 $U$가 $u$를 주며, $U$는 단위원에서 $0$이다.

1. $u_\varepsilon$을 구하라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &J(u_\varepsilon) - J(u) \\
   &\quad = \frac{2\pi c^2(1 - k)\,\varepsilon^2}{(1 + k) + (1 - k)\varepsilon^2}
   \end{aligned}
   $$
3. 2를 $\pi\varepsilon^2$으로 나눈 것에서 $\varepsilon \to 0^+$과 $k \to 0^+$의 순서를 바꾸면 극한이 달라지는가? $\varepsilon$을 고정하고 $k$를 끝없이 키우면 무엇이 되는가?
:::

:::solution
$N = (1 + k) + (1 - k)\varepsilon^2$으로 쓴다. $0 < \varepsilon < 1$이므로 $N = (1 + \varepsilon^2) + k(1 - \varepsilon^2) > 0$이다.

**1.** $t = \frac{c(1 - k)\varepsilon^2}{N}$으로 두고
$$
\begin{aligned}
w_{\mathrm{i}}(x) &= \frac{2c}{N}x_1, \\
w_{\mathrm{e}}(x) &= U(x) + t(r^{-2} - 1)x_1
\end{aligned}
$$
이라 하자. $r = \varepsilon$에서 $w_{\mathrm{e}}(x) = (c + t(\varepsilon^{-2} - 1))x_1$이고
$$
\begin{aligned}
&c + t(\varepsilon^{-2} - 1) \\
&\ = \frac{c}{N}\bigl(N + (1 - k)(1 - \varepsilon^2)\bigr) = \frac{2c}{N}
\end{aligned}
$$
이므로 두 함수는 그 원에서 같다. $C((0, 0), \varepsilon)$에서 $w_{\mathrm{i}}$, 그 밖에서 $w_{\mathrm{e}}$인 함수는 $\overline{\Omega}$에서 연속이고 단위원에서 $0$이며 원 $r = \varepsilon$ 밖에서 편도함수가 유계이므로, [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)와 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)에 의해 $\mathbf{H}^1_0(\Omega)$의 원소를 준다. $x_1$과 $r^{-2}x_1$은 조화함수이므로 안에서 $-k\operatorname{lap} w_{\mathrm{i}} = 0$이고 밖에서 $-\operatorname{lap} w_{\mathrm{e}} = -\operatorname{lap} U$인데, 둘 다 하중을 주는 함수와 같다. $r = \varepsilon$에서
$$
\begin{aligned}
\langle \operatorname{grad} w_{\mathrm{e}}(x), x \rangle &= (c - t - t\varepsilon^{-2})x_1, \\
k\langle \operatorname{grad} w_{\mathrm{i}}(x), x \rangle &= \frac{2kc}{N}x_1
\end{aligned}
$$
이고
$$
\begin{aligned}
&c - t(1 + \varepsilon^{-2}) \\
&\ = \frac{c}{N}\bigl(N - (1 - k)(1 + \varepsilon^2)\bigr) = \frac{2kc}{N}
\end{aligned}
$$
이므로 둘은 같다. 하중을 주는 함수는 연속이므로 [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]의 (5)에 의해 이 함수가 $u_\varepsilon$을 준다.

**2.** $h = f$이므로 $q = u$이고, $B_\varepsilon = B((0, 0), \varepsilon)$에서 $\mathsf{D}u$는 상수 $(c, 0)$으로, $\mathsf{D}u_\varepsilon$은 상수 $(\frac{2c}{N}, 0)$으로 주어진다. 전도율이 다른 원판의 문제의 (3)에 의해
$$
\begin{aligned}
&J(u_\varepsilon) - J(u) \\
&\quad = (1 - k)\cdot\pi\varepsilon^2\cdot\frac{2c}{N}\cdot c
\end{aligned}
$$
이고 이것이 구하는 식이다.

**3.** $\pi\varepsilon^2$으로 나눈 것은 $\frac{2c^2(1 - k)}{N}$이다. $\varepsilon \to 0^+$을 먼저 취하면 $c^2\mu(k)$이고 이어서 $k \to 0^+$을 취하면 $2c^2$이다. $k \to 0^+$을 먼저 취하면 $\frac{2c^2}{1 + \varepsilon^2}$이고 이어서 $\varepsilon \to 0^+$을 취하면 역시 $2c^2$이다. 이 하중에서는 순서를 바꾸어도 같다. 이 수는 [[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]의 (1)이 주는 $2\lVert \operatorname{grad} U(0) \rVert^2$과도 같다.

$\varepsilon$을 고정하고 $k$를 끝없이 키우면 $\frac{1 - k}{N}$은 $-\frac{1}{1 - \varepsilon^2}$로 수렴한다. [[rigid-inclusion|그래디언트가 0 인 원판]]의 (2)에 의해 그 극한은 굳은 원판의 값이므로, $\varepsilon \le \frac{\rho_0}{4}$인 $\rho_0 < 1$이 있는 $\varepsilon < \frac{1}{4}$에서
$$
J(u_{\varepsilon,\infty}) - J(u) = -\frac{2\pi c^2\varepsilon^2}{1 - \varepsilon^2}
$$
이다.
:::

:::exercise[밖에서 보이지 않는 겹 원판]
$\Omega$는 $\mathbb{R}^2$의 유계 열린집합이고 $C(z, \rho) \subseteq \Omega$, $0 < \varepsilon < \rho$이다. $f \in \mathbf{L}^2(\Omega)$이고 $u$는 $-\operatorname{lap} u = f$의 약한 해이며, $B(z, \rho)$에서 $u$는 $x$에서의 값이 $\alpha + \langle b, x - z \rangle$인 함수로 주어진다고 하자($\alpha \in \mathbb{R}$, $b \in \mathbb{R}^2$). $\varepsilon_1 = \frac{\varepsilon}{\sqrt2}$로 두고
$$
\gamma(x) = \begin{cases} \frac{2}{5} & (\lVert x - z \rVert \le \varepsilon_1) \\ 2 & (\varepsilon_1 < \lVert x - z \rVert \le \varepsilon) \\ 1 & (\lVert x - z \rVert > \varepsilon) \end{cases}
$$
라 하자. $-\operatorname{div}(\gamma\operatorname{grad} \hat{u}) = f$의 약한 해를 $\hat{u}$라 한다. $x \ne z$에서 $K(x) = \frac{\varepsilon^2\langle b, x - z \rangle}{\lVert x - z \rVert^2}$로 쓴다.

1. $\hat{u} = u + J_\Omega d$임을 보여라. 여기서 $d$는 $\lVert x - z \rVert \le \varepsilon_1$에서 $\frac{1}{4}\langle b, x - z \rangle$, $\varepsilon_1 \le \lVert x - z \rVert \le \varepsilon$에서 $\frac{1}{4}(K(x) - \langle b, x - z \rangle)$, 그 밖에서 $0$인 함수이다.
2. $h \in \mathbf{L}^2(\Omega)$이고 $\operatorname{res}_{B(z,\varepsilon)}h$가 상수함수가 주는 원소이면 $\langle h, \hat{u} \rangle = \langle h, u \rangle$임을 보여라.
3. $b \ne 0$일 때, 재료 하나로 된 원판($\gamma$가 $C(z, \varepsilon)$에서 $k \ne 1$)으로 $C(z, \varepsilon)$ 밖의 해를 그대로 둘 수 있는가? $h = f$인 컴플라이언스로 답하라.
:::

:::solution
$y$가 $\lVert y \rVert = 1$인 벡터일 때 $x = z + ty$에서 $y$ 방향의 도함수를 중심에서 멀어지는 방향의 도함수라 한다. $\langle b, x - z \rangle$의 것은 $\langle b, y \rangle$, $K$의 것은 $-\varepsilon^2t^{-2}\langle b, y \rangle$이다.

**1.** $\lVert x - z \rVert = \varepsilon$이면 $K(x) = \langle b, x - z \rangle$이고 $\lVert x - z \rVert = \varepsilon_1$이면 $K(x) = 2\langle b, x - z \rangle$이므로 $d$는 연속이다. $d$는 $C(z, \varepsilon)$ 밖에서 $0$이고, 두 원 밖에서 연속미분가능하며 편도함수가 유계이다. 두 원의 합집합은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)와 (iv)에 의해 직선 조건을 만족하므로, [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)에 의해 $J_\Omega d \in \mathbf{H}^1_0(\Omega)$이고 그 약한 도함수는 편도함수가 준다.

$C(z, \varepsilon)$에서 $G = \gamma(b + \operatorname{grad} d) - b$로 두자. $\lVert x - z \rVert < \varepsilon_1$에서
$$
G = \frac{2}{5}\cdot\frac{5}{4}\,b - b = -\frac{1}{2}\,b
$$
이고, $\varepsilon_1 < \lVert x - z \rVert < \varepsilon$에서
$$
\begin{aligned}
G &= 2\Bigl(\frac{3}{4}\,b + \frac{1}{4}\operatorname{grad} K\Bigr) - b \\
&= \frac{1}{2}(b + \operatorname{grad} K)
\end{aligned}
$$
이다. 두 식은 각각 $\mathbb{R}^2$과 $\mathbb{R}^2 - \{z\}$에서 매끄러운 벡터장 $G_1$, $G_2$를 정한다. $K$는 조화함수이므로([[corrector-for-a-neumann-hole|일차함수의 노이만 보정 함수]]의 (1)) $\operatorname{div} G_1 = \operatorname{div} G_2 = 0$이다. 중심에서 멀어지는 방향의 성분을 보면, $\lVert x - z \rVert = \varepsilon$에서 $G_2$의 것은 $\frac{1}{2}(1 - 1)\langle b, y \rangle = 0$이고, $\lVert x - z \rVert = \varepsilon_1$에서 $G_2$의 것은 $\frac{1}{2}(1 - 2)\langle b, y \rangle = -\frac{1}{2}\langle b, y \rangle$로 $G_1$의 것과 같다.

$\varphi \in C_c^1(\Omega)$이고 $v = J_\Omega\varphi$라 하자. $\gamma = 1$인 곳에서 $d = 0$이므로
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}(u + J_\Omega d) \rangle - \langle \mathsf{D}v, \mathsf{D}u \rangle \\
&\quad = \int_{C(z,\varepsilon_1)} \langle \operatorname{grad} \varphi, G_1 \rangle \\
&\qquad + \int_A \langle \operatorname{grad} \varphi, G_2 \rangle
\end{aligned}
$$
이다. 여기서 $A = \{x : \varepsilon_1 \le \lVert x - z \rVert \le \varepsilon\}$이다. $\operatorname{div}(\varphi G_i) = \langle \operatorname{grad} \varphi, G_i \rangle$이므로 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (ii)와 (iii)에 의해, 오른쪽은 반지름이 $\varepsilon_1$인 원에서의 $\varphi G_1$의 유량에 반지름이 $\varepsilon$인 원에서의 $\varphi G_2$의 유량을 더하고 반지름이 $\varepsilon_1$인 원에서의 $\varphi G_2$의 유량을 뺀 것이다. 같은 (2)의 (i)에 의해 유량은 중심에서 멀어지는 방향의 성분만으로 정해지므로, 가운데의 것은 $0$이고 나머지 둘은 서로 지워진다. 따라서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}(u + J_\Omega d) \rangle \\
&\quad = \langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, f \rangle
\end{aligned}
$$
이다. $\gamma$는 $\frac{2}{5}$와 $2$ 사이의 값을 가지므로 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)에 의해 약한 해는 하나뿐이고, $\hat{u} = u + J_\Omega d$이다.

**2.** $\langle h, \hat{u} \rangle - \langle h, u \rangle = \langle h, J_\Omega d \rangle$이고 $d$는 $C(z, \varepsilon)$ 밖에서 $0$이므로, 이것은 어떤 상수에 $d$의 $C(z, \varepsilon)$ 위의 적분을 곱한 것이다. $z$를 중심으로 하는 원마다 $d$는 $\langle b, x - z \rangle$의 상수배이고 그 각에 대한 적분은 $0$이므로, [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 그 적분도 $0$이다.

**3.** 둘 수 없다. $k > 0$, $k \ne 1$인 원판을 놓은 해를 $u_\varepsilon$, 그때의 형식을 $a_\varepsilon$, $w = u_\varepsilon - u$라 하고, $C(z, \varepsilon)$ 밖에서 $u_\varepsilon$과 $u$가 같다고 하자.

먼저 $B(z, \rho)$에는 하중이 없다. $\varphi \in C_c^1(B(z, \rho))$를 $\Omega$까지 $0$으로 늘인 함수를 $\varphi$로 쓰면, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해
$$
\langle J_\Omega\varphi, f \rangle = \int_{B(z,\rho)} \langle \operatorname{grad} \varphi, b \rangle = 0
$$
이다. 이런 $\varphi$가 주는 원소는 $\mathbf{L}^2(B(z, \rho))$에서 조밀하므로([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (i)과 (2)) $\operatorname{res}_{B(z,\rho)}f = 0$이다. 그러므로 $\langle f, w \rangle = 0$이어야 한다.

한편 $\operatorname{res} = \operatorname{res}_{B(z,\varepsilon)}$을 성분마다 쓰고 $h = f$로 두면, [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]의 (3)에 의해
$$
\langle f, w \rangle = (1 - k)\langle \operatorname{res}\mathsf{D}u, \operatorname{res}\mathsf{D}u_\varepsilon \rangle
$$
이다.

- $k < 1$일 때. $u_\varepsilon = u + w$를 넣고 그 (2)에서 $v = w$로 두면
  $$
  \begin{aligned}
  \langle f, w \rangle &= (1 - k)\lVert \operatorname{res}\mathsf{D}u \rVert^2 \\
  &\quad + a_\varepsilon(w, w)
  \end{aligned}
  $$
  이고, 이것은 $(1 - k)\pi\varepsilon^2\lVert b \rVert^2 > 0$ 이상이다.
- $k > 1$일 때. 그 (1)과 두 해의 등식에서 모든 $v$에 대하여 $\langle \mathsf{D}v, \mathsf{D}w \rangle = (1 - k)\langle \operatorname{res}\mathsf{D}v, \operatorname{res}\mathsf{D}u_\varepsilon \rangle$이다. $u = u_\varepsilon - w$를 넣고 $v = w$로 두면
  $$
  \begin{aligned}
  \langle f, w \rangle &= -(k - 1)\lVert \operatorname{res}\mathsf{D}u_\varepsilon \rVert^2 \\
  &\quad - \lVert \mathsf{D}w \rVert^2
  \end{aligned}
  $$
  이다. 이것이 $0$이면 $\mathsf{D}w = 0$이고 $\operatorname{res}\mathsf{D}u_\varepsilon = 0$이어서 $\operatorname{res}\mathsf{D}u = 0$인데, $b \ne 0$이므로 그럴 수 없다.

어느 쪽이든 $\langle f, w \rangle \ne 0$이 되어 어긋난다. 전도율이 $1$보다 작은 속과 $1$보다 큰 껍질을 겹쳐야 두 효과가 지워진다.
:::

:::exercise[굳은 원판과 구멍 사이에 가두기]
$\Omega$, $z$, $\rho_0$, $f$, $a$, $\operatorname{res}_\varepsilon$은 [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]의 것이고 $0 < \varepsilon \le \frac{\rho_0}{4}$이다. 전도율이 $k$일 때의 해를 $u_{\varepsilon,k}$로, [[rigid-inclusion|그래디언트가 0 인 원판]]의 해를 $u_{\varepsilon,\infty}$로 쓴다. $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$이고 $u^{\mathrm{N}}_\varepsilon$은 $f$의 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 해이다.

1. $0 < k \le k'$이면
   $$
   \begin{aligned}
   \langle f, u_{\varepsilon,\infty} \rangle &\le \langle f, u_{\varepsilon,k'} \rangle \\
   &\le \langle f, u_{\varepsilon,k} \rangle
   \end{aligned}
   $$
   임을 보여라.
2. $\operatorname{res}_{B(z,\varepsilon)}f = 0$이면 모든 $k > 0$에서
   $$
   \langle f, u_{\varepsilon,k} \rangle \le \langle \operatorname{res}_{\Omega_\varepsilon}f, u^{\mathrm{N}}_\varepsilon \rangle
   $$
   임을 보여라.
3. 원판 위에 하중이 있으면 2가 성립하지 않을 수 있음을 예를 들어 보여라.
:::

:::solution
**1.** 전도율이 $k$일 때의 형식을 $a_k$로 쓰고 $b(v, w) = \langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}w \rangle$라 하자. 전도율이 다른 원판의 문제의 (1)에 의해 $a_{k'} = a_k + (k' - k)b$이다. $a_k$는 유계이고 대칭이며, 같은 (1)과 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $a_k(v, v) \ge c\lVert v \rVert_{\mathbf{H}^1}^2$인 $c > 0$이 있다. $b$는 유계이고 대칭이며 $b(v, v) \ge 0$이다. 그러므로 [[penalization-to-a-closed-subspace|벌칙항과 닫힌 부분공간]]을 $H = \mathbf{H}^1_0(\Omega)$, 형식 $a_k$와 $b$, 범함수 $\ell(v) = \langle f, v \rangle$에 쓸 수 있다. 벌칙의 크기가 $0$일 때의 해는 $u_{\varepsilon,k}$, $k' - k$일 때의 해는 $u_{\varepsilon,k'}$이다. $b(v, v) = 0$인 $v$ 전체는 그래디언트가 0 인 원판의 $\mathbf{U}_\varepsilon$이고, $v \in \mathbf{U}_\varepsilon$이면 $a_k(v, w) = a(v, w)$이므로 $\mathbf{U}_\varepsilon$으로 좁힌 문제의 해는 $u_{\varepsilon,\infty}$이다. 벌칙항과 닫힌 부분공간의 (3)의 마지막 부등식이 구하는 것이다.

**2.** $v = u_{\varepsilon,k}$, $v' = \operatorname{res}_{\Omega_\varepsilon}v$라 하자. [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 (2)에 의해 $v' \in \mathbf{V}_\varepsilon$이다. $a_k(v, v) = \langle f, v \rangle$이고, [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)으로 나누면 $a_k(v, v) = \lVert \mathsf{D}v' \rVert^2 + k\lVert \operatorname{res}_\varepsilon\mathsf{D}v \rVert^2 \ge \lVert \mathsf{D}v' \rVert^2$이다. 원판 위에 하중이 없으므로 $\langle f, v \rangle = \langle \operatorname{res}_{\Omega_\varepsilon}f, v' \rangle$이다. 따라서 노이만 구멍의 푸아송 문제의 (1)에 의해
$$
\begin{aligned}
-\tfrac{1}{2}\langle f, v \rangle &= \tfrac{1}{2}a_k(v, v) - \langle f, v \rangle \\
&\ge \tfrac{1}{2}\lVert \mathsf{D}v' \rVert^2 \\
&\quad - \langle \operatorname{res}_{\Omega_\varepsilon}f, v' \rangle \\
&\ge -\tfrac{1}{2}\langle \operatorname{res}_{\Omega_\varepsilon}f, u^{\mathrm{N}}_\varepsilon \rangle
\end{aligned}
$$
이다.

**3.** $\Omega = B((0, 0), 1)$, $z = (0, 0)$, $f = J_\Omega1$이라 하자. $u$를 주는 함수는 $U(x) = \frac{1}{4}(1 - \lVert x \rVert^2)$이고 $\operatorname{grad} U(0) = 0$, $U(0) = \frac{1}{4}$이다. [[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]의 (1)에 의해 방식 (가)와 $\pi\varepsilon^2$에 대한 위상미분은 $-\frac{1}{2}$이므로, 충분히 작은 $\varepsilon$에서 2의 오른쪽은 $\langle f, u \rangle$보다 작다. 한편 $k \le 1$이면 전도율이 다른 원판의 문제의 (4)에 의해 2의 왼쪽은 $\langle f, u \rangle$ 이상이다.
:::

:::exercise[작은 원판에 더한 영차항]
$\Omega$는 $\mathbb{R}^2$의 유계 열린집합이고, $z$, $\rho_0$, $R$는 [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 것이다. $f, h \in \mathbf{L}^2(\Omega)$는 [[estimate-for-an-inclusion|전도율이 다른 원판에서 보정한 해의 어림]]의 뜻으로 $z$ 가까이에서 매끄럽고, $u$와 $q$는 $-\operatorname{lap} u = f$, $-\operatorname{lap} q = h$의 약한 해이다. $z$ 가까이에서 이들을 주는 함수의 $z$에서의 값을 $u(z)$, $q(z)$로 쓴다. $\sigma > 0$이고 $0 < \varepsilon \le \frac{\rho_0}{2}$일 때, $\chi_\varepsilon$을 $C(z, \varepsilon)$에서 $1$, 그 밖에서 $0$인 함수라 하고
$$
-\operatorname{lap} w + \sigma\chi_\varepsilon w = f
$$
의 약한 해를 $w_{\varepsilon,\sigma}$라 하자. $J(v) = \langle h, v \rangle$이다. 다음은 써도 된다. $B_\varepsilon = B(z, \varepsilon)$일 때 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\lVert \operatorname{res}_{B_\varepsilon}v \rVert \le \varepsilon\Bigl(\ln\frac{R}{\varepsilon}\Bigr)^{1/2}\lVert \mathsf{D}v \rVert
$$
이다(노이만 조건을 준 구멍 단원의 연습문제에서 보였다).

1. 다음을 보여라.
   $$
   \begin{aligned}
   &J(w_{\varepsilon,\sigma}) - J(u) \\
   &\quad = -\sigma\langle \operatorname{res}_{B_\varepsilon}q, \operatorname{res}_{B_\varepsilon}w_{\varepsilon,\sigma} \rangle
   \end{aligned}
   $$
2. $\sigma$를 고정할 때 $J(w_{\varepsilon,\sigma})$의 $J(u)$에서의 $\pi\varepsilon^2$에 대한 첫 계수는 $-\sigma u(z)q(z)$임을 보여라.
3. $\varepsilon$을 고정하고 $\sigma$를 끝없이 키우면 $J(w_{\varepsilon,\sigma})$는 어디로 수렴하는가? $u(z)q(z) \ne 0$일 때 $\pi\varepsilon^2$으로 나눈 변화에서 두 극한의 순서를 바꿀 수 있는가?
:::

:::solution
$w = w_{\varepsilon,\sigma}$, $\operatorname{res} = \operatorname{res}_{B_\varepsilon}$, $\Lambda = \ln\frac{R}{\varepsilon}$로 쓴다. $0 \le \sigma\chi_\varepsilon \le \sigma$이므로 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)에 의해 $w$가 하나 있고, 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}w \rangle + \sigma\langle \operatorname{res}v, \operatorname{res}w \rangle \\
&\quad = \langle v, f \rangle
\end{aligned}
$$
이다.

**1.** $u$의 등식을 빼면 모든 $v$에서 $\langle \mathsf{D}v, \mathsf{D}(w - u) \rangle = -\sigma\langle \operatorname{res}v, \operatorname{res}w \rangle$이다. $v = q$로 두면 왼쪽은 $q$의 등식에 의해 $\langle w - u, h \rangle = J(w) - J(u)$이다.

**2.** $e = w - u$라 하자. 앞의 등식에서 $v = e$로 두고 $w = u + e$를 넣으면
$$
\begin{aligned}
&\lVert \mathsf{D}e \rVert^2 + \sigma\lVert \operatorname{res}e \rVert^2 \\
&\quad = -\sigma\langle \operatorname{res}e, \operatorname{res}u \rangle \\
&\quad \le \sigma\lVert \operatorname{res}e \rVert\,\lVert \operatorname{res}u \rVert
\end{aligned}
$$
이다. $C(z, \frac{\rho_0}{2})$에서 $u$와 $q$를 주는 함수의 크기가 $M$ 이하라 하면 $\lVert \operatorname{res}u \rVert$와 $\lVert \operatorname{res}q \rVert$는 $\sqrt{\pi}\,M\varepsilon$ 이하이다. 주어진 부등식에서 $\lVert \operatorname{res}e \rVert \le \varepsilon\sqrt{\Lambda}\,\lVert \mathsf{D}e \rVert$이므로 차례로
$$
\begin{aligned}
\lVert \mathsf{D}e \rVert &\le \sqrt{\pi}\,\sigma M\varepsilon^2\sqrt{\Lambda}, \\
\lVert \operatorname{res}e \rVert &\le \sqrt{\pi}\,\sigma M\varepsilon^3\Lambda
\end{aligned}
$$
이다. 1에 의해
$$
\begin{aligned}
&J(w) - J(u) \\
&\quad = -\sigma\langle \operatorname{res}q, \operatorname{res}u \rangle \\
&\qquad - \sigma\langle \operatorname{res}q, \operatorname{res}e \rangle
\end{aligned}
$$
이다. 둘째 항의 크기는 $\pi\sigma^2M^2\varepsilon^4\Lambda$ 이하이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\pi\varepsilon^2$으로 나누면 $0$으로 수렴한다. $\langle \operatorname{res}q, \operatorname{res}u \rangle$는 $z$에서의 값이 $u(z)q(z)$인 연속함수를 $C(z, \varepsilon)$에서 적분한 값이므로 $\pi\varepsilon^2$으로 나누면 $u(z)q(z)$로 수렴한다. 따라서 첫 계수는 $-\sigma u(z)q(z)$이다.

**3.** $b(v, w) = \langle \operatorname{res}v, \operatorname{res}w \rangle$로 두면 $\sigma$는 [[penalization-to-a-closed-subspace|벌칙항과 닫힌 부분공간]]의 벌칙의 크기이고, $b(v, v) = 0$인 $v$ 전체는 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 $W_\varepsilon$이다. [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (3)에 의해 $W_\varepsilon$으로 좁힌 문제의 해는 구멍이 있는 상태 $u_\varepsilon = P_\varepsilon u$이다. 따라서 벌칙항과 닫힌 부분공간의 (4)의 (iii)에 의해 $J(w_{\varepsilon,\sigma})$는 디리클레 구멍의 값 $J(u_\varepsilon)$으로 수렴한다.

순서를 바꿀 수 없다. $\varepsilon \to 0^+$을 먼저 취하면 2에 의해 $-\sigma u(z)q(z)$이고, 이것은 $\sigma$가 커지면 수렴하지 않는다. $\sigma$를 먼저 키우면 $(J(u_\varepsilon) - J(u))/(\pi\varepsilon^2)$이 되고, [[topological-expansion-for-a-dirichlet-hole|디리클레 구멍의 위상미분]]의 (4)에 의해 $\varepsilon \to 0^+$일 때 이것도 수렴하지 않는다. 디리클레 구멍의 변화는 넓이가 아니라 $1/\ln(1/\varepsilon)$의 크기이고, 이 크기는 $\sigma$를 고정한 어느 문제에서도 보이지 않는다.
:::

:::exercise[범함수 하나로 거는 벌칙과 원의 평균]
$H$, $a$, $\ell$은 [[penalization-to-a-closed-subspace|벌칙항과 닫힌 부분공간]]의 것이다. $\beta \in \mathscr{L}(H, \mathbb{R})$는 $0$이 아니고, $b(v, w) = \beta(v)\beta(w)$라 하자. $p \in H$는 모든 $v \in H$에서 $a(p, v) = \beta(v)$인 벡터이다.

1. $\beta(p) > 0$이고
   $$
   \begin{aligned}
   u_\kappa &= u_0 - \frac{\kappa\,\beta(u_0)}{1 + \kappa\,\beta(p)}\,p, \\
   u_W &= u_0 - \frac{\beta(u_0)}{\beta(p)}\,p
   \end{aligned}
   $$
   임을 보이고, $\lVert u_\kappa - u_W \rVert_a$를 구하라.
2. $H = \mathbf{H}^1_0(\Omega)$와 $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$, 하중 $f$, $h$와 $u$, $q$, $J$, $L_\varepsilon$은 [[topological-expansion-for-a-dirichlet-hole|디리클레 구멍의 위상미분]]의 것이고 $\ell(v) = \langle f, v \rangle$, $0 < \varepsilon \le \frac{\rho_0}{8}$이라 하자. $\beta$가 [[circle-mean-functional|작은 원 위의 적분이 정하는 범함수]] $m_\varepsilon$일 때의 $u_W$를 $\bar{u}_\varepsilon$으로 쓰면
   $$
   J(\bar{u}_\varepsilon) - J(u) = -\frac{m_\varepsilon(u)\,m_\varepsilon(q)}{2\pi L_\varepsilon}
   $$
   임을 보여라.
3. $\varepsilon$에 따르지 않는 실수 $C$가 있어 $|J(\bar{u}_\varepsilon) - J(u_\varepsilon)| \le C\varepsilon^2$임을 보여라. $u_\varepsilon$은 구멍에서 디리클레 조건을 준 상태이다.
:::

:::solution
**1.** $\beta \ne 0$이므로 $p \ne 0_H$이고 $\beta(p) = a(p, p) > 0$이다. 첫째 식의 오른쪽을 $w$라 하면
$$
\begin{aligned}
\beta(w) &= \beta(u_0)\Bigl(1 - \frac{\kappa\,\beta(p)}{1 + \kappa\,\beta(p)}\Bigr) \\
&= \frac{\beta(u_0)}{1 + \kappa\,\beta(p)}
\end{aligned}
$$
이다. $a(u_0, v) = \ell(v)$이므로 모든 $v \in H$에서
$$
\begin{aligned}
&a(w, v) + \kappa\,\beta(w)\beta(v) \\
&\ = \ell(v) - \frac{\kappa\,\beta(u_0)}{1 + \kappa\,\beta(p)}\beta(v) \\
&\quad + \frac{\kappa\,\beta(u_0)}{1 + \kappa\,\beta(p)}\beta(v) = \ell(v)
\end{aligned}
$$
이고, 벌칙항과 닫힌 부분공간의 (2)의 유일성에 의해 $w = u_\kappa$이다. $W$는 $\beta(v) = 0$인 $v$ 전체이다. 둘째 식의 오른쪽 $w'$은 $\beta(w') = 0$이고, $v \in W$이면 $a(p, v) = 0$이므로 $a(w', v) = \ell(v)$이다. 따라서 $w' = u_W$이다.

두 식을 빼면 $u_\kappa - u_W = \frac{\beta(u_0)}{\beta(p)(1 + \kappa\,\beta(p))}\,p$이고 $\lVert p \rVert_a = \sqrt{\beta(p)}$이므로
$$
\lVert u_\kappa - u_W \rVert_a = \frac{|\beta(u_0)|}{\sqrt{\beta(p)}\,(1 + \kappa\,\beta(p))}
$$
이다. $\beta(u_0) \ne 0$이면 벌칙의 크기에 반비례하는 빠르기로 작아진다.

**2.** $g_\varepsilon$을 [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 로그 윤곽 함수라 하자. 그 (1)에 의해 $p = J_\Omega g_\varepsilon$이고, (2)에 의해 $\beta(p) = 2\pi L_\varepsilon$이다. $u_0 = u$이므로 1에 의해
$$
\bar{u}_\varepsilon = u - \frac{m_\varepsilon(u)}{2\pi L_\varepsilon}\,p
$$
이다. $J(p) = \langle h, p \rangle = a(p, q) = m_\varepsilon(q)$이므로 구하는 식이 나온다.

**3.** $z$ 가까이에서 $u$와 $q$를 주는 함수를 $U$, $Q$라 하고, $C(z, \frac{\rho_0}{2})$에서 $|f_0|$과 $|h_0|$이 $F$ 이하, $|U|$와 $|Q|$가 $M$ 이하라 하자. $0 < r \le \frac{\rho_0}{2}$에서 $U$의 원 위의 평균 $m_{U,z}(r)$의 도함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (2)의 (iii)에 의해 $\frac{1}{2\pi r}\int_{C(z,r)}\operatorname{lap} U$이고, $\operatorname{lap} U = -f_0$이므로 그 크기는 $\frac{Fr}{2}$ 이하이다. $m_{U,z}(0) = u(z)$이고 작은 원 위의 적분이 정하는 범함수의 (3)에 의해 $m_\varepsilon(u) = 2\pi m_{U,z}(\varepsilon)$이므로
$$
|m_\varepsilon(u) - 2\pi u(z)| \le \frac{\pi F}{2}\varepsilon^2
$$
이다. $q$도 그러하다. 또 $|m_\varepsilon(u)| \le 2\pi M$이므로
$$
\begin{aligned}
&|m_\varepsilon(u)m_\varepsilon(q) - 4\pi^2u(z)q(z)| \\
&\ \le |m_\varepsilon(u)|\,|m_\varepsilon(q) - 2\pi q(z)| \\
&\quad + 2\pi|q(z)|\,|m_\varepsilon(u) - 2\pi u(z)| \\
&\ \le 2\pi^2MF\varepsilon^2
\end{aligned}
$$
이다. 로그 윤곽 함수와 로뱅 상수의 (2)에 의해 $L_\varepsilon > \ln 2$이므로, 2에 의해
$$
\begin{aligned}
&\Bigl|J(\bar{u}_\varepsilon) - J(u) + \frac{2\pi u(z)q(z)}{L_\varepsilon}\Bigr| \\
&\quad \le \frac{\pi MF}{\ln 2}\varepsilon^2
\end{aligned}
$$
이다. 디리클레 구멍의 위상미분의 (1)은 $J(u_\varepsilon)$에 대하여 같은 꼴의 부등식을 주므로, 두 부등식을 더하면 된다. 구멍 전체에서 값을 $0$으로 만드는 대신 원 위의 적분만 $0$으로 만들어도, 바뀌는 값은 $\varepsilon^2$의 크기까지 같다.
:::
