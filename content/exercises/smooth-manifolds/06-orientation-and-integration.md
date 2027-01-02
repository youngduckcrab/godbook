---
written_by: Claude
status: reviewed
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Orientation on manifolds, 10-integration.tex:254–264"
added: 2027-01-02
---

:::exercise[구면 모자의 넓이를 두 가지로]
$\mathbb{S}^2$에 표준 방향을 주고, $\sigma_x(v, w) = \det[x, v, w]$인 $\mathbb{S}^2$의 $2$-형식을 $\sigma$라 하자. $F : \mathbb{R}^2 \to \mathbb{S}^2$은
$$
F(u) = \frac{(2u_1, 2u_2, \lVert u \rVert^2 - 1)}{1 + \lVert u \rVert^2}
$$
이고 $-1 < h < 1$이며 $K_h = \{x \in \mathbb{S}^2 : x_3 \le h\}$이다. $F$가 $\mathbb{R}^2$에서 $\mathbb{S}^2 - \{(0, 0, 1)\}$로 가는 미분동형이고 $F^*\sigma = -4(1 + \lVert u \rVert^2)^{-2}\,du_1 \wedge du_2$인 것은 써도 된다.

1. $\sigma$가 양의 부피형식임을 보이고, 차트 $F^{-1}$의 부호를 구하라.
2. $K_h$가 경계가 있는 다양체임을 보이고, $F$로 옮겨 계산하여 $\int_{K_h} \sigma = 2\pi(1 + h)$임을 보여라.
3. $\mathbb{S}^2 - \{(0, 0, 1)\}$에서
   $$
   \eta = \frac{x_2\,dx_1 - x_1\,dx_2}{1 - x_3}
   $$
   라 하자. $d\eta = \sigma$임을 보이고, 스토크스 정리로 2의 값을 다시 구하라.
:::

:::solution
**1.** 표준 방향은 닫힌 공의 경계의 방향이고 $x$는 점 $x \in \mathbb{S}^2$에서 바깥쪽 벡터이다. 그래서 $(v, w)$가 $T_x\mathbb{S}^2$의 양의 기저인 것은 정확히 $\det[x, v, w] > 0$일 때이고, $\sigma$는 양의 부피형식이다. $F^*\sigma$의 계수가 음수이므로 $F^{-1}$의 좌표 접벡터의 기저에 $\sigma$는 음수를 준다. 곧 부호는 모든 점에서 $-1$이다.

