---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[그래프의 계량 행렬]
$m$이 자연수, $U \subseteq \mathbb{R}^m$이 열린집합, $h : U \to \mathbb{R}$가 매끄럽다고 하자. 그래프 $G = \{u \frown h(u) : u \in U\} \subseteq \mathbb{R}^{m+1}$에 유도 계량을 주고 $\psi(u) = u \frown h(u)$라 하자. $u \in U$에서 $a_i = \partial_ih(u)$, $a = (a_1, \dots, a_m)$으로 쓰고 $I_m$은 $m \times m$ 단위행렬이다.

1. 국소 매개화 $\psi$에 대한 성분 $g^\psi_{ij}(u)$와 역행렬의 성분 $g_\psi^{ij}(u)$를 $a_1, \dots, a_m$으로 나타내라.
2. 모든 $k \in \mathbb{R}^m$에서
   $$
   \begin{aligned}
   \lVert k \rVert &\le |D\psi(u)k|_g \\
   &\le \sqrt{1 + \lVert a \rVert^2}\,\lVert k \rVert
   \end{aligned}
   $$
   임을 보이고, $a \ne 0$이고 $k \ne 0$일 때 두 등호가 각각 언제 성립하는지 구하라.
3. $m = 2$, $U = \mathbb{R}^2$, $h(u) = u_1 + u_1u_2$이고 $u = (2, 0)$이라 하자. $g^\psi_{ij}(u)$와 $g_\psi^{ij}(u)$를 구하고, $\partial_1\psi(u)$와 수직인 접벡터 $D\psi(u)k$ 가운데 $0$이 아닌 것을 하나 찾아라.
:::

:::solution
**1.** [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (2)에 의해 $\psi$는 $U$에서 $G$로 가는 매끄러운 미분동형이고, $k \in \mathbb{R}^m$에서 $D\psi(u)k = k \frown \langle a, k \rangle$이다. 유도 계량이므로 $k, l \in \mathbb{R}^m$에서
$$
\begin{aligned}
&g_{\psi(u)}(D\psi(u)k, D\psi(u)l) \\
&\quad = \langle k, l \rangle + \langle a, k \rangle\langle a, l \rangle
\end{aligned}
$$
이다. $k = e_i$, $l = e_j$를 넣으면 $g^\psi_{ij}(u) = \delta_{ij} + a_ia_j$이다. 곧 $a$를 열벡터로 보면 $G_\psi(u) = I_m + aa^T$이다.

$B = I_m - (1 + \lVert a \rVert^2)^{-1}aa^T$라 하자. $aa^Taa^T = \lVert a \rVert^2aa^T$이므로
$$
\begin{aligned}
&(I_m + aa^T)B \\
&= I_m + aa^T - \frac{aa^T + \lVert a \rVert^2aa^T}{1 + \lVert a \rVert^2} \\
&= I_m
\end{aligned}
$$
이다. 따라서 $B$가 역행렬이고
$$
g_\psi^{ij}(u) = \delta_{ij} - \frac{a_ia_j}{1 + \lVert a \rVert^2}
$$
이다.

**2.** 1의 식에서 $|D\psi(u)k|_g^2 = \lVert k \rVert^2 + \langle a, k \rangle^2$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)에 의해 $0 \le \langle a, k \rangle^2 \le \lVert a \rVert^2\lVert k \rVert^2$이므로 두 부등식을 얻는다.

왼쪽 등호는 정확히 $\langle a, k \rangle = 0$일 때, 곧 $k$가 $a$와 수직일 때 성립한다. 오른쪽 등호는 정확히 $\langle a, k \rangle^2 = \lVert a \rVert^2\lVert k \rVert^2$일 때이고, $a \ne 0$이므로 코시–슈바르츠 부등식의 (3)에 의해 정확히 $k$가 $a$의 실수배일 때이다. 높이가 변하지 않는 방향은 길이가 그대로이고, 높이가 가장 빨리 변하는 방향이 가장 많이 늘어난다. $m = 1$이면 $0$이 아닌 $k$는 모두 $a$의 실수배이므로 왼쪽 등호는 성립하지 않는다.

