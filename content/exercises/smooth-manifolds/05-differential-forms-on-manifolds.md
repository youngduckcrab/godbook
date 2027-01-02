---
written_by: Claude
status: reviewed
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Quotient manifolds, 1-manifolds.tex:556–575; Orientation on manifolds, 10-integration.tex:246–248"
  - ref: cannas-symplectic-geometry
    loc: "Proposition 5.3, p. 60; 1.2 Symplectic Forms, Examples 6, p. 7"
added: 2027-01-02
---

:::exercise[입체사영 차트에서 본 구면의 넓이 형식]
$\mathbb{R}^3$의 $2$-형식
$$
\begin{aligned}
\sigma &= x_1\,dx_2 \wedge dx_3 + x_2\,dx_3 \wedge dx_1 \\
&\quad + x_3\,dx_1 \wedge dx_2
\end{aligned}
$$
를 $\mathbb{S}^2$로 제한한 것도 $\sigma$로 쓴다. $u \in \mathbb{R}^2$에 대하여 $s = 1 + \lVert u \rVert^2$이라 하고
$$
\begin{aligned}
F(u) &= \frac{1}{s}\,(2u_1, 2u_2, \lVert u \rVert^2 - 1), \\
G(u) &= \frac{1}{s}\,(2u_1, 2u_2, 1 - \lVert u \rVert^2)
\end{aligned}
$$
로 정한 매끄러운 사상 $F, G : \mathbb{R}^2 \to \mathbb{S}^2$을 생각한다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   F^*\sigma &= -\frac{4}{s^2}\,du_1 \wedge du_2, \\
   G^*\sigma &= \frac{4}{s^2}\,du_1 \wedge du_2
   \end{aligned}
   $$
2. $u \ne 0$이면 $F(u) = G(\psi(u))$, $\psi(u) = \lVert u \rVert^{-2}u$임을 보이고, 이것으로 1의 두 식이 서로 맞는지 확인하라.
:::

:::solution
**1.** $x \in \mathbb{R}^3$에서 $\sigma_x(v, w) = \det[x, v, w]$이다. 오른쪽을 첫째 열에 대해 전개하면 [[differential-form-on-a-manifold|다양체 위의 미분형식]]의 (1)의 (ii)의 식 $(dx_i \wedge dx_j)(v, w) = v_iw_j - v_jw_i$에서 왼쪽을 얻는다. 그래서 $F^*\sigma = a\,du_1 \wedge du_2$의 계수는
$$
a = \det[F, \partial_1F, \partial_2F]
$$
이다. $N = (2u_1, 2u_2, \lVert u \rVert^2 - 1)$로 두면 $F = s^{-1}N$이고, $\partial_iF$는 $s^{-1}\partial_iN$에 $N$의 배수를 더한 것이다. $N$의 배수는 행렬식에 기여하지 않으므로
$$
\begin{aligned}
a &= s^{-3}\det[N, \partial_1N, \partial_2N] \\
&= s^{-3}\det\begin{bmatrix} 2u_1 & 2 & 0 \\ 2u_2 & 0 & 2 \\ \lVert u \rVert^2 - 1 & 2u_1 & 2u_2 \end{bmatrix} \\
&= s^{-3}\bigl(-8u_1^2 - 8u_2^2 \\
&\qquad\quad + 4(\lVert u \rVert^2 - 1)\bigr) \\
&= s^{-3}(-4s) = -4s^{-2}
\end{aligned}
$$
이다.

$G$는 $F$에 $r(x) = (x_1, x_2, -x_3)$을 이은 것이다. $\sigma_{r(x)}(rv, rw) = \det[rx, rv, rw] = -\det[x, v, w]$이므로 $r^*\sigma = -\sigma$이고, 다양체 위의 미분형식의 (4)의 (ii)에 의해 $G^*\sigma = F^*(r^*\sigma) = -F^*\sigma$이다.

**2.** $v = \psi(u)$이면 $\lVert v \rVert^2 = \lVert u \rVert^{-2}$이므로
$$
\begin{aligned}
\frac{2v_i}{1 + \lVert v \rVert^2} &= \frac{2u_i}{\lVert u \rVert^2 + 1}, \\
\frac{1 - \lVert v \rVert^2}{1 + \lVert v \rVert^2} &= \frac{\lVert u \rVert^2 - 1}{\lVert u \rVert^2 + 1}
\end{aligned}
$$
이고, 이것은 $G(v) = F(u)$라는 뜻이다. 그러므로 $u \ne 0$에서 $F^*\sigma = \psi^*(G^*\sigma)$여야 한다.

