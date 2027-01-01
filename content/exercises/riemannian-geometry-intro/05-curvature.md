---
written_by: Claude
status: reviewed
sources:
  - ref: bishop-riemannian-geometry
    loc: "7.1 Second Variation 의 왼쪽 불변 계량 계산, pp.48–49 — 문제 '한 방향을 줄인 3차원 구면'과 같은 발상(출처는 X_1, X_2, X_3 의 길이가 a, b, c 인 계량의 곡률을 미분형식으로 구한다). 여기서는 한 방향만 길이를 바꾸고 코쥘 공식으로 계산하며, 리치 곡률과 부호의 범위를 더했다"
added: 2027-01-01
---

:::exercise[둘레가 일정한 값에 가까워지는 평면]
$\mathbb{R}^2$에 계량 $g_x(v, w) = (1 + \lVert x \rVert^2)^{-1}\langle v, w \rangle$를 주자.

1. 단면곡률 $K_g(x)$를 구하라.
2. $r > 0$이고 $\gamma(t) = (r\cos t, r\sin t)$($0 \le t \le 2\pi$)일 때 $\ell_g(\gamma)$를 구하고, $r$이 한없이 커질 때의 극한을 구하라.
3. 공집합이 아닌 열린집합 $W \subseteq \mathbb{R}^2$에 $g$를 제한한 계량은 상수곡률을 갖지 않음을 보여라.
:::

:::solution
**1.** $h(x) = -\frac{1}{2}\ln(1 + \lVert x \rVert^2)$이라 하면 $g_x(v, w) = \exp(2h(x))\langle v, w \rangle$이다. $s = \lVert x \rVert^2$으로 쓰면
$$
\begin{aligned}
\partial_ih &= -\frac{x_i}{1 + s}, \\
\partial_i\partial_ih &= -\frac{1}{1 + s} + \frac{2x_i^2}{(1 + s)^2}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\partial_1\partial_1h + \partial_2\partial_2h \\
&= \frac{-2(1 + s) + 2s}{(1 + s)^2} \\
&= -\frac{2}{(1 + s)^2}
\end{aligned}
$$
이다. $\exp(-2h) = 1 + s$이므로 [[curvature-examples|곡률의 계산]]의 (2)의 (iv)에 의해
$$
K_g(x) = \frac{2}{1 + \lVert x \rVert^2}
$$
이다.

**2.** $\lVert \gamma'(t) \rVert = r$이므로 $|\gamma'(t)|_g = r/\sqrt{1 + r^2}$이고
$$
\ell_g(\gamma) = \frac{2\pi r}{\sqrt{1 + r^2}}
$$
이다. 이것은 $2\pi$보다 작고, $r/\sqrt{1 + r^2} = 1/\sqrt{1 + r^{-2}}$이므로 $r$이 한없이 커지면 $2\pi$로 간다. 멀리 가면 곡률은 $0$에 가까워지고 둘레는 원기둥처럼 거의 변하지 않는다.

**3.** [[sectional-curvature|단면곡률]]의 (4)의 (i)에 의해 제한한 계량의 단면곡률은 $W$에서의 $K_g$이다. $W$의 점 $x$를 하나 잡자. $W$는 열린집합이므로 $\lVert y \rVert \ne \lVert x \rVert$인 $y \in W$가 있고, 1에 의해 $K_g(x) \ne K_g(y)$이다.
:::

:::exercise[지수함수로 늘어나는 곱]
$n \ge 2$가 정수이고 $c \ne 0$이 실수라 하자. $\mathbb{R}^1 \frown \mathbb{R}^{n-1}$에 계량
$$
\begin{aligned}
&k_{re_1 \frown y}(v \frown w, v' \frown w') \\
&\quad = v_1v_1' + \exp(2cr)\langle w, w' \rangle
\end{aligned}
$$
을 주고, $\mathsf{U}^n$에는 상반공간의 계량 $g_x(v, w) = x_n^{-2}\langle v, w \rangle$을 주자.

1. $F(re_1 \frown y) = (cy_1, \dots, cy_{n-1}, \exp(-cr))$이 $c^2k$에서 $g$로 가는 리만 등거리사상임을 보여라.
2. $k$가 상수곡률 $-c^2$을 가짐을 보이고, $k$의 리치 곡률과 스칼라 곡률을 구하라.
:::