**3.** $\partial_1h = 1 + u_2$, $\partial_2h = u_1$이므로 $a = (1, 2)$이고 $\lVert a \rVert^2 = 5$이다. 1에 의해
$$
\begin{aligned}
G_\psi(u) &= \begin{pmatrix} 2 & 2 \\ 2 & 5 \end{pmatrix}, \\
G_\psi(u)^{-1} &= \begin{pmatrix} 5/6 & -1/3 \\ -1/3 & 1/3 \end{pmatrix}
\end{aligned}
$$
이다. $D\psi(u)k$와 $\partial_1\psi(u) = D\psi(u)e_1$의 내적은 $2k_1 + 2k_2$이다. $k = (-1, 1)$이면 이 값이 $0$이고, $D\psi(u)k = (-1, 1, 1)$이 구하는 접벡터이다. 실제로 $\partial_1\psi(u) = (1, 0, 1)$과의 표준내적은 $-1 + 1 = 0$이다.
:::

:::exercise[원점을 도는 원의 길이가 모두 같은 계량]
$M = \mathbb{R}^2 - \{0\}$에 계량 $g_x(v, w) = \lVert x \rVert^{-2}\langle v, w \rangle$를 주자.

1. $\mathbb{R}^2$에 유도 계량을 줄 때, $F(s, \theta) = (\exp(s)\cos\theta, \exp(s)\sin\theta)$로 정한 $F : \mathbb{R}^2 \to M$이 국소 등거리사상임을 보여라. $F$는 리만 등거리사상인가?
2. $M$의 모든 점 $x$, $y$에 대하여 $H(x) = y$인 리만 등거리사상 $H : M \to M$이 있음을 보여라.
3. $r > 0$이고 $\gamma(t) = (r\cos t, r\sin t)$($0 \le t \le 2\pi$)일 때 $\ell_g(\gamma)$를 구하라.
:::

:::solution
$\lambda(x) = \lVert x \rVert^{-2}$은 $M$에서 매끄럽고 양수이므로 [[riemannian-metric-examples|리만 계량의 예]]의 (3)의 (ii)에 의해 $g$는 리만 계량이고 $|v|_g = \lVert x \rVert^{-1}\lVert v \rVert$이다.

**1.** $F$는 매끄럽고 $0$을 값으로 갖지 않는다. $(s, \theta)$에서
$$
\begin{aligned}
\partial_1F &= \exp(s)(\cos\theta, \sin\theta), \\
\partial_2F &= \exp(s)(-\sin\theta, \cos\theta)
\end{aligned}
$$
이고 이 둘은 길이가 $\exp(s)$이며 서로 수직이다. $\lVert F(s, \theta) \rVert = \exp(s)$이므로 $w \in \mathbb{R}^2$에서
$$
\begin{aligned}
&|DF(s, \theta)w|_g^2 \\
&\quad = \exp(-2s)\exp(2s)(w_1^2 + w_2^2) \\
&\quad = \lVert w \rVert^2
\end{aligned}
$$
이다. [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)에 의해 $F$는 계량을 보존하고, 두 다양체의 차원이 모두 $2$이므로 국소 등거리사상이다. 그러나 $F(0, 0) = F(0, 2\pi)$이므로 $F$는 단사가 아니고, 리만 등거리사상이 아니다.

**2.** $c > 0$이 실수이고 $A$가 $2 \times 2$ [[orthogonal-matrix|직교행렬]]일 때 $H(x) = cAx$라 하자. $H$는 $M$에서 $M$으로 가는 매끄러운 전단사이고, 그 역은 $x$를 $c^{-1}A^Tx$로 보내는 매끄러운 사상이다. $\lVert Ax \rVert = \lVert x \rVert$이므로
$$
\begin{aligned}
|d_xH(v)|_g &= \frac{\lVert cAv \rVert}{\lVert cAx \rVert} \\
&= \frac{\lVert v \rVert}{\lVert x \rVert} = |v|_g
\end{aligned}
$$
이고 $H$는 리만 등거리사상이다.