$\partial_j\psi_i = \lVert u \rVert^{-4}(\lVert u \rVert^2\delta_{ij} - 2u_iu_j)$이므로
$$
\begin{aligned}
&\det[\partial_j\psi_i] \\
&\ = \lVert u \rVert^{-8}\bigl((u_2^2 - u_1^2)(u_1^2 - u_2^2) \\
&\qquad\qquad - 4u_1^2u_2^2\bigr) \\
&\ = -\lVert u \rVert^{-4}
\end{aligned}
$$
이다. ($\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$이다.) 따라서
$$
\begin{aligned}
\psi^*(G^*\sigma) &= \frac{4}{(1 + \lVert u \rVert^{-2})^2} \\
&\quad \cdot \bigl(-\lVert u \rVert^{-4}\bigr)\,du_1 \wedge du_2 \\
&= -\frac{4}{s^2}\,du_1 \wedge du_2
\end{aligned}
$$
이고 1의 첫째 식과 같다.
:::

:::exercise[두 편미분이 정해진 함수]
실수 $c$에 대하여 $\mathbb{R}^3$의 $1$-형식
$$
\begin{aligned}
\alpha_c &= dz - (z + 2x + y)\,dx \\
&\quad - (z + 2x + y + c)\,dy
\end{aligned}
$$
를 생각한다.

1. $\alpha_c$가 정하는 이차원 접분포가 대합적인 것은 정확히 $c = 1$일 때임을 보여라.
2. $\alpha_1 = e^{x+y}\,df$인 $f \in C^\infty(\mathbb{R}^3)$을 하나 찾아라.
3. 공집합이 아닌 열린집합 $O \subseteq \mathbb{R}^2$ 위의 매끄러운 함수 $h$가
   $$
   \begin{aligned}
   \frac{\partial h}{\partial x} &= h + 2x + y, \\
   \frac{\partial h}{\partial y} &= h + 2x + y + c
   \end{aligned}
   $$
   를 만족하면 $c = 1$임을 보여라. 또 $c = 1$일 때 $\mathbb{R}^2$ 전체에서 정의된 해를 모두 구하라.
:::

:::solution
$w = z + 2x + y$로 쓴다. $\alpha_c = dz - w\,dx - (w + c)\,dy$는 $dz$의 계수가 $1$이므로 어느 점에서도 $0$이 아니다.

**1.** $dw = dz + 2\,dx + dy$이므로
$$
\begin{aligned}
d\alpha_c &= -dw \wedge (dx + dy) \\
&= -dz \wedge (dx + dy) \\
&\quad - dx \wedge dy
\end{aligned}
$$
이다($2\,dx \wedge dy + dy \wedge dx = dx \wedge dy$). 따라서
$$
\begin{aligned}
&\alpha_c \wedge d\alpha_c \\
&\ = -dz \wedge dx \wedge dy \\
&\quad + w\,dx \wedge dz \wedge dy \\
&\quad + (w + c)\,dy \wedge dz \wedge dx \\
&\ = (-1 - w + w + c)\,dx \wedge dy \wedge dz \\
&\ = (c - 1)\,dx \wedge dy \wedge dz
\end{aligned}
$$
이다. [[frobenius-by-forms|형식으로 쓴 프로베니우스 정리]]의 (4)에 의해 대합적인 것은 정확히 $c = 1$일 때이다.

**2.** $f = e^{-(x+y)}(w + 2)$로 두면
$$
\begin{aligned}
df &= e^{-(x+y)}\bigl(dw \\
&\qquad\qquad - (w + 2)(dx + dy)\bigr) \\
&= e^{-(x+y)}\bigl(dz - w\,dx \\
&\qquad\qquad - (w + 1)\,dy\bigr)
\end{aligned}
$$
이므로 $e^{x+y}\,df = \alpha_1$이다.

**3.** $\iota : O \to \mathbb{R}^3$을 $\iota(x, y) = (x, y, h(x, y))$로 둔다. 두 식은 $dh = (w \circ \iota)\,dx + (w \circ \iota + c)\,dy$, 곧 $\iota^*\alpha_c = 0$과 같다. 이때 [[exterior-derivative-on-a-manifold|다양체의 외미분]]의 (3)에 의해 $\iota^*(d\alpha_c) = d(\iota^*\alpha_c) = 0$이다. 한편 1의 식에서
$$
\begin{aligned}
&\iota^*(d\alpha_c) \\
&\ = -dh \wedge (dx + dy) - dx \wedge dy \\
&\ = \bigl(-w \circ \iota + (w \circ \iota + c) - 1\bigr) \\
&\qquad dx \wedge dy \\
&\ = (c - 1)\,dx \wedge dy
\end{aligned}
$$
이다. $O \ne \emptyset$이므로 $c = 1$이다.

