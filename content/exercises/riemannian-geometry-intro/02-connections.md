---
written_by: Claude
status: reviewed
sources:
  - ref: bishop-riemannian-geometry
    loc: "6.2 Covariant Differentials, p.36 — 문제 '기울기 벡터장과 헤세 형식'의 2와 같은 식 XYf − (D_X Y)f 와 대칭(출처는 식과 사실만 적는다). 기울기의 존재와 상반공간의 계산은 더한 것이다"
  - ref: bishop-riemannian-geometry
    loc: "3.25 The Interpretation of Torsion and Curvature in Terms of Geodesics, Problem 3.11, p.20 — 문제 '측지선은 같고 평행은 다른 접속'과 관련(출처는 측지선과 비틀림이 접속을 정하고 둘을 따로 줄 수 있다는 일반 명제이고, 여기서는 비틀림만 다른 접속 하나를 계산한다)"
added: 2027-01-01
---

:::exercise[3차원 구면의 세 벡터장]
$\mathbb{S}^3 \subseteq \mathbb{R}^4$에 유도 계량 $g$를 주고, $x \in \mathbb{S}^3$에서
$$
\begin{aligned}
X_1(x) &= (-x_2, x_1, -x_4, x_3), \\
X_2(x) &= (-x_3, x_4, x_1, -x_2), \\
X_3(x) &= (x_4, x_3, -x_2, -x_1)
\end{aligned}
$$
라 하자. $\nabla$는 $g$의 레비치비타 접속이다.

1. $X_1, X_2, X_3$이 $\mathbb{S}^3$ 위의 매끄러운 접벡터장이고 모든 점에서 접공간의 정규직교 기저를 이룸을 보여라.
2. 모든 $i, j \in \{1, 2, 3\}$에서 $\nabla_{X_i}X_j$를 구하고, $\nabla_{X_i}X_j = \frac{1}{2}[X_i, X_j]$임을 보여라.
3. $p \in \mathbb{S}^3$이고 $\gamma(t) = \cos t\,p + \sin t\,X_1(p)$라 하자. $\gamma$를 따라 평행하고 $V(0) = X_2(p)$인 벡터장 $V$를 구하라.
:::

:::solution
세 벡터장의 식은 $\mathbb{R}^4$ 전체에서 선형사상이다. 이 선형사상도 $X_1$, $X_2$, $X_3$으로 쓴다.

**1.** 성분을 곱해 더하면 $\langle x, X_i(x) \rangle = 0$이므로, [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)에 의해 $X_i(x) \in T_x\mathbb{S}^3$이다. $X_i$는 매끄러우므로 접벡터장이다. 또 각 $X_i(x)$의 성분은 $x$의 성분의 차례와 부호를 바꾼 것이므로 $\lVert X_i(x) \rVert = 1$이고,
$$
\begin{aligned}
&\langle X_1(x), X_2(x) \rangle \\
&\ = x_2x_3 + x_1x_4 \\
&\quad - x_4x_1 - x_3x_2 = 0, \\
&\langle X_2(x), X_3(x) \rangle \\
&\ = -x_3x_4 + x_4x_3 \\
&\quad - x_1x_2 + x_2x_1 = 0, \\
&\langle X_1(x), X_3(x) \rangle \\
&\ = -x_2x_4 + x_1x_3 \\
&\quad + x_4x_2 - x_3x_1 = 0
\end{aligned}
$$
이다. 접공간은 $3$차원이므로 셋은 정규직교 기저이다.