:::solution
$k$는 $\mathbb{R}^1$과 $\mathbb{R}^{n-1}$의 유도 계량과 함수 $\phi(re_1) = \exp(cr)$로 만든 $g_1 \oplus \phi^2g_2$이므로 [[riemannian-metric-examples|리만 계량의 예]]의 (4)에 의해 리만 계량이다.

**1.** $F$는 매끄럽고 값이 $\mathsf{U}^n$에 든다. $x \in \mathsf{U}^n$을 $re_1 \frown y$로 보내되 $r = -c^{-1}\ln x_n$, $y_i = c^{-1}x_i$로 두면 이것이 $F$의 매끄러운 역이다. 따라서 $F$는 매끄러운 미분동형이다. $re_1 \frown y$에서 $v \frown w$의 상은
$$
(cw_1, \dots, cw_{n-1}, -c\exp(-cr)v_1)
$$
이므로
$$
\begin{aligned}
&|dF(v \frown w)|_g^2 \\
&= \exp(2cr)\bigl(c^2\lVert w \rVert^2 \\
&\qquad + c^2\exp(-2cr)v_1^2\bigr) \\
&= c^2\bigl(v_1^2 + \exp(2cr)\lVert w \rVert^2\bigr) \\
&= c^2|v \frown w|_k^2
\end{aligned}
$$
이다. [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)에 의해 $F$는 $c^2k$에서 $g$로 가는 리만 등거리사상이다.