$c = 1$이고 $O = \mathbb{R}^2$이면 2에 의해 $\iota^*\alpha_1 = e^{x+y}\,d(f \circ \iota)$이므로, $h$가 해인 것은 정확히 $d(f \circ \iota) = 0$일 때이다. $\mathbb{R}^2$은 연결이므로 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (5)에 의해 이것은 $f \circ \iota = e^{-(x+y)}(h + 2x + y + 2)$가 상수라는 것과 같다. 따라서 해는 정확히
$$
h(x, y) = Ce^{x+y} - 2x - y - 2
$$
들이다($C \in \mathbb{R}$).
:::

:::exercise[모든 벡터장의 리 미분이 0인 형식]
$M$이 다양체이고 $\omega \in \Omega^k(M)$이며 모든 $X \in \mathfrak{X}(M)$에서 $L_X\omega = 0$이라 하자.

1. $k = 0$이면 $\omega$는 국소 상수 함수임을 보여라.
2. $k \ge 1$이면 $\omega = 0$임을 보여라.
3. $M = \mathbb{R}^m$, $m \ge 1$이라 하자. 모든 벡터장 대신 좌표 벡터장 $\frac{\partial}{\partial x_1}, \dots, \frac{\partial}{\partial x_m}$에서만 $L_X\omega = 0$이면 $\omega$는 어떤 형식인가?
:::

:::solution
**1.** $L_X\omega = X\omega$이므로 모든 $X$에서 $d\omega(X) = X\omega = 0$이다. $v \in T_pM$이면 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (5)에 의해 $X_p = v$인 $X$가 있으므로 $d_p\omega(v) = 0$이다. [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (5)에 의해 $\omega$는 국소 상수이다.

**2.** $f \in C^\infty(M)$, $X \in \mathfrak{X}(M)$이면 $fX$도 벡터장이므로 [[cartan-formula|카르탕의 공식]]의 (2)의 (iii)에 의해
$$
\begin{aligned}
0 &= L_{fX}\omega \\
&= f\,L_X\omega + df \wedge (X \lrcorner \omega) \\
&= df \wedge (X \lrcorner \omega)
\end{aligned}
$$
이다.

$\omega_p \ne 0$인 $p$가 있다고 하자. $\omega_p(v_1, \dots, v_k) \ne 0$인 $v_1, \dots, v_k \in T_pM$을 잡으면 이들은 일차독립이다. 그래서 $\xi(v_1) = 1$이고 $j \ge 2$이면 $\xi(v_j) = 0$인 선형사상 $\xi : T_pM \to \mathbb{R}$가 있다. $X_p = v_1$인 $X \in \mathfrak{X}(M)$을 잡는다. 또 $p$를 품는 차트 $(U, x)$에서 $g = \sum_i \xi\bigl(\frac{\partial}{\partial x_i}\big|_p\bigr)x_i$로 두면 $d_pg = \xi$이고, [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (7)의 (ii)에 의해 $p$의 근방에서 $g$와 같은 $f \in C^\infty(M)$이 있다. 이때 $d_pf = \xi$이다.

$\beta = (X \lrcorner \omega)_p$로 쓰고 $\xi \wedge \beta$를 $(v_1, \dots, v_k)$에서 계산하면, $\xi$에 $v_j$, $j \ge 2$가 들어가는 항은 모두 $0$이므로
$$
\begin{aligned}
&(\xi \wedge \beta)(v_1, \dots, v_k) \\
&\ = \xi(v_1)\,\beta(v_2, \dots, v_k) \\
&\ = \omega_p(v_1, v_2, \dots, v_k) \ne 0
\end{aligned}
$$
이다($k = 1$이면 $\beta$는 실수 $\omega_p(v_1)$이다). 이것은 $df \wedge (X \lrcorner \omega) = 0$과 모순이다.

**3.** $\omega = \sum_I \omega_I\,dx_I$이고 $X = \frac{\partial}{\partial x_i}$라 하자. [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]]의 (3)에 의해 $L_X(dx_j) = d(Xx_j) = 0$이므로
$$
L_X\omega = \sum_I \frac{\partial \omega_I}{\partial x_i}\,dx_I
$$
이다. 이것이 모든 $i$에서 $0$인 것은 정확히 모든 계수 $\omega_I$가 상수일 때이다. 그래서 $0 \le k \le m$이면 $0$이 아닌 $\omega$가 있다. 2에서는 $X$에 함수를 곱할 수 있다는 것이 쓰였고, 좌표 벡터장만으로는 그럴 수 없다.
:::

:::exercise[사영에서 온 형식]
$M$이 다양체이고 $\pi : \mathbb{R} \times M \to M$이 사영, $i_0 : M \to \mathbb{R} \times M$이 $i_0(p) = (0, p)$라 하자. $T$를 $\mathbb{R}$ 방향의 좌표 벡터장, 곧 $(t, p)$에서의 값이 곡선 $s \to (t + s, p)$의 $s = 0$에서의 속도인 벡터장이라 하자. $\eta \in \Omega^k(\mathbb{R} \times M)$이다.

1. $\eta = \pi^*\omega$인 $\omega \in \Omega^k(M)$이 있는 것은 정확히
   $$
   T \lrcorner \eta = 0, \qquad T \lrcorner d\eta = 0
   $$
   일 때이고, 그때 $\omega = i_0^*\eta$뿐임을 보여라.
2. 1의 두 조건 가운데 어느 하나도 뺄 수 없음을 $M = \mathbb{R}$에서 예를 들어 보여라.
:::

:::solution
**1.** $\eta = \pi^*\omega$라 하자. $d\pi(T) = 0$이므로 $T$와 $M$의 벡터장 $0$은 $\pi$-관련이다. [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]]의 (1)의 (iv)에 의해
$$
T \lrcorner \pi^*\omega = \pi^*(0 \lrcorner \omega) = 0
$$
이다. $d\eta = \pi^*(d\omega)$이므로 $T \lrcorner d\eta = 0$도 같은 까닭으로 성립한다. 또 $\pi \circ i_0$은 항등사상이므로 $i_0^*\eta = (\pi \circ i_0)^*\omega = \omega$이다.