**2.** 선형사상의 미분은 자기 자신이므로 [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 (3)에 의해 $(\nabla_{X_i}X_j)(x)$는 $X_j(X_i(x))$를 $T_x\mathbb{S}^3$으로 직교사영한 것이다. 식에 차례로 넣으면
$$
\begin{aligned}
X_2(X_1(x)) &= (x_4, x_3, -x_2, -x_1) \\
&= X_3(x), \\
X_3(X_2(x)) &= (-x_2, x_1, -x_4, x_3) \\
&= X_1(x), \\
X_1(X_3(x)) &= (-x_3, x_4, x_1, -x_2) \\
&= X_2(x)
\end{aligned}
$$
이고, 차례를 바꾸면
$$
\begin{aligned}
X_1(X_2(x)) &= -X_3(x), \\
X_2(X_3(x)) &= -X_1(x), \\
X_3(X_1(x)) &= -X_2(x)
\end{aligned}
$$
이다. 이들은 이미 접벡터이므로 사영해도 그대로이다. 또 $X_i(X_i(x)) = -x$이고 그 사영은 $0$이다. 따라서
$$
\begin{aligned}
\nabla_{X_1}X_2 &= X_3 = -\nabla_{X_2}X_1, \\
\nabla_{X_2}X_3 &= X_1 = -\nabla_{X_3}X_2, \\
\nabla_{X_3}X_1 &= X_2 = -\nabla_{X_1}X_3, \\
\nabla_{X_i}X_i &= 0
\end{aligned}
$$
이다. $\nabla$는 비틀림이 없으므로 $[X_i, X_j] = \nabla_{X_i}X_j - \nabla_{X_j}X_i = 2\nabla_{X_i}X_j$이다. 마지막 등식은 위에서 $\nabla_{X_j}X_i = -\nabla_{X_i}X_j$이기 때문이다.

**3.** $X_1$은 선형이고 $X_1(X_1(p)) = -p$이므로
$$
\begin{aligned}
\gamma'(t) &= -\sin t\,p + \cos t\,X_1(p) \\
&= X_1(\gamma(t))
\end{aligned}
$$
이고, $\gamma$의 값은 $\mathbb{S}^3$에 든다. [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (1)의 (다)와 2에 의해
$$
\begin{aligned}
\nabla_t(X_2 \circ \gamma) &= (\nabla_{X_1}X_2) \circ \gamma \\
&= X_3 \circ \gamma, \\
\nabla_t(X_3 \circ \gamma) &= (\nabla_{X_1}X_3) \circ \gamma \\
&= -X_2 \circ \gamma
\end{aligned}
$$
이다. 매끄러운 함수 $a$, $b$에 대하여 $V = a\,(X_2 \circ \gamma) + b\,(X_3 \circ \gamma)$라 하면
$$
\begin{aligned}
\nabla_tV &= (a' - b)(X_2 \circ \gamma) \\
&\quad + (b' + a)(X_3 \circ \gamma)
\end{aligned}
$$
이다. $a = \cos t$, $b = -\sin t$는 $a' = b$, $b' = -a$, $a(0) = 1$, $b(0) = 0$을 만족한다. [[parallel-transport|평행 운반]]의 (1)에 의해 평행한 벡터장은 처음 값으로 하나만 정해지므로
$$
\begin{aligned}
V(t) &= \cos t\,X_2(\gamma(t)) \\
&\quad - \sin t\,X_3(\gamma(t))
\end{aligned}
$$
이다. $V$는 $X_2$, $X_3$에 대하여 돌아가고, $t = 2\pi$에서 처음 값으로 돌아온다.
:::

:::exercise[원을 따라 도는 각]
$J \subseteq \mathbb{R}$가 열린구간, $f : J \to \mathbb{R}$가 매끄럽고 값이 양수라 하자. $O = \{(r, \theta) \in \mathbb{R}^2 : r \in J\}$에 계량 $g_{(r, \theta)}(v, w) = v_1w_1 + f(r)^2v_2w_2$를 주고, $r_0 \in J$에 대하여 $\gamma(t) = (r_0, t)$($t \in \mathbb{R}$)라 하자. $E_1 = e_1$, $E_2(r, \theta) = f(r)^{-1}e_2$로 쓴다.

1. $a_0$, $b_0$이 실수일 때 $\Pi^\gamma_{0,t}\bigl(a_0E_1 + b_0E_2\bigr)$를 구하라.
2. $f(r) = r$, $f(r) = \frac{1}{2}r$, $f(r) = \sinh r$($r > 0$)일 때, $E_1$, $E_2$의 계수로 적은 $\Pi^\gamma_{0,2\pi}$가 항등사상이 되는 $r_0$을 각각 모두 구하라.
:::

:::solution
**1.** $E_1, E_2$는 모든 점에서 정규직교이다. 좌표 벡터장 $\partial_1 = e_1$, $\partial_2 = e_2$에 대하여 $E_1 = \partial_1$, $E_2 = f(r)^{-1}\partial_2$이고 $\gamma' = \partial_2 \circ \gamma$이다. [[connection-examples|접속과 평행 운반의 예]]의 (2)에 의해
$$
\begin{aligned}
\nabla_{\partial_2}\partial_1 &= \frac{f'(r)}{f(r)}\,\partial_2, \\
\nabla_{\partial_2}\partial_2 &= -f(r)f'(r)\,\partial_1
\end{aligned}
$$
이다. $f(r)^{-1}$은 $\theta$에 따르지 않으므로 $\gamma$를 따라
$$
\begin{aligned}
\nabla_t(E_1 \circ \gamma) &= f'(r_0)\,E_2 \circ \gamma, \\
\nabla_t(E_2 \circ \gamma) &= -f'(r_0)\,E_1 \circ \gamma
\end{aligned}
$$
이다. 여기서 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (1)의 (다)를 썼다. 매끄러운 함수 $a$, $b$에 대하여 $V = a\,(E_1 \circ \gamma) + b\,(E_2 \circ \gamma)$이면
$$
\begin{aligned}
\nabla_tV &= \bigl(a' - f'(r_0)b\bigr)(E_1 \circ \gamma) \\
&\quad + \bigl(b' + f'(r_0)a\bigr)(E_2 \circ \gamma)
\end{aligned}
$$
이다. $\alpha = f'(r_0)t$라 하면
$$
\begin{aligned}
a(t) &= a_0\cos\alpha + b_0\sin\alpha, \\
b(t) &= -a_0\sin\alpha + b_0\cos\alpha
\end{aligned}
$$
가 $a' = f'(r_0)b$, $b' = -f'(r_0)a$, $a(0) = a_0$, $b(0) = b_0$을 만족한다. [[parallel-transport|평행 운반]]의 (1)에 의해 평행한 벡터장은 처음 값으로 정해지므로
$$
\begin{aligned}
&\Pi^\gamma_{0,t}(a_0E_1 + b_0E_2) \\
&= (a_0\cos\alpha + b_0\sin\alpha)E_1 \\
&\quad + (-a_0\sin\alpha + b_0\cos\alpha)E_2
\end{aligned}
$$
이다. 곧 $(E_1, E_2)$의 순서로 각 $-f'(r_0)t$만큼 돌린다.

**2.** 1에 의해 $t = 2\pi$에서 항등사상인 것은 정확히 $\cos(2\pi f'(r_0)) = 1$일 때이고(이때 사인은 $0$이다), [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 정확히 $f'(r_0)$이 정수일 때이다.

- $f(r) = r$이면 $f' = 1$이므로 모든 $r_0 > 0$에서 항등사상이다. 평면의 극좌표로 한 바퀴 돈 것이다.
- $f(r) = \frac{1}{2}r$이면 $f' = \frac{1}{2}$이므로 그런 $r_0$은 없다. 돌아간 각은 $-\pi$이고 $\Pi^\gamma_{0,2\pi}$는 모든 계수의 부호를 바꾼다.
- $f(r) = \sinh r$이면 $f'(r_0) = \cosh r_0$이다. [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (2)에 의해 이것이 정수 $k$인 $r_0 > 0$이 있는 것은 정확히 $k \ge 2$일 때이고, 그 $r_0$은 $\operatorname{arcosh} k$이다. 구하는 값은 $\operatorname{arcosh} 2$, $\operatorname{arcosh} 3$, $\dots$이다.
:::

:::exercise[상수 벡터를 구면에 사영한 벡터장]
$n$이 자연수이고 $\mathbb{S}^n \subseteq \mathbb{R}^{n+1}$에 유도 계량을 주자. $a \in \mathbb{R}^{n+1}$에 대하여 $X_a(p) = a - \langle a, p \rangle p$($p \in \mathbb{S}^n$)라 하자.

1. $X_a$가 $\mathbb{S}^n$ 위의 매끄러운 접벡터장이고, 모든 $p \in \mathbb{S}^n$과 $v \in T_p\mathbb{S}^n$에서 $\nabla_vX_a = -\langle a, p \rangle v$임을 보여라.
2. $b \in \mathbb{R}^{n+1}$일 때 $[X_a, X_b](p)$를 $a$, $b$, $p$로 나타내라.
3. $p \in \mathbb{S}^n$이고 $u \in T_p\mathbb{S}^n$이 단위벡터이며 $\gamma(t) = \cos t\,p + \sin t\,u$($t \in \mathbb{R}$)라 하자. $X_a \circ \gamma$가 $\gamma$를 따라 평행한 것은 정확히 $\langle a, p \rangle = \langle a, u \rangle = 0$일 때이고, 이때 $X_a \circ \gamma$는 상수 $a$임을 보여라.
:::

:::solution
**1.** $\lVert p \rVert = 1$이므로 $\langle p, X_a(p) \rangle = \langle a, p \rangle - \langle a, p \rangle = 0$이고, [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)에 의해 $X_a(p) \in T_p\mathbb{S}^n$이다. 식이 $p$의 다항식이므로 매끄럽다. $v \in T_p\mathbb{S}^n$이면
$$
d_pX_a(v) = -\langle a, v \rangle p - \langle a, p \rangle v
$$
이다. [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 (3)에 의해 $\nabla_vX_a$는 이것을 $T_p\mathbb{S}^n$으로 직교사영한 것이다. $p$는 $T_p\mathbb{S}^n$과 수직이고 $v$는 $T_p\mathbb{S}^n$에 들므로 $\nabla_vX_a = -\langle a, p \rangle v$이다.

**2.** 레비치비타 접속은 비틀림이 없으므로 $p$에서
$$
\begin{aligned}
&[X_a, X_b](p) \\
&= \nabla_{X_a(p)}X_b - \nabla_{X_b(p)}X_a \\
&= -\langle b, p \rangle X_a(p) + \langle a, p \rangle X_b(p) \\
&= \langle a, p \rangle b - \langle b, p \rangle a
\end{aligned}
$$
이다. 마지막 줄에서 $p$의 계수 $\langle b, p \rangle\langle a, p \rangle - \langle a, p \rangle\langle b, p \rangle$는 $0$이다.

**3.** $\lVert \gamma(t) \rVert = 1$이므로 $\gamma$의 값은 $\mathbb{S}^n$에 들고, $\lVert \gamma'(t) \rVert = 1$이다. [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (1)의 (다)와 1에 의해
$$
\begin{aligned}
&\nabla_t(X_a \circ \gamma)(t) = \nabla_{\gamma'(t)}X_a \\
&\quad = -\bigl(\cos t\,\langle a, p \rangle \\
&\qquad + \sin t\,\langle a, u \rangle\bigr)\gamma'(t)
\end{aligned}
$$
이다. $\gamma'(t) \ne 0$이므로 이것이 모든 $t$에서 $0$인 것은 정확히 괄호 안이 모든 $t$에서 $0$일 때이다. $t = 0$과 $t = \pi/2$를 넣으면 $\langle a, p \rangle = \langle a, u \rangle = 0$이고, 거꾸로 이 두 값이 $0$이면 괄호 안은 늘 $0$이다. 이때 $\langle a, \gamma(t) \rangle = 0$이므로 $X_a(\gamma(t)) = a$이다.

$n = 1$이면 $p$, $u$가 $\mathbb{R}^2$의 기저이므로 그런 $a$는 $0$뿐이다.
:::

:::exercise[기울기 벡터장과 헤세 형식]
$(M, g)$가 $m$차원 리만 다양체이고($m$은 자연수) $f : M \to \mathbb{R}$가 매끄럽다고 하자. $\nabla$는 레비치비타 접속이다.

1. 모든 $p \in M$과 $v \in T_pM$에서 $g(\operatorname{grad} f(p), v) = d_pf(v)$인 매끄러운 접벡터장 $\operatorname{grad} f$가 정확히 하나 있음을 보여라.
2. $W$가 $M$의 열린집합이고 $X, Y \in \mathfrak{X}(W)$일 때 $\operatorname{Hess} f(X, Y) = g(\nabla_X\operatorname{grad} f, Y)$로 쓰자. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{Hess} f(X, Y) \\
   &\quad = X(Yf) - (\nabla_XY)f, \\
   &\operatorname{Hess} f(X, Y) \\
   &\quad = \operatorname{Hess} f(Y, X)
   \end{aligned}
   $$
3. 상반공간 $\mathsf{U}^n$에 계량 $g_x(v, w) = x_n^{-2}\langle v, w \rangle$을 주고 $f(x) = \ln x_n$이라 하자. $\operatorname{grad} f$를 구하고, 모든 $x \in \mathsf{U}^n$과 $v \in \mathbb{R}^n$에서 다음을 보여라.
   $$
   \begin{aligned}
   &g(\nabla_v\operatorname{grad} f, v) \\
   &\quad = -|v|_g^2 + \bigl(d_xf(v)\bigr)^2
   \end{aligned}
   $$
:::

:::solution
**1.** $p \in M$이라 하고, $\psi : U \to \mathbb{R}^N$을 상이 $p$를 품는 국소 매개화라 하자. $\psi(U)$의 점 $\psi(u)$에서 접벡터 $\sum_k c_k\partial_k\psi(u)$가 조건을 만족하는 것은 정확히, 기저의 원소 $\partial_j\psi(u)$마다
$$
\sum_{k=1}^{m} g^\psi_{kj}(u)c_k = \partial_j(f \circ \psi)(u)
$$
일 때이다. [[riemannian-metric|리만 계량]]의 (2)의 (i)에 의해 행렬 $G_\psi(u)$는 가역이고 역행렬의 성분 $g_\psi^{kj}$는 매끄럽다. 그러므로 $c_k = \sum_j g_\psi^{kj}(u)\,\partial_j(f \circ \psi)(u)$가 하나뿐인 해이고, $u$에 대하여 매끄럽다. 점마다 값이 하나로 정해지므로 이 값들은 $M$ 전체에서 벡터장 하나를 이루고, 국소 매개화마다 성분이 매끄러우므로 매끄러운 접벡터장이다.

**2.** 정의에 의해 $W$에서 $g(\operatorname{grad} f, Y) = Yf$이다. 접속이 $g$와 맞으므로
$$
\begin{aligned}
&X(Yf) \\
&= g(\nabla_X\operatorname{grad} f, Y) \\
&\quad + g(\operatorname{grad} f, \nabla_XY) \\
&= \operatorname{Hess} f(X, Y) + (\nabla_XY)f
\end{aligned}
$$
이다. 이것이 첫 식이다. 첫 식을 $X$와 $Y$를 바꾼 것과 빼면
$$
\begin{aligned}
&\operatorname{Hess} f(X, Y) - \operatorname{Hess} f(Y, X) \\
&= X(Yf) - Y(Xf) \\
&\quad - (\nabla_XY - \nabla_YX)f
\end{aligned}
$$
이다. 비틀림이 없으므로 괄호 안은 $[X, Y]$이고, [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 (4)에 의해 이 값은 $[X, Y]f - [X, Y]f = 0$이다.

**3.** $d_xf(v) = v_n/x_n$이다. $g_x(x_ne_n, v) = x_n^{-2}x_nv_n = v_n/x_n$이므로 $\operatorname{grad} f(x) = x_ne_n$이다.

[[connection-examples|접속과 평행 운반의 예]]의 (1)의 (i)에서 $j = n$으로 두면 $\Gamma^k_{in}(x) = -x_n^{-1}\delta_{ik}$이다($i = n$일 때도 $-x_n^{-1}(\delta_{nk} + \delta_{nk} - \delta_{kn})$이 되어 맞는다). 따라서 $\nabla_ve_n = -x_n^{-1}v$이고
$$
\begin{aligned}
\nabla_v(x_ne_n) &= v_ne_n + x_n\nabla_ve_n \\
&= v_ne_n - v
\end{aligned}
$$
이다. 그러므로
$$
\begin{aligned}
&g(\nabla_v\operatorname{grad} f, v) \\
&= \frac{v_n^2 - \lVert v \rVert^2}{x_n^2} \\
&= \bigl(d_xf(v)\bigr)^2 - |v|_g^2
\end{aligned}
$$
이다.
:::

:::exercise[유클리드 계량에 함수를 곱할 때의 접속]
$n$이 자연수, $O \subseteq \mathbb{R}^n$이 열린집합, $h : O \to \mathbb{R}$가 매끄럽고 $g_x(v, w) = \exp(2h(x))\langle v, w \rangle$라 하자. $D$는 $O$의 표준 접속이고, $\eta(x) = (\partial_1h(x), \dots, \partial_nh(x))$라 쓴다.

1. $g$의 레비치비타 접속이 다음 식으로 주어짐을 보여라. $W \subseteq O$는 열린집합이고 $X, Y \in \mathfrak{X}(W)$이다.
   $$
   \begin{aligned}
   \nabla_XY &= D_XY + (Xh)Y \\
   &\quad + (Yh)X - \langle X, Y \rangle\,\eta
   \end{aligned}
   $$
2. $O = \mathbb{R}^n - \{0\}$이고 $g_x(v, w) = \lVert x \rVert^{-2}\langle v, w \rangle$이면, $Y(x) = x$가 모든 $v \in \mathbb{R}^n$에서 $\nabla_vY = 0$을 만족함을 보여라.
3. 2에서 $n = 2$이면 $Z(x) = (-x_2, x_1)$도 모든 $v$에서 $\nabla_vZ = 0$을 만족함을 보여라.
:::

:::solution
**1.** 오른쪽을 $\nabla'_XY$라 하자. 이것은 $W$에서 매끄럽고, $W$를 줄이는 것과 자리를 바꾼다. 세 항 $(Xh)Y$, $(Yh)X$, $\langle X, Y \rangle\eta$는 $X$에 대해서도 $Y$에 대해서도 합을 지키고 함수배가 밖으로 나온다. $D$는 [[connection-on-a-manifold|접속]]의 (5)에 의해 접속이므로, $\nabla'$도 접속의 조건 (가)–(다)를 만족한다.

(비틀림) 더한 세 항의 합은 $X$와 $Y$를 바꾸어도 같다. 그러므로 $\nabla'_XY - \nabla'_YX = D_XY - D_YX = [X, Y]$이다.

(계량) $g(\cdot, \cdot) = \exp(2h)\langle \cdot, \cdot \rangle$이고 $\langle \eta, Z \rangle = Zh$이므로 $X, Y, Z \in \mathfrak{X}(W)$에서
$$
\begin{aligned}
&\exp(-2h)\,g(\nabla'_XY, Z) \\
&= \langle D_XY, Z \rangle + (Xh)\langle Y, Z \rangle \\
&\quad + (Yh)\langle X, Z \rangle - (Zh)\langle X, Y \rangle
\end{aligned}
$$
이다. $Y$와 $Z$를 바꾼 식을 더하면 뒤의 두 항은 지워지고
$$
\begin{aligned}
&g(\nabla'_XY, Z) + g(Y, \nabla'_XZ) \\
&= \exp(2h)\bigl(\langle D_XY, Z \rangle + \langle Y, D_XZ \rangle \\
&\quad + 2(Xh)\langle Y, Z \rangle\bigr) \\
&= X\bigl(\exp(2h)\langle Y, Z \rangle\bigr)
\end{aligned}
$$
이다. 오른쪽은 $X(g(Y, Z))$이다. [[levi-civita-connection|레비치비타 접속]]의 (2)에 의해 비틀림이 없고 $g$와 맞는 접속은 하나뿐이므로 $\nabla' = \nabla$이다.

**2.** $h(x) = -\ln\lVert x \rVert$이고 $\eta(x) = -\lVert x \rVert^{-2}x$이다. $v \in \mathbb{R}^n$이면 $D_vY = v$, $d_xh(v) = -\lVert x \rVert^{-2}\langle x, v \rangle$, $d_xh(Y(x)) = -1$이므로 1에 의해
$$
\begin{aligned}
\nabla_vY &= v - \frac{\langle x, v \rangle}{\lVert x \rVert^2}x - v \\
&\quad + \langle v, x \rangle\frac{x}{\lVert x \rVert^2} = 0
\end{aligned}
$$
이다.

**3.** $Z(x) \perp x$이므로 $d_xh(Z(x)) = 0$이다. $D_vZ = Z(v) = (-v_2, v_1)$이고 1에 의해
$$
\begin{aligned}
\nabla_vZ &= Z(v) - \frac{\langle x, v \rangle}{\lVert x \rVert^2}Z(x) \\
&\quad + \frac{\langle v, Z(x) \rangle}{\lVert x \rVert^2}x
\end{aligned}
$$
이다. $x$와 $Z(x)$는 서로 수직이고 길이가 $\lVert x \rVert$이므로
$$
v = \frac{\langle v, x \rangle}{\lVert x \rVert^2}x + \frac{\langle v, Z(x) \rangle}{\lVert x \rVert^2}Z(x)
$$
이다. 선형사상 $Z$를 양쪽에 적용하고 $Z(Z(x)) = -x$를 쓰면
$$
Z(v) = \frac{\langle v, x \rangle}{\lVert x \rVert^2}Z(x) - \frac{\langle v, Z(x) \rangle}{\lVert x \rVert^2}x
$$
이므로 $\nabla_vZ = 0$이다.

두 벡터장은 $g$에 대하여 모든 점에서 정규직교이다. 그래서 이 계량에서는 $n = 2$일 때 모든 곡선을 따른 평행 운반이 $Y$와 $Z$의 계수를 그대로 둔다.
:::

:::exercise[구면과 원 위의 평행한 벡터장]
$(M, g)$가 리만 다양체이고 $Y \in \mathfrak{X}(M)$이 모든 $p \in M$과 $v \in T_pM$에서 $\nabla_vY = 0$을 만족하면 $Y$를 평행한 벡터장이라 하자.

1. $M$이 연결이고 $Y$가 평행한 벡터장이면 $|Y|_g$가 상수임을 보여라.
2. 유도 계량을 준 $\mathbb{S}^2$의 평행한 벡터장은 $0$뿐임을 보여라.
3. 유도 계량을 준 $\mathbb{S}^1$에는 $0$이 아닌 평행한 벡터장이 있음을 보여라.
:::

:::solution
**1.** $f = g(Y, Y)$는 매끄럽고, 접속이 $g$와 맞으므로 $p \in M$, $v \in T_pM$에서 $d_pf(v) = 2g(\nabla_vY, Y(p)) = 0$이다. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (6)에 의해 $f$는 상수이다.

**2.** $Y$가 $\mathbb{S}^2$의 평행한 벡터장이라 하자. [[connection-examples|접속과 평행 운반의 예]]의 (3)에서 $\theta_0 = \pi/3$인 위도선 $\gamma : [0, 2\pi] \to \mathbb{S}^2$를 생각하자. [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (1)의 (다)에 의해 $\nabla_t(Y \circ \gamma) = \nabla_{\gamma'}Y = 0$이므로 $Y \circ \gamma$는 $\gamma$를 따라 평행하다. $p = \gamma(0) = \gamma(2\pi)$라 하면
$$
\begin{aligned}
\Pi^\gamma_{0,2\pi}(Y(p)) &= Y(\gamma(2\pi)) \\
&= Y(p)
\end{aligned}
$$
이다. 한편 $\cos(\pi/3) = \frac{1}{2}$이므로 접속과 평행 운반의 예의 (3)에서 $\alpha = 2\pi \cdot \frac{1}{2} = \pi$이고, $\Pi^\gamma_{0,2\pi}$는 $aS(0) + bT(0)$을 $-aS(2\pi) - bT(2\pi)$로 보낸다. $S(2\pi) = S(0)$, $T(2\pi) = T(0)$이므로 $\Pi^\gamma_{0,2\pi}(Y(p)) = -Y(p)$이다. 따라서 $Y(p) = 0$이다. $\mathbb{S}^2$는 연결이므로 1에 의해 $|Y|_g$는 늘 $0$이고 $Y = 0$이다.

**3.** $Y(p) = (-p_2, p_1)$은 $\mathbb{S}^1$ 위의 매끄러운 접벡터장이고 길이가 $1$이다. $v \in T_p\mathbb{S}^1$이면 $v = cY(p)$인 실수 $c$가 있고, $d_pY(v) = (-v_2, v_1) = c(-p_1, -p_2) = -cp$이다. 이것은 $T_p\mathbb{S}^1$과 수직이므로 [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 (3)에 의해 $\nabla_vY = 0$이다.
:::

:::exercise[측지선은 같고 평행은 다른 접속]
$\mathbb{R}^3$의 유도 계량을 $g$, 표준 접속을 $D$라 하자. $W \subseteq \mathbb{R}^3$이 열린집합이고 $X, Y \in \mathfrak{X}(W)$일 때
$$
\nabla'_XY = D_XY + X \times Y
$$
라 하자. $\times$는 [[cross-product|외적]]이다.

1. $\nabla'$이 $g$와 맞는 접속이지만 $g$의 레비치비타 접속은 아님을 보여라.
2. $I$가 점이 둘 이상인 구간이고 $\gamma : I \to \mathbb{R}^3$과 $V : I \to \mathbb{R}^3$이 매끄럽다고 하자. $\gamma$를 따른 $\nabla'$의 공변미분 $\nabla'_tV$를 구하고, $\nabla'_t\gamma' = 0$인 것은 정확히 $\gamma''= 0$일 때임을 보여라.
3. $\gamma(t) = te_3$($t \in \mathbb{R}$)일 때 $\nabla'_tV = 0$이고 $V(0) = e_1$인 $V$를 구하라.
:::

:::solution
**1.** [[connection-on-a-manifold|접속]]의 (5)에 의해 $D$는 접속이고, [[cross-product|외적]]의 (1)의 (i)에 의해 $X \times Y$는 두 자리 각각에서 합을 지키고 함수배가 밖으로 나온다. 따라서 $\nabla'$은 접속이다.

외적의 (3)에서 $\langle X \times (Y + Z), Y + Z \rangle = 0$을 펼치고 $\langle X \times Y, Y \rangle = \langle X \times Z, Z \rangle = 0$을 쓰면 $\langle X \times Y, Z \rangle + \langle X \times Z, Y \rangle = 0$이다. 그러므로
$$
\begin{aligned}
&\langle \nabla'_XY, Z \rangle + \langle Y, \nabla'_XZ \rangle \\
&= \langle D_XY, Z \rangle + \langle Y, D_XZ \rangle \\
&= X\langle Y, Z \rangle
\end{aligned}
$$
이고 $\nabla'$은 $g$와 맞는다. 그러나 외적의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\nabla'_XY - \nabla'_YX \\
&= [X, Y] + 2\,X \times Y
\end{aligned}
$$
이고, $X = e_1$, $Y = e_2$이면 $2\,X \times Y = 2e_3 \ne 0$이다. $\nabla'$은 비틀림이 없는 접속이 아니므로 레비치비타 접속이 아니다.

**2.** $V = \sum_k V_ke_k$로 쓰자. 상수 벡터장 $e_k$에 대하여 $\nabla'_ve_k = v \times e_k$이므로, [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (1)의 (가)와 (다)에 의해
$$
\begin{aligned}
\nabla'_tV &= \sum_{k=1}^{3} \bigl(V_k'e_k + V_k\,\gamma' \times e_k\bigr) \\
&= V' + \gamma' \times V
\end{aligned}
$$
이다. $V = \gamma'$이면 $\gamma' \times \gamma' = 0$이므로 $\nabla'_t\gamma' = \gamma''$이다. 그래서 $\nabla'_t\gamma' = 0$인 곡선은 $D$에서와 똑같이 일정한 속도로 직선을 따라가는 곡선과 상수 곡선이다.

**3.** 2에 의해 $V' = -e_3 \times V$를 풀면 된다. $e_3 \times e_1 = e_2$, $e_3 \times e_2 = -e_1$, $e_3 \times e_3 = 0$이므로 성분으로는 $V_1' = V_2$, $V_2' = -V_1$, $V_3' = 0$이다. $V(t) = \cos t\,e_1 - \sin t\,e_2$가 이 방정식과 $V(0) = e_1$을 만족한다. 이런 $V$는 하나뿐이다. 차 $Z$가 같은 방정식과 $Z(0) = 0$을 만족하면 $(\lVert Z \rVert^2)' = -2\langle e_3 \times Z, Z \rangle = 0$이므로 $Z = 0$이기 때문이다.

직선을 따라 $2\pi$만큼 가는 동안 $V$는 그 직선을 축으로 한 바퀴 돈다. 표준 접속에서는 평행한 벡터장이 상수이므로, 두 접속은 측지선이 같아도 평행이 다르다.
:::