$x, y \in M$이 주어지면 $x = \lVert x \rVert(\cos\alpha, \sin\alpha)$, $y = \lVert y \rVert(\cos\beta, \sin\beta)$인 실수 $\alpha$, $\beta$가 있다. $A$를 각 $\beta - \alpha$만큼 돌리는 직교행렬, $c = \lVert y \rVert/\lVert x \rVert$로 두면 $cAx = y$이다.

**3.** $\lVert \gamma(t) \rVert = r$이고 $\lVert \gamma'(t) \rVert = r$이므로 $|\gamma'(t)|_g = 1$이다. 따라서 $\ell_g(\gamma) = 2\pi$이고, 이것은 $r$에 따르지 않는다.
:::

:::exercise[위로 돌아가는 길]
상반평면 $\mathsf{U}^2$에 계량 $g_x(v, w) = x_2^{-2}\langle v, w \rangle$을 주고, $s \ge 2$인 실수 $s$에 대하여 $p = (0, 1)$, $q = (s, 1)$이라 하자.

1. $h \ge 1$이라 하자. $p$에서 높이 $h$까지 똑바로 올라가고, 그 높이에서 가로로 $s$만큼 간 다음, $q$로 똑바로 내려오는 곡선의 길이를 구하라. ($h = 1$이면 가로로만 간다.)
2. 1의 길이가 가장 작은 $h$를 구하라.
3. 다음을 보여라.
   $$
   \begin{aligned}
   2\ln s &< d_g(p, q) \\
   &\le 2\ln s + 2 - 2\ln 2
   \end{aligned}
   $$
:::

:::solution
**1.** $h > 1$일 때 올라가는 부분은 $t \in [1, h]$에서 $(0, t)$로 매길 수 있고, 속도 $(0, 1)$의 노름은 $1/t$이다. 길이는 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $\int_1^h t^{-1}dt = \ln h$이다. 내려오는 부분은 올라가는 꼴의 곡선을 뒤집은 것이므로 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 (2)의 (iii)에 의해 길이가 같다. 가로 부분은 $t \in [0, s]$에서 $(t, h)$이고 속도의 노름이 $1/h$이므로 길이가 $s/h$이다. 계량으로 잰 곡선의 길이의 (2)의 (ii)에 의해 이은 곡선의 길이는
$$
L(h) = 2\ln h + \frac{s}{h}
$$
이다. $h = 1$이면 길이는 $s = L(1)$이다.

**2.** $h > 0$에서
$$
L'(h) = \frac{2}{h} - \frac{s}{h^2} = \frac{2h - s}{h^2}
$$
이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $L$은 $0 < h \le s/2$에서 순감소이고 $h \ge s/2$에서 순증가이다. $s \ge 2$이므로 $s/2 \ge 1$이고, $L$은 $h = s/2$에서만 가장 작다. 그 값은
$$
\begin{aligned}
L(s/2) &= 2\ln\frac{s}{2} + 2 \\
&= 2\ln s + 2 - 2\ln 2
\end{aligned}
$$
이다.

**3.** 거리는 $p$에서 $q$로 가는 모든 곡선의 길이 이하이므로 오른쪽 부등식은 2에서 나온다.