거꾸로 두 조건을 가정한다. $M$의 차트 $(U, x)$에 대하여 $\mathbb{R} \times U$의 차트 $(t, x)$를 쓰면 $T = \frac{\partial}{\partial t}$이다. $\eta$의 계수 가운데 $dt$를 포함하는 것은 $T$를 첫 자리에 넣은 값이므로 $T \lrcorner \eta = 0$에서 모두 $0$이다. 곧
$$
\eta = \sum_I a_I\,dx_I
$$
이고 $a_I$는 $\mathbb{R} \times x(U)$의 좌표의 함수이다. 한편 [[cartan-formula|카르탕의 공식]]의 (1)에 의해
$$
L_T\eta = T \lrcorner d\eta + d(T \lrcorner \eta) = 0
$$
이고, $L_T(dx_i) = d(Tx_i) = 0$이므로 $L_T\eta = \sum_I \frac{\partial a_I}{\partial t}\,dx_I$이다. 따라서 $\frac{\partial a_I}{\partial t} = 0$이고, $p \in U$를 고정하면 $a_I(t, p)$는 구간 $\mathbb{R}$ 위에서 상수이므로 $a_I(t, p) = a_I(0, p)$이다.

$\omega = i_0^*\eta$로 둔다. $i_0^*(dx_i) = dx_i$이므로 $U$에서 $\omega = \sum_I a_I(0, \cdot)\,dx_I$이고, $\pi^*\omega = \sum_I a_I(0, \cdot)\,dx_I = \eta$가 $\mathbb{R} \times U$에서 성립한다. 차트의 정의역들이 $M$을 덮으므로 $\pi^*\omega = \eta$이다.

**2.** $\mathbb{R} \times \mathbb{R}$의 좌표를 $(t, x)$라 하자.

- $\eta = dt$이면 $d\eta = 0$이므로 둘째 조건은 성립하지만 $T \lrcorner \eta = 1$이다.
- $\eta = t\,dx$이면 $T \lrcorner \eta = 0$이므로 첫째 조건은 성립하지만 $d\eta = dt \wedge dx$이고 $T \lrcorner d\eta = dx \ne 0$이다.

1에 의해 둘 다 $\pi^*\omega$의 꼴이 아니다.
:::

:::exercise[닫힌 형식을 보존하는 두 벡터장]
$M$이 다양체이고 $k \ge 1$, $\omega \in \Omega^k(M)$, $X, Y \in \mathfrak{X}(M)$이며 $L_X\omega = L_Y\omega = 0$이라 하자.