**2.** $g(x) = h - x_3$으로 두면 $K_h = \{g \ge 0\}$이다. $x \in \mathbb{S}^2$에서 $d_xg = 0$이면 $(0, 0, 1)$이 $T_x\mathbb{S}^2$과 수직이므로 $x = (0, 0, \pm 1)$이고 $g(x) = h \mp 1 \ne 0$이다. [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 (6)에 의해 $K_h$는 경계가 있는 $2$차원 다양체이다. $K_h$는 $\mathbb{S}^2$에서 닫혀 있으므로 콤팩트하다.

$F(u)$의 셋째 성분이 $h$ 이하인 것은 $\lVert u \rVert^2(1 - h) \le 1 + h$, 곧 $\lVert u \rVert \le \rho$, $\rho^2 = \frac{1+h}{1-h}$인 것과 같다. $T = [0, \rho] \times [0, 2\pi]$에서
$$
c(r, t) = F(r\cos t, r\sin t)
$$
로 둔다. $c$는 매끄럽고 $c(T) = K_h$이며, $\operatorname{Int} T$에서 단사이고 미분이 동형사상이다. 극좌표의 야코비 행렬식은 $r$이므로
$$
\begin{aligned}
&\sigma(\partial_rc, \partial_tc) \\
&\ = -\frac{4r}{(1 + r^2)^2}
\end{aligned}
$$
이고, $\sigma$가 양의 부피형식이므로 $c$의 부호는 $-1$이다. [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (4)에 의해
$$
\begin{aligned}
\int_{K_h} \sigma &= 2\pi\int_0^{\rho} \frac{4r}{(1 + r^2)^2}\,dr \\
&= 4\pi\Bigl(1 - \frac{1}{1 + \rho^2}\Bigr)
\end{aligned}
$$
이다. $1 + \rho^2 = \frac{2}{1 - h}$이므로 이 값은 $4\pi \cdot \frac{1+h}{2} = 2\pi(1 + h)$이다.

**3.** $F(u) = x$이면 $1 - x_3 = \frac{2}{1 + \lVert u \rVert^2}$이므로 $\frac{x_i}{1 - x_3} = u_i$이다. $s = 1 + \lVert u \rVert^2$이라 하면 $F^*\eta = u_2\,d(2u_1/s) - u_1\,d(2u_2/s)$이고, $d(1/s)$가 든 항은 $2u_2u_1 - 2u_1u_2 = 0$으로 지워지므로
$$
F^*\eta = \frac{2}{s}(u_2\,du_1 - u_1\,du_2)
$$
이다. $ds = 2u_1\,du_1 + 2u_2\,du_2$이므로
$$
\begin{aligned}
&d(F^*\eta) \\
&\ = -\frac{4}{s}\,du_1 \wedge du_2 \\
&\quad + \frac{4\lVert u \rVert^2}{s^2}\,du_1 \wedge du_2 \\
&\ = -\frac{4}{s^2}\,du_1 \wedge du_2 = F^*\sigma
\end{aligned}
$$
이다. $F$가 미분동형이므로 $d\eta = \sigma$이다.

$\operatorname{bdry} K_h$는 $x_3 = h$인 원이다. 바깥쪽 벡터는 $d(-x_3)(v) < 0$, 곧 셋째 성분이 양수인 접벡터이다. $b = \sqrt{1 - h^2}$라 하고
$$
\begin{aligned}
c(t) &= (b\cos t, -b\sin t, h), \\
&\qquad 0 \le t \le 2\pi
\end{aligned}
$$
로 둔다. $t = 0$에서 $x = (b, 0, h)$이고 $\nu = (-h, 0, b)$는 셋째 성분이 양수인 접벡터이며 $c'(0) = (0, -b, 0)$이다.
$$
\begin{aligned}
&\det[x, \nu, c'(0)] \\
&\ = \det\begin{bmatrix} b & -h & 0 \\ 0 & 0 & -b \\ h & b & 0 \end{bmatrix} \\
&\ = b(b^2 + h^2) = b > 0
\end{aligned}
$$
이므로 $c'(0)$은 경계의 방향의 양의 기저이다. $c'(t)$는 $0$이 되지 않으므로 $c$의 부호는 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]]의 (6)에 의해 국소 상수이고, 따라서 모든 $t$에서 $c'(t)$는 양의 기저이다. 따라서 [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (1)에 의해
$$
\begin{aligned}
\int_{K_h} \sigma &= \int_0^{2\pi} \eta(c'(t))\,dt \\
&= \int_0^{2\pi} \frac{b^2\sin^2 t + b^2\cos^2 t}{1 - h}\,dt \\
&= 2\pi\,\frac{1 - h^2}{1 - h} \\
&= 2\pi(1 + h)
\end{aligned}
$$
이다.
:::

:::exercise[곱에 방향을 줄 수 있을 때]
$M$, $N$이 공집합이 아니고 경계가 없는 다양체라 하자.

1. $M \times N$에 방향을 줄 수 있으면 $M$에 방향을 줄 수 있음을 보여라.
2. $M \times N$에 방향을 줄 수 있는 것은 정확히 $M$과 $N$에 모두 방향을 줄 수 있을 때임을 보여라. $N = \emptyset$이면 어떻게 되는가?
3. $n \ge 0$이면 $\mathbb{R}\mathrm{P}^2 \times \mathbb{R}^n$은 $\mathbb{R}^{n+2}$의 어떤 열린집합과도 미분동형이 아님을 보여라.
:::

:::solution
**1.** $m = \dim M$, $n = \dim N$이라 하자. [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]]의 (2)의 (ii)에 의해 $M \times N$에 부피형식 $\Omega$가 있다. $q \in N$과 $q$를 품는 차트 $(V, y)$를 하나 잡고, $M \times V$에서 $y_j$ 방향의 좌표 벡터장을 $Y_j$라 하자. 곧 $Y_j$의 $M$ 쪽 성분은 $0$이고 $N$ 쪽 성분은 $\frac{\partial}{\partial y_j}$이다.
$$
\eta = Y_n \lrcorner \bigl(\cdots (Y_1 \lrcorner \Omega|_{M \times V})\bigr)
$$
은 $M \times V$의 $m$-형식이고($n = 0$이면 $\Omega$ 자신이다), $\iota_q(p) = (p, q)$로 당긴 $\iota_q^*\eta$는 $M$의 $m$-형식이다. $v_1, \dots, v_m$이 $T_pM$의 기저이면
$$
\begin{aligned}
&(\iota_q^*\eta)_p(v_1, \dots, v_m) \\
&\ = \Omega_{(p,q)}\bigl(Y_1, \dots, Y_n, \\
&\qquad d\iota_q(v_1), \dots, d\iota_q(v_m)\bigr)
\end{aligned}
$$
이다. 괄호 안의 벡터들은 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (6)에 의해 $T_{(p,q)}(M \times N)$의 기저이므로 이 값은 $0$이 아니다($m = 0$이면 왼쪽은 점 $p$에서의 값이다). 그래서 $\iota_q^*\eta$는 $M$의 부피형식이고 $M$에 방향을 줄 수 있다.

**2.** $(p, q)$를 $(q, p)$로 보내는 것은 $M \times N$에서 $N \times M$으로 가는 미분동형이고 부피형식은 미분동형으로 당겨도 부피형식이다. 그래서 1을 두 번 쓰면 필요조건을 얻는다. 거꾸로는 추상 다양체의 방향 항목의 (5)이다.

$N = \emptyset$이면 $M \times N = \emptyset$에는 방향을 줄 수 있지만 $M$은 $\mathbb{R}\mathrm{P}^2$처럼 방향을 줄 수 없는 것일 수 있다. 1의 증명에서 공집합이 아니라는 것은 $q$를 잡는 데 쓰였다.

**3.** [[smooth-orientation-double-cover|방향을 모은 두 겹 피복]]의 (6)에 의해 $\mathbb{R}\mathrm{P}^2$에는 방향을 줄 수 없으므로 2에 의해 $\mathbb{R}\mathrm{P}^2 \times \mathbb{R}^n$에도 줄 수 없다. $\mathbb{R}^{n+2}$의 열린집합에는 $dx_1 \wedge \dots \wedge dx_{n+2}$라는 부피형식이 있다. 미분동형이 있으면 이것을 당겨 부피형식을 얻으므로 모순이다.
:::

:::exercise[흐름을 따라 줄지 않는 함수]
$M$이 콤팩트하고 방향이 있으며 경계가 없는 $m$차원 다양체($m \ge 1$)이고 $g$가 리만 계량이라 하자. $X \in \mathfrak{X}(M)$이 $\operatorname{div} X = 0$을 만족하고, $f \in C^\infty(M)$이 모든 점에서 $Xf \ge 0$이라 하자.

1. $Xf = 0$임을 보여라. 곧 $f$는 $X$의 모든 적분곡선 위에서 상수이다.
2. 다음 세 가정 가운데 하나만 빼면 1이 성립하지 않음을 예를 들어 보여라.
   - (가) $\operatorname{div} X = 0$
   - (나) $M$이 콤팩트하다.
   - (다) $\operatorname{bdry} M = \emptyset$
:::

:::solution
**1.** [[riemannian-volume-form|리만 부피형식과 발산 정리]]의 (3)에 의해
$$
\operatorname{div}(fX) = f\operatorname{div} X + Xf = Xf
$$
이고, 경계가 없으므로 같은 항목의 (4)에 의해 $\int_M (Xf)\,dV_g = 0$이다. $Xf \ge 0$이므로 $(Xf)\,dV_g$는 양의 기저에 $0$ 이상의 값을 준다. [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (2)의 (iv)에 의해 $(Xf)\,dV_g = 0$이고, $dV_g$는 어느 점에서도 $0$이 아니므로 $Xf = 0$이다. $\theta_t$가 $X$의 흐름이면 $\frac{d}{dt}f(\theta_t(p)) = (Xf)(\theta_t(p)) = 0$이므로 $f$는 적분곡선 위에서 상수이다.

**2.**

- (가) $\mathbb{S}^2 \subseteq \mathbb{R}^3$에서 $e_3 = (0, 0, 1)$이라 하고 $X_x = e_3 - x_3x$로 둔다. $\langle X_x, x \rangle = x_3 - x_3 = 0$이므로 $X$는 $\mathbb{S}^2$의 벡터장이다. $f(x) = x_3$이면 $Xf = 1 - x_3^2 \ge 0$이고 적도에서 $1$이다. $\mathbb{S}^2$은 콤팩트하고 경계가 없다. 1에 의해 이 $X$의 발산은 $0$이 아니다.
- (나) $M = \mathbb{R}$에 표준 계량을 주고 $X = \frac{d}{dx}$, $f(x) = x$로 둔다. $\operatorname{div} X = 0$이고 $Xf = 1$이다.
- (다) $M = [0, 1]$에서 같은 $X$와 $f$를 쓴다. $M$은 콤팩트하고 $\operatorname{div} X = 0$이며 $Xf = 1$이다.
:::

:::exercise[회전군의 부피와 대각합의 평균]
$G = SO(3)$은 콤팩트한 [[closed-matrix-group|닫힌 행렬군]]이므로 [[closed-subgroups-of-lie-groups|리 군의 닫힌 부분군과 몫]]의 (4)에 의해 콤팩트 리 군이다. [[invariant-forms-on-a-lie-group|리 군의 불변 형식과 마우러–카르탕 방정식]]의 (6)의 $\theta_{ij}$를 $G$로 제한하고 $\omega_0 = \theta_{32} \wedge \theta_{13} \wedge \theta_{21}$로 둔다. 셋째 축과 첫째 축을 중심으로 $t$만큼 돌리는 행렬을
$$
\begin{aligned}
A(t) &= \begin{bmatrix} \cos t & -\sin t & 0 \\ \sin t & \cos t & 0 \\ 0 & 0 & 1 \end{bmatrix}, \\
B(t) &= \begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos t & -\sin t \\ 0 & \sin t & \cos t \end{bmatrix}
\end{aligned}
$$
로 쓰고, $T = [0, 2\pi] \times [0, \pi] \times [0, 2\pi]$에서
$$
c(a, b, d) = A(a)\,B(b)\,A(d)
$$
로 둔다.

1. $c(T) = G$이고 $c$는 $\operatorname{Int} T$에서 단사임을 보여라.
2. $\omega_0$이 왼쪽 불변 부피형식이고, $G$에 $\omega_0$이 정하는 방향을 주면 모든 $f \in C^\infty(G)$에서
   $$
   \int_G f\omega_0 = \int_T (f \circ c)\,\sin b
   $$
   임을 보여라. $f = 1$이면 값은 얼마인가?
3. $\operatorname{tr} P$와 $(\operatorname{tr} P)^2$의 평균, 곧 적분을 $\int_G \omega_0$으로 나눈 값을 구하라.
:::

:::solution
**1.** $e_3 = (0, 0, 1)$이라 하고 $P = c(a, b, d)$로 쓰면
$$
\begin{aligned}
Pe_3 &= A(a)B(b)e_3 \\
&= (\sin a\sin b, \\
&\qquad -\cos a\sin b, \cos b), \\
P^{\mathsf T}e_3 &= A(-d)B(-b)e_3 \\
&= (\sin d\sin b, \\
&\qquad \cos d\sin b, \cos b)
\end{aligned}
$$
이다.

*전사.* $P \in G$라 하자. $Pe_3$은 단위벡터이므로 $Pe_3 = A(a)B(b)e_3$인 $a \in [0, 2\pi]$, $b \in [0, \pi]$가 있다. $Q = (A(a)B(b))^{-1}P$는 $Qe_3 = e_3$인 $SO(3)$의 원소이므로 $e_3$과 수직인 평면을 회전시킨다. 곧 $Q = A(d)$인 $d \in [0, 2\pi]$가 있고 $P = c(a, b, d)$이다.

*단사.* $(a, b, d) \in \operatorname{Int} T$이면 $0 < b < \pi$이므로 $b$는 $Pe_3$의 셋째 성분으로 정해진다. $\sin b > 0$이므로 $(\sin a, \cos a)$는 $Pe_3$으로, $(\sin d, \cos d)$는 $P^{\mathsf T}e_3$으로 정해지고, $0 < a, d < 2\pi$이므로 $a$와 $d$가 정해진다.

**2.** $v$가 $P$에서의 접벡터이면 $\theta_{ij}(v)$는 $P^{-1}v$의 $(i, j)$ 성분이다. $P = A(a)B(b)A(d)$에 대하여 $C = B(b)A(d)$로 쓰면
$$
\begin{aligned}
P^{-1}\partial_aP &= C^{-1}A'(0)\,C, \\
P^{-1}\partial_bP &= A(d)^{-1}B'(0)\,A(d), \\
P^{-1}\partial_dP &= A'(0)
\end{aligned}
$$
이다. 반대칭행렬 $W$에 벡터 $w = (W_{32}, W_{13}, W_{21})$을 대응시키면 $Wx = w \times x$이고, 회전행렬 $Q$에 대하여 $Q^{-1}WQ$에는 $Q^{-1}w$가 대응한다. $A'(0)$에는 $e_3$이, $B'(0)$에는 $e_1$이 대응하므로 $(\theta_{32}, \theta_{13}, \theta_{21})$의 값은
$$
\begin{aligned}
\partial_ac &: A(-d)B(-b)e_3 \\
&\ = (\sin b\sin d, \sin b\cos d, \cos b), \\
\partial_bc &: A(-d)e_1 = (\cos d, -\sin d, 0), \\
\partial_dc &: e_3 = (0, 0, 1)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\omega_0(\partial_ac, \partial_bc, \partial_dc) \\
&\ = \det\begin{bmatrix} \sin b\sin d & \cos d & 0 \\ \sin b\cos d & -\sin d & 0 \\ \cos b & 0 & 1 \end{bmatrix} \\
&\ = -\sin b
\end{aligned}
$$
이다. 불변 형식 항목의 (6)과 (2)에 의해 $\omega_0$은 왼쪽 불변이고, 방금 계산에서 $0$이 아니므로 (1)의 (ii)에 의해 어느 점에서도 $0$이 아니다. $G$의 접공간은 $3 \times 3$ 반대칭행렬의 공간을 옮긴 것이어서 $\dim G = 3$이므로 $\omega_0$은 부피형식이다.

$\operatorname{Int} T$에서 $-\sin b \ne 0$이므로 $dc$는 동형사상이고 $c$의 부호는 $-1$이다. $c$는 매끄럽고 1이 있으므로 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (4)에 의해
$$
\begin{aligned}
\int_G f\omega_0 &= -\int_T (f \circ c)\,(-\sin b) \\
&= \int_T (f \circ c)\,\sin b
\end{aligned}
$$
이다. $f = 1$이면 $2\pi \cdot 2 \cdot 2\pi = 8\pi^2$이다.

**3.** 대각합을 계산하면
$$
\begin{aligned}
&\operatorname{tr} c(a, b, d) \\
&\ = (1 + \cos b)\cos(a + d) + \cos b
\end{aligned}
$$
이다. $a$에 대한 $[0, 2\pi]$ 위의 적분에서 $\cos(a + d)$는 $0$, $\cos^2(a + d)$는 $\pi$가 된다. 그러므로
$$
\begin{aligned}
&\int_G \operatorname{tr} P\,\omega_0 \\
&\ = 4\pi^2\int_0^\pi \cos b\sin b\,db = 0, \\
&\int_G (\operatorname{tr} P)^2\,\omega_0 \\
&\ = 4\pi^2\int_0^\pi \Bigl(\tfrac12(1 + \cos b)^2 \\
&\qquad\qquad + \cos^2 b\Bigr)\sin b\,db \\
&\ = 4\pi^2\int_{-1}^{1} \Bigl(\tfrac12(1 + s)^2 + s^2\Bigr)ds \\
&\ = 4\pi^2\Bigl(\tfrac43 + \tfrac23\Bigr) = 8\pi^2
\end{aligned}
$$
이다. 따라서 $\operatorname{tr} P$의 평균은 $0$, $(\operatorname{tr} P)^2$의 평균은 $1$이다.
:::

:::exercise[원시형식에 따르지 않는 적분]
$M$이 콤팩트하고 방향이 있으며 경계가 없는 $3$차원 다양체라 하자. $\omega = d\alpha$인 $\alpha \in \Omega^1(M)$이 있는 $\omega \in \Omega^2(M)$에 대하여
$$
h(\omega) = \int_M \alpha \wedge \omega
$$
로 둔다.

1. $h(\omega)$는 $d\alpha = \omega$인 $\alpha$를 고르는 데 따르지 않음을 보여라.
2. $F : M \to M$이 미분동형이라 하자. $F$가 방향을 지키면 $h(F^*\omega) = h(\omega)$이고, 뒤집으면 $h(F^*\omega) = -h(\omega)$임을 보여라.
3. $\mathbb{S}^3 \subseteq \mathbb{R}^4$에 표준 방향을 주고
   $$
   \omega = 2(dx_1 \wedge dx_2 + dx_3 \wedge dx_4)
   $$
   를 $\mathbb{S}^3$으로 제한하자. $h(\omega) = 4\pi^2$임을 보이고, 방향을 뒤집으면서 $F^*\omega = \omega$이거나 $F^*\omega = -\omega$인 미분동형 $F : \mathbb{S}^3 \to \mathbb{S}^3$은 없음을 보여라.
:::

:::solution
**1.** $d\alpha' = \omega$이고 $\beta = \alpha' - \alpha$라 하면 $d\beta = 0$이고
$$
\begin{aligned}
d(\beta \wedge \alpha) &= d\beta \wedge \alpha - \beta \wedge d\alpha \\
&= -\beta \wedge \omega
\end{aligned}
$$
이다. [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (2)에 의해 $\int_M \beta \wedge \omega = 0$이므로 $\int_M \alpha' \wedge \omega = \int_M \alpha \wedge \omega$이다.

**2.** $F^*\omega = d(F^*\alpha)$이므로 $h(F^*\omega)$는 정의되고
$$
\begin{aligned}
h(F^*\omega) &= \int_M F^*\alpha \wedge F^*\omega \\
&= \int_M F^*(\alpha \wedge \omega)
\end{aligned}
$$
이다. [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (2)의 (ii)에서 결론을 얻는다.

**3.** $\mathbb{R}^4$에서
$$
\begin{aligned}
\alpha &= x_1\,dx_2 - x_2\,dx_1 \\
&\quad + x_3\,dx_4 - x_4\,dx_3
\end{aligned}
$$
로 두면 $d\alpha = \omega$이고
$$
\begin{aligned}
&\alpha \wedge \omega \\
&\ = 2(x_1\,dx_2 \wedge dx_3 \wedge dx_4 \\
&\qquad - x_2\,dx_1 \wedge dx_3 \wedge dx_4 \\
&\qquad + x_3\,dx_1 \wedge dx_2 \wedge dx_4 \\
&\qquad - x_4\,dx_1 \wedge dx_2 \wedge dx_3)
\end{aligned}
$$
이다. 이것은 [[integration-on-manifolds-examples|다양체 위의 적분의 예]]의 $\omega_3$의 두 배이므로 그 항목의 (1)에 의해 $h(\omega) = 2 \cdot 2\pi^2 = 4\pi^2$이다.

$d(-\alpha) = -\omega$이므로 $h(-\omega) = \int (-\alpha) \wedge (-\omega) = h(\omega)$이다. $F$가 방향을 뒤집고 $F^*\omega = \pm\omega$이면 2에 의해
$$
\begin{aligned}
4\pi^2 &= h(\pm\omega) = h(F^*\omega) \\
&= -h(\omega) = -4\pi^2
\end{aligned}
$$
이 되어 모순이다.
:::

:::exercise[방향이 없어도 함수는 적분할 수 있다]
$M$이 콤팩트하고 경계가 없는 $m$차원 다양체($m \ge 1$)이고 $g$가 리만 계량이라 하자. 방향은 가정하지 않는다. $\pi : \widetilde M \to M$이 [[smooth-orientation-double-cover|방향을 모은 두 겹 피복]]이고 $\widetilde M$에 표준 방향과 계량 $\tilde g = \pi^*g$를 줄 때, $f \in C^\infty(M)$에 대하여
$$
I(f) = \frac12\int_{\widetilde M} (f \circ \pi)\,dV_{\tilde g}
$$
로 둔다.

1. $M$에 방향 $o$가 있으면 $I(f) = \int_M f\,dV_g$임을 보여라.
2. $X \in \mathfrak{X}(M)$이면 $I(\operatorname{div} X) = 0$임을 보여라.
3. $\mathbb{R}\mathrm{P}^2$에, 몫사상 $q : \mathbb{S}^2 \to \mathbb{R}\mathrm{P}^2$으로 당기면 $\mathbb{S}^2$의 표준 계량이 되는 계량을 준다. $I(1)$을 구하고, $f(q(x)) = x_3^2$인 $f$의 $I(f)$를 구하라.
:::

:::solution
**1.** $s_o(p) = (p, o_p)$라 하자. 방향을 모은 두 겹 피복의 (2)에 의해 $s_o(M)$과 $s_{-o}(M)$은 $\widetilde M$의 열린집합이고, 서로소이며 합집합은 $\widetilde M$이다. $\pi$는 그 각각에서 $M$으로 가는 전단사인 국소 미분동형이므로 미분동형이다. 표준 방향의 정의에 의해 $\pi : s_o(M) \to M$은 $M$에 $o$를 주면 방향을 지키고, $\pi : s_{-o}(M) \to M$은 $-o$를 주면 지킨다.

$\pi$는 계량을 지키므로, 방향을 지키는 쪽에서 $\pi^*dV_g = dV_{\tilde g}$이다. 그래서 첫째 조각의 적분은 $\int_M f\,dV_g$이다. 둘째 조각의 적분은 $M$에 $-o$를 주고 계산한 $\int f\,dV_g$이다. 방향을 반대로 바꾸면 $dV_g$의 부호와 적분의 부호가 함께 바뀌므로 이 값도 $o$로 계산한 것과 같다. 둘을 더해 반으로 나누면 $I(f) = \int_M f\,dV_g$이다.

**2.** $\pi$는 국소 미분동형이므로 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (4)의 (iii)에 의해 $X$와 $\pi$-관련인 $\tilde X \in \mathfrak{X}(\widetilde M)$이 있다. $M$의 차트 $(U, x)$에 대하여 $x \circ \pi$를 $\widetilde M$의 차트로 쓰면 $\tilde g$의 행렬과 $\tilde X$의 성분은 $g$의 행렬과 $X$의 성분에 $\pi$를 이은 것이다. [[riemannian-volume-form|리만 부피형식과 발산 정리]]의 (3)의 식에서 $\operatorname{div} \tilde X = (\operatorname{div} X) \circ \pi$이다. $\widetilde M$은 두 겹 피복 항목의 (1)의 (ii)에 의해 콤팩트하고 경계가 없으므로, 발산 정리에 의해
$$
I(\operatorname{div} X) = \frac12\int_{\widetilde M} (\operatorname{div} \tilde X)\,dV_{\tilde g} = 0
$$
이다.

**3.** 대척 사상은 $\mathbb{S}^2$의 방향을 뒤집으므로(두 겹 피복 항목의 (6)), 그 항목의 (4)의 (ii)에서 방향을 지키는 미분동형 $\Phi : \mathbb{S}^2 \to \widetilde{\mathbb{R}\mathrm{P}^2}$이 있고 $\pi \circ \Phi = q$이다. 그러면 $\Phi^*\tilde g = q^*g$는 $\mathbb{S}^2$의 표준 계량이고 $\Phi^*dV_{\tilde g}$는 그 리만 부피형식 $\omega_2$이다. 따라서
$$
I(f) = \frac12\int_{\mathbb{S}^2} (f \circ q)\,\omega_2
$$
이다. [[integration-on-manifolds-examples|다양체 위의 적분의 예]]의 (1)에 의해 $I(1) = \frac12 \cdot 4\pi = 2\pi$이다.

$f \circ q = x_3^2$이면, 좌표 $x_3$과 $x_i$를 바꾸는 $\mathbb{S}^2$의 미분동형은 계량을 지키고 방향을 뒤집으므로 $\omega_2$를 $-\omega_2$로 당긴다. 그래서 $\int x_i^2\,\omega_2$는 $i$에 따르지 않는다. 세 값의 합은 $\int_{\mathbb{S}^2} \omega_2 = 4\pi$이므로 각각 $\frac{4\pi}{3}$이고 $I(f) = \frac{2\pi}{3}$이다.
:::

:::exercise[틀린 주장 셋]
다음 주장이 모두 거짓임을 반례로 보여라.

1. $M$이 공집합이 아니고 콤팩트하며 방향이 있는, 경계가 있는 다양체이면 $M$의 부피형식은 어떤 형식의 외미분도 아니다.
2. $M$이 공집합이 아니고 콤팩트하며 연결이고 방향이 있는 $m$차원 다양체($m \ge 1$)이고, 방향을 뒤집는 미분동형 $F : M \to M$과 $\omega \in \Omega^m(M)$이 $F^*\omega = \omega$를 만족하면 $\omega = 0$이다.
3. 경계가 있는 다양체 $M$의 $\operatorname{bdry} M$이 공집합이 아니고 $\operatorname{bdry} M$에 방향을 줄 수 있으면, $M$에 방향을 줄 수 있다.
:::

:::solution
**1.** 닫힌 원판 $M = \{u \in \mathbb{R}^2 : \lVert u \rVert \le 1\}$에서 $du_1 \wedge du_2 = d(u_1\,du_2)$이다. $M$은 $1 - \lVert u \rVert^2 \ge 0$으로 정해지므로 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 (6)에 의해 경계가 있는 다양체이고, 콤팩트하며 $\mathbb{R}^2$의 표준 방향이 있다. [[integration-on-manifolds-examples|다양체 위의 적분의 예]]의 (2)는 경계가 없다고 가정했다.

**2.** $M = \mathbb{S}^1$, $F(x_1, x_2) = (x_1, -x_2)$라 하고 $\omega_1 = x_1\,dx_2 - x_2\,dx_1$을 $\mathbb{S}^1$로 제한한다. $F^*\omega_1 = -\omega_1$이고 $\omega_1$은 부피형식이므로 $F$는 방향을 뒤집는 미분동형이다. $\omega = x_2\,\omega_1$로 두면
$$
F^*\omega = (-x_2)(-\omega_1) = \omega
$$
이지만 $\omega$는 $(0, 1)$에서 $0$이 아니다. 가정에서 나오는 것은 $\int_M \omega = -\int_M \omega$, 곧 $\int_M \omega = 0$뿐이다.

**3.** 정수 $n$이 $\mathbb{R}^2$에 $n \cdot (x, y) = (x + n, (-1)^ny)$로 작용한다고 하자. 등거리사상의 작용이고 $n \ne 0$이면 점이 $1$ 이상 움직이므로 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (5)와 (1)에 의해 몫다양체 $B$와 국소 미분동형인 몫사상 $q : \mathbb{R}^2 \to B$가 있다.

*경계가 있는 다양체 $M$.* $y^2$은 작용으로 바뀌지 않으므로 $g \circ q = \frac14 - y^2$인 $g \in C^\infty(B)$가 있다. $g = 0$인 점에서는 $y = \pm\frac12$이고 $d(\frac14 - y^2) = -2y\,dy \ne 0$이므로 $dg \ne 0$이다. 차트로 정의한 경계가 있는 다양체의 (6)에 의해 $M = \{g \ge 0\}$은 경계가 있는 $2$차원 다양체이고 $\operatorname{bdry} M = \{g = 0\}$이며, 이것은 공집합이 아니다.

*경계에는 방향을 줄 수 있다.* $dx$도 작용으로 바뀌지 않는다. $q$가 국소 미분동형이므로 $q$의 국소 역으로 당긴 $dx$들은 겹치는 곳에서 같고, $q^*\xi = dx$인 $\xi \in \Omega^1(B)$를 이룬다. $\operatorname{bdry} M$의 접공간은 $\ker dg$이고 $dq$로 $\frac{\partial}{\partial x}$의 배수들에 대응하므로, $\xi$를 $\operatorname{bdry} M$으로 제한한 것은 어느 점에서도 $0$이 아니다. 곧 부피형식이고, [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]]의 (2)에 의해 $\operatorname{bdry} M$에 방향을 줄 수 있다.

*$M$에는 방향을 줄 수 없다.* 방향이 있으면 $M$에 부피형식 $\mu$가 있다. $S = \mathbb{R} \times (-\frac12, \frac12)$에서 $q^*\mu = f\,dx \wedge dy$이고 $f$는 $0$이 되지 않는 매끄러운 함수이다. $\gamma(x, y) = (x + 1, -y)$라 하면 $q \circ \gamma = q$이므로 $\gamma^*(q^*\mu) = q^*\mu$이고, $\gamma^*(dx \wedge dy) = -dx \wedge dy$이므로
$$
f(x + 1, -y) = -f(x, y)
$$
이다. 특히 $f(1, 0) = -f(0, 0)$이므로 [[intermediate-value-theorem|중간값 정리]]에 의해 $f(x, 0) = 0$인 $x \in (0, 1)$이 있어 모순이다.
:::