왼쪽을 보자. $d = d_g(p, q)$라 하면 [[riemannian-distance-examples|리만 거리의 예]]의 (3)에 의해 $d = d_{\mathfrak{H}}(i, i + s)$이고, [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (6)에 의해 $d = 2\operatorname{arsinh}(s/2)$이다. [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (5)에 의해 $\sinh(d/2) = s/2$이므로
$$
\begin{aligned}
s &= 2\sinh\frac{d}{2} \\
&= \exp\Bigl(\frac{d}{2}\Bigr) - \exp\Bigl(-\frac{d}{2}\Bigr) \\
&< \exp\Bigl(\frac{d}{2}\Bigr)
\end{aligned}
$$
이다. 로그를 취하면 $2\ln s < d$이다.

가로로만 가면 길이가 $s$이지만, 거리는 $2\ln s$와의 차이가 늘 $2$보다 작다. 예를 들어 $s = 1000$이면 거리는 $13.8$과 $14.5$ 사이이다.
:::

:::exercise[두 계량을 더한 계량의 거리]
$M \subseteq \mathbb{R}^N$이 공집합이 아니고 연결이며 차원이 자연수인 다양체이고, $g$와 $h$가 $M$ 위의 리만 계량이라 하자. $(g + h)_p(v, w) = g_p(v, w) + h_p(v, w)$로 정한다.

1. $g + h$가 $M$ 위의 리만 계량이고, 모든 $p, q \in M$에서
   $$
   \begin{aligned}
   &d_{g+h}(p, q) \\
   &\quad \ge \sqrt{d_g(p, q)^2 + d_h(p, q)^2}
   \end{aligned}
   $$
   임을 보여라.
2. 실수 $c > 0$이 있어 $h = cg$이면 등호가 성립함을 보여라.
3. $M = \{te_1 : t > 0\} \subseteq \mathbb{R}^1$에서 $g$는 유도 계량이고 $h_{te_1}(v, w) = t^{-2}v_1w_1$이라 하자. $p = e_1$, $q = 2e_1$에서 1의 부등식이 등호가 아님을 보여라.
:::

:::solution
**1.** [[riemannian-metric|리만 계량]]의 (3)의 (i)에 의해, 성분이 모두 매끄러운 대칭행렬 $\hat{G}(p)$, $\hat{H}(p)$가 있어 $v, w \in T_pM$에서 $g_p(v, w) = \langle \hat{G}(p)v, w \rangle$, $h_p(v, w) = \langle \hat{H}(p)v, w \rangle$이다. 합 $\hat{G}(p) + \hat{H}(p)$도 성분이 매끄러운 대칭행렬이고, $0$이 아닌 $v \in T_pM$에서 $g_p(v, v) + h_p(v, v) > 0$이다. 따라서 리만 계량의 (3)의 (ii)에 의해 $g + h$는 리만 계량이다.

$\lambda, \mu \ge 0$이고 $\lambda^2 + \mu^2 = 1$이라 하자. $v \in T_pM$이면 평면의 벡터 $(\lambda, \mu)$와 $(|v|_g, |v|_h)$에 대한 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
|v|_{g+h} &= \sqrt{|v|_g^2 + |v|_h^2} \\
&\ge \lambda|v|_g + \mu|v|_h
\end{aligned}
$$
이다. $\gamma$가 $p$에서 $q$로 가는 $M$ 안의 조각마다 연속미분가능한 곡선이면 이것을 적분해
$$
\begin{aligned}
\ell_{g+h}(\gamma) &\ge \lambda\,\ell_g(\gamma) + \mu\,\ell_h(\gamma) \\
&\ge \lambda\,d_g(p, q) + \mu\,d_h(p, q)
\end{aligned}
$$
를 얻는다. $\gamma$에 대하여 하한을 잡으면 $d_{g+h}(p, q) \ge \lambda\,d_g(p, q) + \mu\,d_h(p, q)$이다.

$D = \sqrt{d_g(p, q)^2 + d_h(p, q)^2}$라 하자. $D = 0$이면 보일 것이 없다. $D > 0$이면 $\lambda = d_g(p, q)/D$, $\mu = d_h(p, q)/D$로 둘 수 있고, 이때 오른쪽은 $D^2/D = D$이다.

**2.** $g + h = (1 + c)g$이다. [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (iii)에 의해 $d_{g+h} = \sqrt{1 + c}\,d_g$이고 $d_h = \sqrt{c}\,d_g$이므로
$$
\begin{aligned}
d_{g+h}(p, q)^2 &= d_g(p, q)^2 + c\,d_g(p, q)^2 \\
&= d_g(p, q)^2 + d_h(p, q)^2
\end{aligned}
$$
이다.

**3.** 연속함수 $\rho : \{t : t > 0\} \to \mathbb{R}$의 값이 양수이고 $M$ 위의 리만 계량 $k$가 $|v|_k = \rho(t)|v_1|$($v \in T_{te_1}M$)이라 하자. $P(t) = \int_1^t \rho$라 하면 $d_k(e_1, 2e_1) = P(2)$임을 먼저 보인다. $\gamma(t) = c(t)e_1$이 $[a, b]$에서 정의된, $e_1$에서 $2e_1$로 가는 $M$ 안의 조각마다 연속미분가능한 곡선이면
$$
\begin{aligned}
\ell_k(\gamma) &= \int_a^b \rho(c(t))|c'(t)|\,dt \\
&\ge \int_a^b (P \circ c)'(t)\,dt \\
&= P(2) - P(1) = P(2)
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $P' = \rho$이고, 마지막 줄은 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (3)의 (i)이다. $c(t) = t$($1 \le t \le 2$)이면 길이는 $\int_1^2 \rho = P(2)$이다.

$g$, $h$, $g + h$에서 $\rho(t)$는 차례로 $1$, $1/t$, $\sqrt{1 + 1/t^2}$이다. 따라서 $d_g(p, q) = 1$, $d_h(p, q) = \ln 2$이고
$$
d_{g+h}(p, q) = \int_1^2 \sqrt{1 + \frac{1}{t^2}}\,dt
$$
이다. $D = \sqrt{1 + (\ln 2)^2}$, $\lambda = 1/D$, $\mu = (\ln 2)/D$라 하자. 모든 $t \in [1, 2]$에서 $\sqrt{1 + 1/t^2} \ge \lambda + \mu/t$이다. $(\lambda, \mu) \ne 0$이므로 코시–슈바르츠 부등식의 (3)에 의해 등호는 $(1, 1/t)$가 $(\lambda, \mu)$의 실수배일 때, 곧 $t = \lambda/\mu$인 많아야 한 점에서만 성립한다. 두 함수의 차는 연속이고 $0$ 이상이며 많아야 한 점에서만 $0$이므로 그 적분은 양수이다. 그러므로
$$
\begin{aligned}
d_{g+h}(p, q) &> \int_1^2 \Bigl(\lambda + \frac{\mu}{t}\Bigr)dt \\
&= \lambda + \mu\ln 2 = D
\end{aligned}
$$
이다.
:::

:::exercise[축을 뺀 공간의 거리]
$A = \{x \in \mathbb{R}^3 : x_1 = x_2 = 0\}$이라 하고 $M = \mathbb{R}^3 - A$에 유도 계량 $g$를 주자.

1. $M$이 연결이고 모든 $x, y \in M$에서 $d_g(x, y) = \lVert x - y \rVert$임을 보여라.
2. $x, y \in M$이 서로 다르다고 하자. $x$에서 $y$로 가고 길이가 $d_g(x, y)$인 $M$ 안의 조각마다 연속미분가능한 곡선이 있는 것은 정확히 $x$와 $y$를 잇는 선분이 $A$와 만나지 않을 때임을 보여라.
:::

:::solution
$x \in \mathbb{R}^3$에 대하여 $\bar{x} = (x_1, x_2)$로 쓴다. $x \in M$인 것은 정확히 $\bar{x} \ne 0$일 때이다. $M$은 $\mathbb{R}^3$의 열린집합이므로 $3$차원 다양체이다.

**1.** $x, y \in M$이라 하자. 먼저 $x$와 $y$를 잇는 선분이 $A$와 만나지 않으면 그 선분은 $M$ 안의 곡선이고 길이가 $\lVert x - y \rVert$이다.

선분이 $A$와 만난다고 하자. 그러면 어떤 $0 < s < 1$에서 $(1 - s)\bar{x} + s\bar{y} = 0$이므로 $\bar{y}$는 $\bar{x}$의 실수배이다. $w = \lVert \bar{x} \rVert^{-1}(-x_2, x_1, 0)$은 단위벡터이고 $\bar{w}$는 $\bar{x}$와 $\bar{y}$에 수직이다. $\delta > 0$에 대하여
$$
z_\delta = \frac{1}{2}(x + y) + \delta w
$$
라 하고, $x$에서 $z_\delta$를 거쳐 $y$로 가는 꺾은선을 생각하자. $x$와 $z_\delta$를 잇는 선분의 점 $(1 - t)x + tz_\delta$에서 $\bar{w}$와의 내적은 $t\delta$이다. $t > 0$이면 이 값이 $0$이 아니고, $t = 0$이면 점은 $x \in M$이다. 따라서 이 선분은 $M$에 포함된다. $y$와 $z_\delta$를 잇는 선분도 같다. 꺾은선의 길이는 삼각부등식에 의해
$$
\begin{aligned}
&\lVert x - z_\delta \rVert + \lVert z_\delta - y \rVert \\
&\le 2\Bigl(\frac{1}{2}\lVert x - y \rVert + \delta\Bigr) \\
&= \lVert x - y \rVert + 2\delta
\end{aligned}
$$
이하이다.

두 경우 모두 $M$의 두 점이 $M$ 안의 연속인 곡선으로 이어지므로 [[path-connected-space|경로연결 공간]]의 (3)에 의해 $M$은 연결이다. 또 $\delta > 0$은 얼마든지 작게 잡을 수 있으므로 $d_g(x, y) \le \lVert x - y \rVert$이다. 거꾸로 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (iv)에 의해 $\lVert x - y \rVert \le d_g(x, y)$이다.

**2.** 선분이 $A$와 만나지 않으면 선분이 그런 곡선이다.

거꾸로 $\gamma : [a, b] \to M$이 $x$에서 $y$로 가고 길이가 $\lVert x - y \rVert$인 조각마다 연속미분가능한 곡선이라 하자. $u = \lVert y - x \rVert^{-1}(y - x)$라 하면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\lVert y - x \rVert &= \int_a^b \langle \gamma'(t), u \rangle\,dt \\
&\le \int_a^b \lVert \gamma'(t) \rVert\,dt \\
&= \lVert y - x \rVert
\end{aligned}
$$
이다. 가운데가 등호이고 $\lVert \gamma' \rVert - \langle \gamma', u \rangle$는 조각마다 연속이며 $0$ 이상이므로, 유한 개의 점을 빼면 $\langle \gamma'(t), u \rangle = \lVert \gamma'(t) \rVert$이다. $u \ne 0$이므로 코시–슈바르츠 부등식의 (3)에 의해 그런 $t$에서 $\gamma'(t) = \langle \gamma'(t), u \rangle u$이다. 적분하면 $\rho(t) = \langle \gamma(t) - x, u \rangle$에 대하여 모든 $t$에서 $\gamma(t) = x + \rho(t)u$이다.

$\rho$는 연속이고 $\rho(a) = 0$, $\rho(b) = \lVert y - x \rVert$이므로, [[intermediate-value-theorem|사잇값 정리]]에 의해 $\gamma$는 $x$와 $y$를 잇는 선분의 모든 점을 지난다. $\gamma$의 상은 $M$에 포함되므로 선분은 $A$와 만나지 않는다.
:::

:::exercise[거리를 얼마든지 줄이는 단사인 국소 등거리사상]
$M = \{te_1 : 0 < t < 2\pi\} \subseteq \mathbb{R}^1$과 $\mathbb{S}^1 \subseteq \mathbb{R}^2$에 유도 계량 $g$, $g'$을 주고 $F(te_1) = (\cos t, \sin t)$라 하자.

1. $F : M \to \mathbb{S}^1$이 단사인 국소 등거리사상이지만 리만 등거리사상은 아님을 보여라.
2. $d_{g'}(F(p), F(q)) \ge c\,d_g(p, q)$가 모든 $p, q \in M$에서 성립하는 실수 $c > 0$이 없음을 보여라.
3. $M' = F(M)$에 $g'$을 제한한 계량 $h$를 주면 모든 $p, q \in M$에서 $d_h(F(p), F(q)) = d_g(p, q)$임을 보여라.
:::

:::solution
**1.** $v = v_1e_1$이면 $d_{te_1}F(v) = v_1(-\sin t, \cos t)$이고 그 노름은 $|v_1| = \lVert v \rVert$이다. 두 다양체의 차원은 모두 $1$이므로 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)에 의해 $F$는 국소 등거리사상이다.

$0 < s < t < 2\pi$이면 $0 < t - s < 2\pi$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $F(se_1) \ne F(te_1)$이고, $F$는 단사이다. 같은 까닭에 $0 < t < 2\pi$이면 $F(te_1) \ne (1, 0)$이다. $F$는 전사가 아니므로 리만 등거리사상이 아니다.

**2.** $0 < \varepsilon < \pi$이고 $p = \varepsilon e_1$, $q = (2\pi - \varepsilon)e_1$이라 하자. $M$은 $\mathbb{R}^1$의 볼록한 열린집합이므로 [[riemannian-distance-examples|리만 거리의 예]]의 (1)의 (ii)에 의해 $d_g(p, q) = 2\pi - 2\varepsilon$이다.

한편 $F(q) = (\cos\varepsilon, -\sin\varepsilon)$이고, $t \in [-\varepsilon, \varepsilon]$에서 값이 $(\cos t, \sin t)$인 곡선은 $\mathbb{S}^1$ 안에서 $F(q)$에서 $F(p)$로 가며 길이가 $2\varepsilon$이다. 따라서 $d_{g'}(F(p), F(q)) \le 2\varepsilon$이다. 실수 $c > 0$이 문제의 부등식을 만족하면 $0 < \varepsilon < \pi$인 모든 $\varepsilon$에서
$$
2\varepsilon \ge c(2\pi - 2\varepsilon)
$$
이다. $\varepsilon$을 $0$으로 보내면 $0 \ge 2\pi c$가 되어 모순이다.

**3.** 리만 등거리사상과 끌어온 계량의 (4)에 의해 $M'$은 $\mathbb{S}^1$에서 열린집합이고, $M$이 연결이므로 그 연속인 상 $M'$도 연결이다. 같은 항목의 (3)의 (ii)에 의해 $F : (M, g) \to (M', h)$는 계량을 보존하고, 두 차원이 모두 $1$이므로 국소 등거리사상이다. 이것은 전단사이므로 (4)에 의해 리만 등거리사상이다. 이제 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (ii)에서 등식이 나온다.

2와 비교하면, $\mathbb{S}^1$에서 점 $(1, 0)$ 하나를 뺀 것만으로 가까운 두 점의 거리가 거의 한 바퀴로 늘어난다.
:::

:::exercise[원점까지의 거리가 유한할 때]
$\alpha$가 실수이고 $M = \mathbb{R}^2 - \{0\}$에 계량 $g^{(\alpha)}_x(v, w) = \lVert x \rVert^{-2\alpha}\langle v, w \rangle$를 주자. 그 거리를 $d_\alpha$로 쓴다. 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

1. $0 < a < b$이고 $u \in \mathbb{R}^2$가 단위벡터이면
   $$
   d_\alpha(au, bu) = \int_a^b r^{-\alpha}\,dr
   $$
   임을 보이고, 적분을 계산하라.
2. $a$가 $0$으로 갈 때 $d_\alpha(au, u)$가 실수로 수렴하는 것은 정확히 $\alpha < 1$일 때임을 보이고, 그 극한을 구하라.
3. $J(x) = \lVert x \rVert^{-2}x$가 $(M, g^{(\alpha)})$에서 $(M, g^{(2-\alpha)})$로 가는 리만 등거리사상임을 보여라. $b$가 한없이 커질 때 $d_\alpha(u, bu)$가 실수로 수렴하는 $\alpha$를 모두 구하라.
:::

:::solution
$\lVert x \rVert^{-2\alpha}$은 $M$에서 매끄럽고 양수이므로 [[riemannian-metric-examples|리만 계량의 예]]의 (3)의 (ii)에 의해 $g^{(\alpha)}$는 리만 계량이고 $|v|_{g^{(\alpha)}} = \lVert x \rVert^{-\alpha}\lVert v \rVert$이다.

**1.** $r > 0$에서 $\Phi(r) = \int_1^r t^{-\alpha}dt$라 하자. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\Phi'(r) = r^{-\alpha}$이다. $f(x) = \Phi(\lVert x \rVert)$는 $M$에서 연속미분가능하고, $v \in \mathbb{R}^2$에서 $f$의 $v$ 방향 미분은 $\lVert x \rVert^{-\alpha}\langle x, v \rangle/\lVert x \rVert$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 이 값의 절댓값은 $\lVert x \rVert^{-\alpha}\lVert v \rVert = |v|_{g^{(\alpha)}}$ 이하이다.

$\gamma : [c, d] \to M$이 $au$에서 $bu$로 가는 조각마다 연속미분가능한 곡선이면
$$
\begin{aligned}
\ell(\gamma) &\ge \int_c^d (f \circ \gamma)'(t)\,dt \\
&= f(bu) - f(au) \\
&= \Phi(b) - \Phi(a)
\end{aligned}
$$
이다. 여기서 $\ell$은 $g^{(\alpha)}$로 잰 길이이고, 등식은 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (3)의 (i)이다. 한편 $t \in [a, b]$에서 값이 $tu$인 곡선의 길이는 $\int_a^b t^{-\alpha}dt = \Phi(b) - \Phi(a)$이다. 따라서 거리는 이 적분이고 그 값은
$$
\begin{cases} \dfrac{b^{1-\alpha} - a^{1-\alpha}}{1 - \alpha} & (\alpha \ne 1) \\[2ex] \ln b - \ln a & (\alpha = 1) \end{cases}
$$
이다.

**2.** $0 < a < 1$이면 1에서 $b = 1$로 둔 값은 $\alpha \ne 1$일 때 $(1 - a^{1-\alpha})/(1 - \alpha)$, $\alpha = 1$일 때 $-\ln a$이다.

$\alpha < 1$이면 $a$가 $0$으로 갈 때 $a^{1-\alpha} = \exp((1 - \alpha)\ln a)$는 $0$으로 가고, 극한은 $1/(1 - \alpha)$이다. $\alpha = 1$이면 $-\ln a$가 한없이 커진다. $\alpha > 1$이면 거리는 $(a^{1-\alpha} - 1)/(\alpha - 1)$이고, $a^{1-\alpha} = \exp((\alpha - 1)(-\ln a))$가 한없이 커진다. 따라서 정확히 $\alpha < 1$일 때 수렴한다.

**3.** $J$는 $M$에서 $M$으로 가는 매끄러운 사상이고, $\lVert J(x) \rVert = \lVert x \rVert^{-1}$이므로 $J(J(x)) = x$이다. 따라서 $J$는 매끄러운 미분동형이다. 미분은
$$
d_xJ(v) = \frac{v}{\lVert x \rVert^2} - \frac{2\langle x, v \rangle x}{\lVert x \rVert^4}
$$
이고
$$
\begin{aligned}
&\lVert d_xJ(v) \rVert^2 \\
&= \frac{\lVert v \rVert^2}{\lVert x \rVert^4} - \frac{4\langle x, v \rangle^2}{\lVert x \rVert^6} + \frac{4\langle x, v \rangle^2}{\lVert x \rVert^6} \\
&= \frac{\lVert v \rVert^2}{\lVert x \rVert^4}
\end{aligned}
$$
이다. 그러므로 $g^{(2-\alpha)}$에 대한 $d_xJ(v)$의 노름은
$$
\begin{aligned}
&\lVert J(x) \rVert^{-(2-\alpha)}\lVert d_xJ(v) \rVert \\
&\quad = \lVert x \rVert^{2-\alpha}\lVert x \rVert^{-2}\lVert v \rVert \\
&\quad = \lVert x \rVert^{-\alpha}\lVert v \rVert
\end{aligned}
$$
이고, [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)에 의해 $J$는 리만 등거리사상이다.

$J(bu) = b^{-1}u$이므로 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (ii)에 의해 $d_\alpha(u, bu) = d_{2-\alpha}(u, b^{-1}u)$이다. $b$가 한없이 커지면 $b^{-1}$은 $0$으로 가므로, 2에 의해 이것이 수렴하는 것은 정확히 $2 - \alpha < 1$일 때, 곧 $\alpha > 1$일 때이다. $\alpha = 1$이면 원점 쪽으로도 바깥쪽으로도 한없이 멀다.
:::