1. $d\omega = 0$이면
   $$
   [X, Y] \lrcorner \omega = d\bigl(X \lrcorner (Y \lrcorner \omega)\bigr)
   $$
   임을 보여라. 특히 $k = 1$이면 $\omega([X, Y]) = 0$이다.
2. $\mathbb{R}^2$에서 $\omega = dx \wedge dy$라 하자. $f \in C^\infty(\mathbb{R}^2)$마다 $X_f \lrcorner \omega = df$인 벡터장 $X_f$가 하나 있음을 보이고
   $$
   \begin{aligned}
   [X_f, X_g] &= X_h, \\
   h &= f_yg_x - f_xg_y
   \end{aligned}
   $$
   임을 보여라. $f = xy$, $g = x^2 + y^2$에서 양변을 직접 계산하여 확인하라. 아래 첨자 $x$, $y$는 편미분이다.
3. $\mathbb{R}^3$의 $\omega = dz - x\,dy$와 두 벡터장 $X = \frac{\partial}{\partial x} + y\frac{\partial}{\partial z}$, $Y = \frac{\partial}{\partial y}$로, $d\omega = 0$이라는 가정을 빼면 1이 성립하지 않음을 보여라.
:::

:::solution
**1.** [[cartan-formula|카르탕의 공식]]의 (1)에서
$$
d(Y \lrcorner \omega) = L_Y\omega - Y \lrcorner d\omega = 0
$$
이다. 카르탕의 공식의 (2)의 (i)과 $L_X\omega = 0$에서 $[X, Y] \lrcorner \omega = L_X(Y \lrcorner \omega)$이고, 여기에 (1)을 한 번 더 쓰면
$$
\begin{aligned}
L_X(Y \lrcorner \omega) &= X \lrcorner d(Y \lrcorner \omega) \\
&\quad + d\bigl(X \lrcorner (Y \lrcorner \omega)\bigr) \\
&= d\bigl(X \lrcorner (Y \lrcorner \omega)\bigr)
\end{aligned}
$$
이다. $k = 1$이면 $Y \lrcorner \omega$는 함수이므로 $X \lrcorner (Y \lrcorner \omega) = 0$이고 $\omega([X, Y]) = 0$이다.

**2.** $X = a\frac{\partial}{\partial x} + b\frac{\partial}{\partial y}$이면 $X \lrcorner (dx \wedge dy) = a\,dy - b\,dx$이므로, 이것이 $df$인 것은 정확히 $a = f_y$, $b = -f_x$일 때이다. 곧
$$
X_f = f_y\frac{\partial}{\partial x} - f_x\frac{\partial}{\partial y}
$$
이다. $d\omega = 0$이고 $L_{X_f}\omega = d(X_f \lrcorner \omega) = d(df) = 0$이므로 1을 쓸 수 있다.
$$
\begin{aligned}
[X_f, X_g] \lrcorner \omega &= d\bigl(X_f \lrcorner dg\bigr) \\
&= d(X_fg) \\
&= d(f_yg_x - f_xg_y)
\end{aligned}
$$
이므로 $[X_f, X_g] = X_h$이다.

$f = xy$, $g = x^2 + y^2$이면
$$
\begin{aligned}
X_f &= x\frac{\partial}{\partial x} - y\frac{\partial}{\partial y}, \\
X_g &= 2y\frac{\partial}{\partial x} - 2x\frac{\partial}{\partial y}
\end{aligned}
$$
이다. 성분으로 쓴 괄호의 식에서
$$
\begin{aligned}
[X_f, X_g]x &= X_f(2y) - X_g(x) \\
&= -2y - 2y = -4y, \\
[X_f, X_g]y &= X_f(-2x) - X_g(-y) \\
&= -2x - 2x = -4x
\end{aligned}
$$
이다. 한편 $h = x \cdot 2x - y \cdot 2y = 2x^2 - 2y^2$이므로 $X_h = -4y\frac{\partial}{\partial x} - 4x\frac{\partial}{\partial y}$이고 둘은 같다.

**3.** [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]]의 (3)에 의해
$$
\begin{aligned}
L_X\omega &= d(Xz) - (Xx)\,dy - x\,d(Xy) \\
&= dy - dy - 0 = 0, \\
L_Y\omega &= d(Yz) - (Yx)\,dy - x\,d(Yy) \\
&= 0
\end{aligned}
$$
이다. 그러나
$$
[X, Y]z = X(0) - Y(y) = -1
$$
이고 $[X, Y]x = [X, Y]y = 0$이므로 $[X, Y] = -\frac{\partial}{\partial z}$이고 $\omega([X, Y]) = -1 \ne 0$이다. $d\omega = -dx \wedge dy$는 $0$이 아니다.
:::