**2.** [[curvature-examples|곡률의 계산]]의 (3)의 (i)에 의해 $g$는 상수곡률 $-1$을 갖는다. 1과 [[sectional-curvature|단면곡률]]의 (4)의 (i)에 의해 $c^2k$의 모든 단면곡률은 $-1$이고, 단면곡률의 (4)의 (ii)에 의해 $K_{c^2k}(\sigma) = c^{-2}K_k(\sigma)$이다. 따라서 $k$의 모든 단면곡률은 $-c^2$이다. 차원이 $n$이므로 [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{Ric}_k &= -(n - 1)c^2k, \\
\operatorname{scal}_k &= -n(n - 1)c^2
\end{aligned}
$$
이다.
:::

:::exercise[평행한 벡터장과 곡률]
$(M, g)$가 $m$차원 리만 다양체이고 $W$가 공집합이 아닌 $M$의 열린집합이라 하자. $Y \in \mathfrak{X}(W)$가 모든 $p \in W$와 $v \in T_pM$에서 $\nabla_vY = 0$을 만족하면 $Y$를 $W$ 위의 평행한 벡터장이라 하자.

1. $Y$가 $W$ 위의 평행한 벡터장이면 모든 $p \in W$와 $v, w \in T_pM$에서 $R(v, w)Y(p) = 0$임을 보여라. 따라서 $w$와 $Y(p)$가 일차독립이면 $K_g(Y(p), w) = 0$이고, $\operatorname{Ric}_p(Y(p), w) = 0$임을 보여라.
2. $m \ge 2$이고 $(M, g)$가 $0$이 아닌 상수곡률을 가지면, $W$ 위의 평행한 벡터장은 $0$뿐임을 보여라.
3. $Y_1, \dots, Y_m$이 $W$ 위의 평행한 벡터장이고 모든 점에서 일차독립이면 $W$에서 $R = 0$임을 보여라.
4. $0$이 아닌 평행한 벡터장이 있지만 $R \ne 0$인 리만 다양체의 예를 들어라.
:::

:::solution
**1.** $p \in W$, $v, w \in T_pM$이라 하자. $p$를 품는 열린집합 $W_0 \subseteq W$와 $X(p) = v$, $Z(p) = w$인 $X, Z \in \mathfrak{X}(W_0)$를 잡으면 $W_0$에서
$$
\begin{aligned}
&R(X, Z)Y \\
&= \nabla_X\nabla_ZY - \nabla_Z\nabla_XY \\
&\quad - \nabla_{[X,Z]}Y = 0
\end{aligned}
$$
이다. [[riemann-curvature-tensor|리만 곡률]]의 (1)에 의해 $R(v, w)Y(p) = 0$이다.

$y = Y(p)$라 하자. [[curvature-tensor-symmetries|곡률의 대칭]]의 (2)에 의해
$$
\begin{aligned}
g(R(y, w)w, y) &= -g(R(y, w)y, w) \\
&= 0
\end{aligned}
$$
이므로 $y$, $w$가 일차독립이면 $K_g(y, w) = 0$이다. $T_pM$의 정규직교 기저 $b_1, \dots, b_m$에 대하여 [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{Ric}_p(w, y) &= \sum_{i=1}^{m} g(R(b_i, w)y, b_i) \\
&= 0
\end{aligned}
$$
이고, $\operatorname{Ric}_p$는 대칭이므로 $\operatorname{Ric}_p(y, w) = 0$이다.

**2.** $Y(p) \ne 0$인 $p \in W$가 있다고 하자. $m \ge 2$이므로 $Y(p)$와 일차독립인 $w \in T_pM$이 있고, 1에 의해 $K_g(Y(p), w) = 0$이다. 이것은 상수곡률이 $0$이 아니라는 것과 모순이다. 그래서 유도 계량을 준 $\mathbb{S}^2$나 상반공간 $\mathsf{U}^n$($n \ge 2$)에는 아무리 작은 열린집합 위에도 $0$이 아닌 평행한 벡터장이 없다.

**3.** $p \in W$이면 $Y_1(p), \dots, Y_m(p)$는 $T_pM$의 기저이다. $z \in T_pM$은 이들의 일차결합이고 $R(v, w)z$는 $z$에 대하여 선형이므로 1에 의해 $R(v, w)z = 0$이다.

**4.** $\mathbb{S}^2 \frown \mathbb{R}^1$에 유도 계량의 곱 계량을 준다. 이것은 $\mathbb{R}^4$에서 온 유도 계량이다. $Y(x \frown s) = 0 \frown e_1$은 매끄러운 접벡터장이고, $\mathbb{R}^4$의 값으로 상수이므로 미분이 $0$이다. [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 (3)에 의해 $Y$는 평행하다. 그러나 [[curvature-examples|곡률의 계산]]의 (5)의 (ii)에 의해 단면곡률이 $1$인 평면이 있으므로 $R \ne 0$이다.
:::

:::exercise[3차원에서 평면과 그 법선]
$(M, g)$가 $3$차원 리만 다양체이고 $p \in M$이라 하자.

1. $\sigma$가 $T_pM$의 평면이고 $\nu \in T_pM$이 $\sigma$와 수직인 단위벡터이면
   $$
   K_g(\sigma) = \frac{1}{2}\operatorname{scal}(p) - \operatorname{Ric}_p(\nu, \nu)
   $$
   임을 보여라.
2. $\mathbb{S}^2 \frown \mathbb{R}^1$에 유도 계량의 곱 계량을 주자. 점 $x \frown s$에서 평면 $\sigma$의 단위 법선이 $\nu = v \frown ce_1$일 때 $K(\sigma) = c^2$임을 보여라.
3. $M$이 연결이고 함수 $\lambda : M \to \mathbb{R}$가 있어 모든 $q \in M$에서 $\operatorname{Ric}_q = \lambda(q)g_q$이면 $(M, g)$는 상수곡률을 가짐을 보여라.
4. 차원이 $2$이면 3의 결론이 거짓일 수 있음을 예로 보여라.
:::

:::solution
**1.** $b_1, b_2$를 $\sigma$의 정규직교 기저, $b_3 = \nu$라 하면 $b_1, b_2, b_3$은 $T_pM$의 정규직교 기저이다. [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]]의 (3)의 (i)과 (ii)에 의해
$$
\begin{aligned}
&\operatorname{Ric}_p(\nu, \nu) \\
&\quad = K_g(b_3, b_1) + K_g(b_3, b_2), \\
&\frac{1}{2}\operatorname{scal}(p) = K_g(b_1, b_2) \\
&\quad + K_g(b_1, b_3) + K_g(b_2, b_3)
\end{aligned}
$$
이다. 둘째 식에서 첫째 식을 빼면 $K_g(b_1, b_2) = K_g(\sigma)$가 남는다.

**2.** [[curvature-examples|곡률의 계산]]의 (5)의 (i)에 의해 $\mathbb{S}^2$의 곡률은 $1$이므로, 리치 곡률과 스칼라 곡률의 (5)에 의해 $\mathbb{S}^2$의 리치 곡률은 유도 계량과 같고 스칼라 곡률은 $2$이며, $\mathbb{R}^1$의 두 곡률은 $0$이다. 곡률의 계산의 (4)의 (iii)에 의해 곱의 스칼라 곡률은 $2$이고
$$
\operatorname{Ric}(\nu, \nu) = \lVert v \rVert^2 = 1 - c^2
$$
이다. 마지막 등식은 $\lVert v \rVert^2 + c^2 = 1$이기 때문이다. 1에 의해 $K(\sigma) = 1 - (1 - c^2) = c^2$이다.

$c = \pm 1$이면 $\sigma$는 구면에 접하는 평면이고 곡률이 $1$이다. $c = 0$이면 $\sigma$는 $\mathbb{R}^1$ 방향을 품고 곡률이 $0$이다.

**3.** $q \in M$에서 정규직교 기저로 더하면 $\operatorname{scal}(q) = 3\lambda(q)$이다. 1에 의해 $T_qM$의 모든 평면 $\sigma$에서
$$
\begin{aligned}
K_g(\sigma) &= \frac{3}{2}\lambda(q) - \lambda(q) \\
&= \frac{1}{2}\lambda(q)
\end{aligned}
$$
이다. 단면곡률이 평면에 따르지 않고 차원이 $3$이며 $M$이 연결이므로, [[schur-theorem-on-sectional-curvature|단면곡률에 대한 슈어 정리]]의 (2)에 의해 상수곡률을 갖는다.

**4.** $\{(r, \theta) \in \mathbb{R}^2 : r > 0\}$에 계량 $v_1w_1 + r^4v_2w_2$를 주자. 차원이 $2$이므로 리치 곡률과 스칼라 곡률의 (5)의 (ii)에 의해 모든 점에서 $\operatorname{Ric} = K_g\,g$이다. 곡률의 계산의 (1)에서 $f(r) = r^2$으로 두면 $K_g(r, \theta) = -2/r^2$이고, 이것은 상수가 아니다. 정의역은 연결이므로 3의 가정은 차원만 빼고 모두 성립한다.
:::

:::exercise[곡률과 원의 둘레 견주기]
$0 < b \le \pi$이고 $f : (0, b) \to \mathbb{R}$가 매끄러우며 값이 양수라 하자. $r$이 $0$으로 갈 때 $f(r)$은 $0$으로, $f'(r)$은 $1$로 간다고 하자. $O = \{(r, \theta) \in \mathbb{R}^2 : 0 < r < b\}$에 계량 $g_{(r, \theta)}(v, w) = v_1w_1 + f(r)^2v_2w_2$를 준다.

1. $O$에서 $K_g \ge 1$이면 모든 $r$에서 $f(r) \le \sin r$임을 보여라.
2. 1에서 어떤 $r_1 \in (0, b)$에서 $f(r_1) = \sin r_1$이면 $0 < r < r_1$에서 $K_g(r, \theta) = 1$임을 보여라.
3. $O$에서 $K_g \le 0$이면 모든 $r$에서 $f(r) \ge r$임을 보여라.
:::

:::solution
[[curvature-examples|곡률의 계산]]의 (1)에 의해 $K_g(r, \theta) = -f''(r)/f(r)$이다.

**1.** $f > 0$이므로 $f'' \le -f$이다. $0 < r < b$에서
$$
w(r) = f'(r)\sin r - f(r)\cos r
$$
라 하자. $0 < r < \pi$에서 $\sin r > 0$이므로
$$
\begin{aligned}
w'(r) &= f''(r)\sin r + f(r)\sin r \\
&\le 0
\end{aligned}
$$
이고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $w$는 단조감소이다. $r$이 $0$으로 가면 $w(r)$은 $1 \cdot 0 - 0 \cdot 1 = 0$으로 가므로 $w \le 0$이다. 따라서
$$
\Bigl(\frac{f}{\sin}\Bigr)'(r) = \frac{w(r)}{(\sin r)^2} \le 0
$$
이고 $f/\sin$도 단조감소이다.

$r$이 $0$으로 갈 때 $f(r)/\sin r$의 극한을 구하자. $f(0) = 0$으로 두면 $f$는 $0 \le r < b$에서 연속이므로 [[mean-value-theorem|평균값 정리]]에 의해 $f(r)/r = f'(\xi)$인 $0 < \xi < r$가 있다. $f'(\xi)$는 $1$로 가므로 $f(r)/r$도 $1$로 간다. $\sin$에 같은 논의를 하면 $\sin r/r$도 $1$로 간다. 그러므로 $f(r)/\sin r$은 $1$로 가고, 단조감소이므로 모든 $r$에서 $f(r)/\sin r \le 1$이다.

**2.** $f/\sin$은 단조감소이고 $1$ 이하이며 $r_1$에서 $1$이다. 그러므로 $0 < r \le r_1$에서 늘 $1$이고, $0 < r < r_1$에서 $f(r) = \sin r$이다. 이때 $-f''/f = 1$이다.

**3.** $f'' \ge 0$이므로 $f'$은 단조증가이고, $r$이 $0$으로 갈 때 $1$로 가므로 $f' \ge 1$이다. 따라서 $f(r) - r$의 도함수는 $0$ 이상이고 이 함수는 단조증가이다. $r$이 $0$으로 가면 $f(r) - r$은 $0$으로 가므로 $f(r) \ge r$이다.

$\theta$를 $0$에서 $2\pi$까지 움직인 곡선의 길이는 $2\pi f(r)$이다. 그래서 1과 3은 이 길이가 곡률이 $1$ 이상이면 단위구면에서의 값 $2\pi\sin r$ 이하이고, 곡률이 $0$ 이하이면 평면에서의 값 $2\pi r$ 이상이라는 말이다.
:::

:::exercise[한 점에서 뒤집는 등거리사상과 곡률의 미분]
$(M, g)$가 리만 다양체이고 $F : M \to M$이 리만 등거리사상이라 하자.

1. 모든 $p \in M$과 $x, v, w, z \in T_pM$에서 다음을 보여라.
   $$
   \begin{aligned}
   &d_pF\bigl((\nabla_xR)(v, w)z\bigr) \\
   &= (\nabla_{d_pF(x)}R)(d_pF(v), \\
   &\qquad d_pF(w))\,d_pF(z)
   \end{aligned}
   $$
2. $F(p) = p$이고 모든 $v \in T_pM$에서 $d_pF(v) = -v$이면, 모든 $x, v, w, z \in T_pM$에서 $(\nabla_xR)(v, w)z = 0$임을 보여라.
3. $\mathbb{S}^2 \frown \mathbb{R}^1$에 유도 계량의 곱 계량을 주면 모든 점에서 $(\nabla_xR)(v, w)z = 0$임을 보여라. 이것은 상수곡률을 갖는가?
4. $\mathbb{R}^2$에 계량 $g_x(v, w) = (1 + \lVert x \rVert^2)^{-1}\langle v, w \rangle$를 주자. 2와 같은 $F$가 있는 점 $p$를 모두 구하라.
:::

:::solution
**1.** $p$를 품는 열린집합 $W$와, $p$에서의 값이 $x, v, w, z$인 $X, Y, Z, V \in \mathfrak{X}(W)$를 잡는다. $W^* = F(W)$는 $M$의 열린집합이고, $F$로 옮긴 벡터장을 $X^*, Y^*, Z^*, V^* \in \mathfrak{X}(W^*)$라 하자. 곧 $X^*(F(q)) = d_qF(X(q))$이고 나머지도 같다. [[levi-civita-connection|레비치비타 접속]]의 (5)의 (iii)에 의해 $F$로 옮기는 것은 공변미분과 자리를 바꾸고, [[riemann-curvature-tensor|리만 곡률]]의 (4)의 (iii)에 의해 $R$와도 자리를 바꾼다. 그러므로
$$
\begin{aligned}
&(\nabla_XR)(Y, Z)V \\
&= \nabla_X\bigl(R(Y, Z)V\bigr) - R(\nabla_XY, Z)V \\
&\quad - R(Y, \nabla_XZ)V - R(Y, Z)\nabla_XV
\end{aligned}
$$
의 네 항은 각각 $X^*, Y^*, Z^*, V^*$로 만든 같은 꼴의 항으로 옮겨진다. $F(p)$에서의 값을 보고 [[second-bianchi-identity|비앙키 항등식]]의 (1)을 쓰면 주장을 얻는다.

**2.** 1에서 왼쪽은 $-(\nabla_xR)(v, w)z$이다. 오른쪽은 $(\nabla_{-x}R)(-v, -w)(-z)$이고, 비앙키 항등식의 (1)에 의해 네 자리 각각에 대하여 선형이므로 $(-1)^4(\nabla_xR)(v, w)z = (\nabla_xR)(v, w)z$이다. 따라서 $(\nabla_xR)(v, w)z = 0$이다.

**3.** 점 $q \frown ae_1$에서
$$
\begin{aligned}
&F(y \frown se_1) \\
&= (2\langle q, y \rangle q - y) \frown (2a - s)e_1
\end{aligned}
$$
이라 하자. 앞부분은 $\lVert 2\langle q, y \rangle q - y \rVert = \lVert y \rVert$인 선형사상이므로 직교행렬로 주어지고, $\mathbb{S}^2$의 리만 등거리사상이다. 뒷부분도 $\mathbb{R}^1$의 리만 등거리사상이다. 접벡터 $v \frown w$의 상의 노름의 제곱은 두 부분의 노름의 제곱의 합이므로 $F$는 계량을 보존하고, $F(F(\xi)) = \xi$이므로 매끄러운 미분동형이다. 곧 $F$는 리만 등거리사상이다. $F$는 점 $q \frown ae_1$을 고정하고, $v \in T_q\mathbb{S}^2$이면 $\langle q, v \rangle = 0$이므로 그 점에서의 미분은 $v \frown w$를 $-v \frown (-w)$로 보낸다. 2에 의해 주장이 성립한다.

그러나 [[curvature-examples|곡률의 계산]]의 (5)의 (ii)에 의해 이것은 상수곡률이 아니다. 비앙키 항등식의 (3)에서 본, 상수곡률이면 $R$의 공변미분이 $0$이라는 말의 역은 거짓이다.

**4.** 곡률의 계산의 (2)의 (iv)에서 $h(x) = -\frac{1}{2}\ln(1 + \lVert x \rVert^2)$으로 두어 계산하면 $K_g(x) = 2(1 + \lVert x \rVert^2)^{-1}$이다. [[sectional-curvature|단면곡률]]의 (5)의 (i)에 의해 $R(v, w)z = K_g\,R^0(v, w)z$이므로 비앙키 항등식의 (3)에 의해
$$
(\nabla_yR)(v, w)z = d_xK_g(y)\,R^0(v, w)z
$$
이다($y, v, w, z \in \mathbb{R}^2$). 점 $x \ne 0$에서는 $d_xK_g(x) = -4\lVert x \rVert^2(1 + \lVert x \rVert^2)^{-2} \ne 0$이고, $v = z = e_1$, $w = e_2$이면 $R^0(v, w)z = -g(e_1, e_1)e_2 \ne 0$이다. 따라서 2에 의해 $x \ne 0$에는 그런 $F$가 없다. $x = 0$에서는 $F(y) = -y$가 계량을 보존하는 미분동형이고 $0$을 고정하며 미분이 $-1$배이다. 구하는 점은 $0$뿐이다.
:::

:::exercise[한 방향을 줄인 3차원 구면]
$\mathbb{S}^3 \subseteq \mathbb{R}^4$에서
$$
\begin{aligned}
X_1(x) &= (-x_2, x_1, -x_4, x_3), \\
X_2(x) &= (-x_3, x_4, x_1, -x_2), \\
X_3(x) &= (x_4, x_3, -x_2, -x_1)
\end{aligned}
$$
라 하자. 이들은 표준내적에 대하여 모든 점에서 접공간의 정규직교 기저를 이루는 매끄러운 접벡터장이다. 실수 $\varepsilon > 0$에 대하여
$$
\begin{aligned}
&g_x(v, w) = \langle v, w \rangle \\
&\quad + (\varepsilon^2 - 1)\langle v, X_1(x) \rangle\langle w, X_1(x) \rangle
\end{aligned}
$$
라 하고, $E_1 = \varepsilon^{-1}X_1$, $E_2 = X_2$, $E_3 = X_3$으로 쓴다.

1. $g$가 $\mathbb{S}^3$ 위의 리만 계량이고 $E_1, E_2, E_3$이 $g$에 대하여 모든 점에서 정규직교임을 보여라. 또 $[E_1, E_2] = \frac{2}{\varepsilon}E_3$, $[E_2, E_3] = 2\varepsilon E_1$, $[E_3, E_1] = \frac{2}{\varepsilon}E_2$임을 보여라.
2. 모든 $i$, $j$에서 $\nabla_{E_i}E_j$를 구하라.
3. $K_g(E_1, E_2)$, $K_g(E_1, E_3)$, $K_g(E_2, E_3)$을 구하라.
4. $\operatorname{Ric}$와 $\operatorname{scal}$을 구하라. $0$이 아닌 모든 접벡터 $v$에서 $\operatorname{Ric}(v, v) > 0$이지만 단면곡률이 음수인 평면이 있는 $\varepsilon$의 범위를 구하라.
:::

:::solution
**1.** $v = \sum_i v_iX_i(x)$, $w = \sum_i w_iX_i(x)$이면
$$
g_x(v, w) = \varepsilon^2v_1w_1 + v_2w_2 + v_3w_3
$$
이므로 $g_x$는 내적이고, $E_1, E_2, E_3$은 정규직교이다. $H(x) = I_4 + (\varepsilon^2 - 1)X_1(x)X_1(x)^T$는 성분이 매끄러운 대칭행렬이고 $g_x(v, w) = \langle H(x)v, w \rangle$이므로 [[riemannian-metric|리만 계량]]의 (3)의 (ii)에 의해 $g$는 리만 계량이다.

$X_i$의 식은 $\mathbb{R}^4$의 선형사상이므로 $[X_i, X_j](x) = X_j(X_i(x)) - X_i(X_j(x))$이다. 식에 넣으면
$$
\begin{aligned}
X_2(X_1(x)) &= (x_4, x_3, -x_2, -x_1) \\
&= X_3(x), \\
X_1(X_2(x)) &= (-x_4, -x_3, x_2, x_1) \\
&= -X_3(x)
\end{aligned}
$$
이므로 $[X_1, X_2] = 2X_3$이다. 마찬가지로
$$
\begin{aligned}
X_3(X_2(x)) &= (-x_2, x_1, -x_4, x_3) \\
&= X_1(x), \\
X_2(X_3(x)) &= (x_2, -x_1, x_4, -x_3) \\
&= -X_1(x), \\
X_1(X_3(x)) &= (-x_3, x_4, x_1, -x_2) \\
&= X_2(x), \\
X_3(X_1(x)) &= (x_3, -x_4, -x_1, x_2) \\
&= -X_2(x)
\end{aligned}
$$
이므로 $[X_2, X_3] = 2X_1$, $[X_3, X_1] = 2X_2$이다. 상수배를 옮기면 $E_i$에 대한 세 식을 얻는다.

**2.** $g(E_i, E_j)$는 모두 상수이므로 [[levi-civita-connection|레비치비타 접속]]의 (3)에서 앞의 세 항이 사라지고
$$
\begin{aligned}
&2g(\nabla_{E_i}E_j, E_k) \\
&= g([E_i, E_j], E_k) - g([E_i, E_k], E_j) \\
&\quad - g([E_j, E_k], E_i)
\end{aligned}
$$
이다. 1에 의해 이것은 $i, j, k$가 서로 다를 때만 $0$이 아닐 수 있다. $\beta = \frac{2}{\varepsilon} - \varepsilon$이라 하자. $(i, j, k) = (1, 2, 3)$이면 오른쪽은 $\frac{2}{\varepsilon} + \frac{2}{\varepsilon} - 2\varepsilon = 2\beta$이고, $(2, 3, 1)$이면 $2\varepsilon + \frac{2}{\varepsilon} - \frac{2}{\varepsilon} = 2\varepsilon$이며, $(3, 1, 2)$이면 $\frac{2}{\varepsilon} + 2\varepsilon - \frac{2}{\varepsilon} = 2\varepsilon$이다. 나머지는 $\nabla_{E_j}E_i = \nabla_{E_i}E_j - [E_i, E_j]$로 얻는다. 따라서
$$
\begin{aligned}
\nabla_{E_1}E_2 &= \beta E_3, & \nabla_{E_2}E_1 &= -\varepsilon E_3, \\
\nabla_{E_2}E_3 &= \varepsilon E_1, & \nabla_{E_3}E_2 &= -\varepsilon E_1, \\
\nabla_{E_3}E_1 &= \varepsilon E_2, & \nabla_{E_1}E_3 &= -\beta E_2
\end{aligned}
$$
이고 $\nabla_{E_i}E_i = 0$이다.

**3.** 2의 식을 곡률의 정의에 넣는다.
$$
\begin{aligned}
&R(E_1, E_2)E_2 \\
&= \nabla_{E_1}\nabla_{E_2}E_2 - \nabla_{E_2}\nabla_{E_1}E_2 \\
&\quad - \frac{2}{\varepsilon}\nabla_{E_3}E_2 \\
&= 0 - \beta\varepsilon E_1 + 2E_1 = \varepsilon^2E_1, \\[1ex]
&R(E_1, E_3)E_3 \\
&= \nabla_{E_1}\nabla_{E_3}E_3 - \nabla_{E_3}\nabla_{E_1}E_3 \\
&\quad + \frac{2}{\varepsilon}\nabla_{E_2}E_3 \\
&= 0 - \beta\varepsilon E_1 + 2E_1 = \varepsilon^2E_1, \\[1ex]
&R(E_2, E_3)E_3 \\
&= \nabla_{E_2}\nabla_{E_3}E_3 - \nabla_{E_3}\nabla_{E_2}E_3 \\
&\quad - 2\varepsilon\nabla_{E_1}E_3 \\
&= 0 - \varepsilon^2E_2 + 2\varepsilon\beta E_2 \\
&= (4 - 3\varepsilon^2)E_2
\end{aligned}
$$
여기서 $\beta\varepsilon = 2 - \varepsilon^2$을 썼다. [[sectional-curvature|단면곡률]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
K_g(E_1, E_2) &= K_g(E_1, E_3) = \varepsilon^2, \\
K_g(E_2, E_3) &= 4 - 3\varepsilon^2
\end{aligned}
$$
이다. $\varepsilon = 1$이면 셋 모두 $1$이다.

**4.** $i, j, k$가 서로 다르면 $R(E_i, E_j)E_k = 0$이다. 실제로 2에서
$$
\begin{aligned}
&R(E_1, E_2)E_3 \\
&= \varepsilon\nabla_{E_1}E_1 + \beta\nabla_{E_2}E_2 \\
&\quad - \frac{2}{\varepsilon}\nabla_{E_3}E_3 = 0, \\
&R(E_2, E_3)E_1 \\
&= \varepsilon\nabla_{E_2}E_2 + \varepsilon\nabla_{E_3}E_3 \\
&\quad - 2\varepsilon\nabla_{E_1}E_1 = 0
\end{aligned}
$$
이고, [[curvature-tensor-symmetries|곡률의 대칭]]의 (3)에 의해 $R(E_3, E_1)E_2$도 $0$이다. 앞의 두 자리를 바꾸면 부호만 바뀐다. 그러므로 $j \ne k$일 때 [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]]의 (1)의 합 $\operatorname{Ric}(E_j, E_k) = \sum_i g(R(E_i, E_j)E_k, E_i)$에서 $i \ne j, k$인 항은 $0$이고, $i = j$인 항은 $R(E_j, E_j) = 0$이며, $i = k$인 항은 곡률의 대칭의 (2)에 의해 $0$이다. 대각 성분은 리치 곡률과 스칼라 곡률의 (3)의 (i)에 의해
$$
\begin{aligned}
\operatorname{Ric}(E_1, E_1) &= 2\varepsilon^2, \\
\operatorname{Ric}(E_2, E_2) &= \operatorname{Ric}(E_3, E_3) \\
&= 4 - 2\varepsilon^2
\end{aligned}
$$
이고 $\operatorname{scal} = 2\varepsilon^2 + 2(4 - 2\varepsilon^2) = 8 - 2\varepsilon^2$이다.

$v = \sum_i v_iE_i$이면 $\operatorname{Ric}(v, v) = 2\varepsilon^2v_1^2 + (4 - 2\varepsilon^2)(v_2^2 + v_3^2)$이므로, 이것이 $0$이 아닌 모든 $v$에서 양수인 것은 정확히 $\varepsilon^2 < 2$일 때이다.

음수인 단면곡률을 보자. $\varepsilon^2 > \frac{4}{3}$이면 $K_g(E_2, E_3) < 0$이다. 거꾸로 $\varepsilon^2 \le \frac{4}{3}$이라 하자. 평면 $\sigma$의 단위 법선을 $\nu = \sum_i \nu_iE_i$라 하고 정규직교 기저 $b_1, b_2, b_3 = \nu$를 잡으면, 리치 곡률과 스칼라 곡률의 (3)에 의해
$$
\begin{aligned}
K_g(\sigma) &= \frac{1}{2}\operatorname{scal} - \operatorname{Ric}(\nu, \nu) \\
&= (4 - 3\varepsilon^2)\nu_1^2 \\
&\quad + \varepsilon^2(\nu_2^2 + \nu_3^2)
\end{aligned}
$$
이고, 이것은 $0$ 이상이다. 따라서 구하는 범위는 $\frac{4}{3} < \varepsilon^2 < 2$, 곧 $\frac{2}{\sqrt{3}} < \varepsilon < \sqrt{2}$이다. 리치 곡률이 모두 양수여도 단면곡률까지 모두 양수인 것은 아니다.
:::