:::exercise[평면의 운동군]
$$
\Phi(t, x, y) = \begin{bmatrix} \cos t & -\sin t & x \\ \sin t & \cos t & y \\ 0 & 0 & 1 \end{bmatrix}
$$
의 꼴인 행렬 전체의 집합 $G \subseteq GL_3(\mathbb{R})$는 [[closed-matrix-group|닫힌 행렬군]]이므로 [[closed-subgroups-of-lie-groups|리 군의 닫힌 부분군과 몫]]의 (4)에 의해 $GL_3(\mathbb{R})$의 부분다양체인 리 군이다. [[invariant-forms-on-a-lie-group|리 군의 불변 형식과 마우러–카르탕 방정식]]의 (6)의 $\theta_{ij}$를 $G$로 제한한 것을 그대로 $\theta_{ij}$로 쓰고
$$
\tau = \theta_{21}, \quad \beta = \theta_{13}, \quad \gamma = \theta_{23}
$$
으로 둔다.

1. $\Phi^*\tau$, $\Phi^*\beta$, $\Phi^*\gamma$를 구하고, $\Phi : \mathbb{R}^3 \to G$가 국소 미분동형임을 보여라.
2. $d\tau = 0$, $d\beta = \tau \wedge \gamma$, $d\gamma = -\tau \wedge \beta$임을 보이고, 닫힌 왼쪽 불변 $1$-형식을 모두 구하라.
3. $0$이 아닌 왼쪽 불변 $1$-형식 $\alpha$가 정하는 이차원 접분포가 대합적인 것은 정확히 $\alpha$가 $\tau$의 배수일 때임을 보여라.
4. 왼쪽 불변 $2$-형식은 모두 닫힌 형식임을 보여라. 또 $\beta \wedge \gamma$는 어떤 $1$-형식의 외미분이지만, 왼쪽 불변인 $1$-형식의 외미분은 아님을 보여라.
:::

:::solution
**1.** $\Phi$의 회전 부분을 $R$, 마지막 열의 위 두 성분을 $b = (x, y)$라 하면 $\Phi^{-1}$의 회전 부분은 $R^{\mathsf T}$이다. $\theta_{ij}$는 행렬 $P^{-1}dP$의 $(i, j)$ 성분이고
$$
\begin{aligned}
R^{\mathsf T}dR &= \begin{bmatrix} 0 & -dt \\ dt & 0 \end{bmatrix}, \\
R^{\mathsf T}db &= \begin{bmatrix} \cos t\,dx + \sin t\,dy \\ -\sin t\,dx + \cos t\,dy \end{bmatrix}
\end{aligned}
$$
이므로
$$
\begin{aligned}
\Phi^*\tau &= dt, \\
\Phi^*\beta &= \cos t\,dx + \sin t\,dy, \\
\Phi^*\gamma &= -\sin t\,dx + \cos t\,dy
\end{aligned}
$$
이다. 세 형식은 $\mathbb{R}^3$의 모든 점에서 일차독립이므로 $d\Phi$는 모든 점에서 단사이다. 한편 $G$ 안의 곡선을 단위행렬에서 미분한 행렬은 마지막 행이 $0$이고, 왼쪽 위의 $2 \times 2$ 부분은 $R^{\mathsf T}R = I$를 미분하면 반대칭이다. 그래서 $\dim G \le 3$이고 $d\Phi$는 동형사상이다. [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (4)에 의해 $\Phi$는 국소 미분동형이다.

**2.** $\Phi$는 전사인 국소 미분동형이므로 $G$의 두 형식은 $\Phi$로 당긴 것이 같으면 같다. $G$에서 $\theta_{11} = \theta_{22} = 0$, $\theta_{12} = -\tau$이고 셋째 행의 $\theta_{3j}$는 $0$이다. 불변 형식 항목의 (6)에 의해
$$
\begin{aligned}
d\tau &= -\theta_{21} \wedge \theta_{11} - \theta_{22} \wedge \theta_{21} \\
&= 0, \\
d\beta &= -\theta_{12} \wedge \theta_{23} = \tau \wedge \gamma, \\
d\gamma &= -\theta_{21} \wedge \theta_{13} = -\tau \wedge \beta
\end{aligned}
$$
이다.

$\tau$, $\beta$, $\gamma$는 왼쪽 불변이고 모든 점에서 일차독립이다. 불변 형식 항목의 (1)의 (ii)에 의해 왼쪽 불변 $1$-형식의 공간은 $3$차원이므로, 그 원소는 $\alpha = a\tau + b\beta + c\gamma$ ($a, b, c \in \mathbb{R}$)이다.
$$
d\alpha = b\,\tau \wedge \gamma - c\,\tau \wedge \beta
$$
이고 $\tau \wedge \gamma$, $\tau \wedge \beta$는 모든 점에서 일차독립이므로, $d\alpha = 0$인 것은 정확히 $b = c = 0$일 때이다. 곧 $\tau$의 배수뿐이다.

**3.** $\alpha = a\tau + b\beta + c\gamma$라 하자. $\tau$가 두 번 나오는 항은 $0$이므로
$$
\begin{aligned}
&\alpha \wedge d\alpha \\
&\ = b^2\,\beta \wedge \tau \wedge \gamma \\
&\quad - c^2\,\gamma \wedge \tau \wedge \beta \\
&\ = -(b^2 + c^2)\,\tau \wedge \beta \wedge \gamma
\end{aligned}
$$
이다. $\tau \wedge \beta \wedge \gamma$는 어느 점에서도 $0$이 아니고, $\alpha \ne 0$은 모든 점에서 $0$이 아니다. 따라서 [[frobenius-by-forms|형식으로 쓴 프로베니우스 정리]]의 (4)에 의해 대합적인 것은 정확히 $b = c = 0$일 때이다.

**4.** 왼쪽 불변 $2$-형식의 공간은 $\operatorname{Alt}^2$의 차원인 $3$차원이고 $\tau \wedge \beta$, $\tau \wedge \gamma$, $\beta \wedge \gamma$가 그 기저이다. 2의 식에서
$$
\begin{aligned}
d(\tau \wedge \beta) &= -\tau \wedge \tau \wedge \gamma = 0, \\
d(\tau \wedge \gamma) &= \tau \wedge \tau \wedge \beta = 0, \\
d(\beta \wedge \gamma) &= \tau \wedge \gamma \wedge \gamma \\
&\quad + \beta \wedge \tau \wedge \beta = 0
\end{aligned}
$$
이다.

$x$, $y$는 행렬의 $(1, 3)$, $(2, 3)$ 성분이므로 $G$ 위의 매끄러운 함수이고, 1에서
$$
\begin{aligned}
\Phi^*(\beta \wedge \gamma) &= (\cos^2 t + \sin^2 t)\,dx \wedge dy \\
&= dx \wedge dy
\end{aligned}
$$
이므로 $\beta \wedge \gamma = dx \wedge dy = d(x\,dy)$이다. 그러나 왼쪽 불변 $1$-형식의 외미분은 2에 의해 $\tau \wedge \gamma$와 $\tau \wedge \beta$의 일차결합이므로 $\beta \wedge \gamma$가 될 수 없다.
:::

:::exercise[부피를 주는 1-형식과 따라다니는 벡터장]
$M$이 $3$차원 다양체이고 $\alpha \in \Omega^1(M)$이며 $\mu = \alpha \wedge d\alpha$가 모든 점에서 $0$이 아니라고 하자.

1. $\alpha(R) = 1$이고 $R \lrcorner d\alpha = 0$인 $R \in \mathfrak{X}(M)$이 꼭 하나 있음을 보여라.
2. $R$의 흐름 $\theta_t$는 모든 $t$에서 $\theta_t^*\alpha = \alpha|_{M_t}$를 만족함을 보여라.
3. $\mathbb{R}^4$의 좌표를 $(x_1, y_1, x_2, y_2)$로 쓰고
   $$
   \begin{aligned}
   \alpha &= x_1\,dy_1 - y_1\,dx_1 \\
   &\quad + x_2\,dy_2 - y_2\,dx_2
   \end{aligned}
   $$
   를 $\mathbb{S}^3$으로 제한한다. 가정이 성립함을 확인하고 $R$와 그 흐름을 구하라.
:::

:::solution
**1.** 두 조건을 만족하는 $R$가 있으면 [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
R \lrcorner \mu &= \alpha(R)\,d\alpha - \alpha \wedge (R \lrcorner d\alpha) \\
&= d\alpha
\end{aligned}
$$
이다. 그래서 먼저 $R \lrcorner \mu = d\alpha$를 푼다. 차트 $(U, x)$에서 $\mu = h\,dx_1 \wedge dx_2 \wedge dx_3$이면 $h$는 $0$이 되지 않고, $R$의 성분이 $R_1$, $R_2$, $R_3$이면
$$
\begin{aligned}
R \lrcorner \mu &= hR_1\,dx_2 \wedge dx_3 \\
&\quad + hR_2\,dx_3 \wedge dx_1 \\
&\quad + hR_3\,dx_1 \wedge dx_2
\end{aligned}
$$
이다. 오른쪽의 세 $2$-형식은 점마다 기저이므로 $R \lrcorner \mu = d\alpha$인 $R$가 $U$에서 꼭 하나 있고 성분이 매끄럽다. 유일하므로 차트마다 얻은 것은 겹치는 곳에서 같고, $M$ 전체의 벡터장 $R$를 이룬다. 앞의 계산에 의해 두 조건을 만족하는 벡터장은 많아야 이것 하나이다.

이 $R$가 두 조건을 만족함을 보인다. 같은 항목의 (1)의 (ii)에 의해
$$
R \lrcorner d\alpha = R \lrcorner (R \lrcorner \mu) = 0
$$
이다. 그러면 $d\alpha = R \lrcorner \mu = \alpha(R)\,d\alpha$이다. $\mu$가 모든 점에서 $0$이 아니므로 $d\alpha$도 그렇고, 따라서 $\alpha(R) = 1$이다.

**2.** [[cartan-formula|카르탕의 공식]]의 (1)에 의해 $L_R\alpha = R \lrcorner d\alpha + d(\alpha(R)) = 0 + d(1) = 0$이다. 벡터장 끼워 넣기 항목의 (5)에서 결론을 얻는다.

**3.** $\mathbb{R}^4$에서 $d\alpha = 2(dx_1 \wedge dy_1 + dx_2 \wedge dy_2)$이다.
$$
\begin{aligned}
Z &= x_1\frac{\partial}{\partial x_1} + y_1\frac{\partial}{\partial y_1} \\
&\quad + x_2\frac{\partial}{\partial x_2} + y_2\frac{\partial}{\partial y_2}, \\
\nu &= dx_1 \wedge dy_1 \wedge dx_2 \wedge dy_2
\end{aligned}
$$
로 두면 $d\alpha \wedge d\alpha = 8\nu$이고 $Z \lrcorner d\alpha = 2\alpha$이다. $2$-형식에서 $Z \lrcorner (d\alpha \wedge d\alpha) = 2(Z \lrcorner d\alpha) \wedge d\alpha$이므로
$$
\begin{aligned}
8\,Z \lrcorner \nu &= 4\,\alpha \wedge d\alpha, \\
\alpha \wedge d\alpha &= 2\,Z \lrcorner \nu
\end{aligned}
$$
이다. $p \in \mathbb{S}^3$이고 $v_1, v_2, v_3$이 $T_p\mathbb{S}^3$의 기저이면 $p$는 이들과 수직이므로 $p, v_1, v_2, v_3$은 $\mathbb{R}^4$의 기저이고
$$
\begin{aligned}
&(\alpha \wedge d\alpha)_p(v_1, v_2, v_3) \\
&\ = 2\det[p, v_1, v_2, v_3] \ne 0
\end{aligned}
$$
이다. 그래서 $\mathbb{S}^3$에서 가정이 성립한다.

$\mathbb{R}^4$의 벡터장
$$
\begin{aligned}
R &= x_1\frac{\partial}{\partial y_1} - y_1\frac{\partial}{\partial x_1} \\
&\quad + x_2\frac{\partial}{\partial y_2} - y_2\frac{\partial}{\partial x_2}
\end{aligned}
$$
는 $r = x_1^2 + y_1^2 + x_2^2 + y_2^2$에 대하여 $Rr = 0$이므로 $\mathbb{S}^3$에 접한다. $\alpha(R) = r$이고
$$
\begin{aligned}
R \lrcorner d\alpha &= -2(x_1\,dx_1 + y_1\,dy_1 \\
&\qquad + x_2\,dx_2 + y_2\,dy_2) \\
&= -dr
\end{aligned}
$$
이다. $\mathbb{S}^3$에서는 $r = 1$이고 $dr$를 제한한 것은 $0$이므로, 벡터장 끼워 넣기 항목의 (1)의 (iv)에 의해 $R|_{\mathbb{S}^3}$이 두 조건을 만족한다. 1에 의해 이것이 구하는 벡터장이다.

$R$의 적분곡선은 $x_j' = -y_j$, $y_j' = x_j$를 만족하므로, 흐름 $\theta_t$는 두 평면의 점 $(x_1, y_1)$과 $(x_2, y_2)$를 모두 각 $t$만큼 돌리는 사상이다.
:::
