---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[실사영직선으로 늘어나는 다항식 벡터장]
$\mathbb{R}\mathrm{P}^1$의 두 차트를 $U = \{[v] : v_2 \ne 0\}$ 위의 $u = v_1/v_2$와 $W = \{[v] : v_1 \ne 0\}$ 위의 $w = v_2/v_1$이라 하자. 실계수 다항식 $P$마다 $U$ 위의 벡터장 $P(u)\frac{\partial}{\partial u}$를 생각한다.

1. $P(u)\frac{\partial}{\partial u}$가 $\mathbb{R}\mathrm{P}^1$의 매끄러운 벡터장의 제한인 것은 정확히 $P$가 $c_0 + c_1u + c_2u^2$의 꼴일 때이고, 그때 그런 벡터장은 하나뿐임을 보여라.
2. $\frac{\partial}{\partial u}$, $u\frac{\partial}{\partial u}$, $u^2\frac{\partial}{\partial u}$를 늘인 벡터장을 $E_0$, $E_1$, $E_2$라 하자. $[E_i, E_j]$를 모두 구하고, 세 벡터장의 흐름을 동차좌표로 적어라.
3. $c_2 \ne 0$이면 $(c_0 + c_1u + c_2u^2)\frac{\partial}{\partial u}$는 $U$ 위의 벡터장으로서 완비가 아님을 보여라.
:::

:::solution
**1.** $U \cap W$에서 $w = 1/u$이므로 [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 (4)에 의해 $\frac{\partial}{\partial u} = -\frac{1}{u^2}\frac{\partial}{\partial w} = -w^2\frac{\partial}{\partial w}$이고
$$
P(u)\frac{\partial}{\partial u} = -w^2P(1/w)\frac{\partial}{\partial w}
$$
이다. $P = c_0 + c_1u + c_2u^2$이면 $-w^2P(1/w) = -(c_0w^2 + c_1w + c_2)$는 $w = 0$에서도 정의되는 다항식이므로, $W$ 위에서 이 식으로 정한 벡터장은 $U \cap W$에서 처음 것과 같고 둘을 붙이면 $\mathbb{R}\mathrm{P}^1$의 매끄러운 벡터장이 된다([[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (1)의 (ii)).

$P$의 차수가 $d \ge 3$이고 최고차항의 계수가 $c_d$이면 $w \to 0$일 때 $w^dP(1/w) \to c_d \ne 0$이므로 $|w^2P(1/w)| = |w|^{2-d}\,|w^dP(1/w)|$는 유계가 아니다. 늘인 벡터장이 있으면 그 $w$에 관한 성분은 $w = 0$에서 연속이므로 모순이다.

$\mathbb{R}\mathrm{P}^1 - U$는 점 $[(1, 0)]$ 하나이고 $U$는 조밀하다. 두 벡터장이 $U$에서 같으면 $w$에 관한 성분이 연속이므로 $w = 0$에서도 같다.

**2.** $U$에서 리 괄호의 성분 공식(도함수로 본 벡터장과 리 괄호의 (3)의 (ii))을 쓰면
$$
\begin{aligned}
[E_0, E_1] &= 1 \cdot 1\,\frac{\partial}{\partial u} = E_0, \\
[E_0, E_2] &= 2u\,\frac{\partial}{\partial u} = 2E_1, \\
[E_1, E_2] &= (u \cdot 2u - u^2 \cdot 1)\frac{\partial}{\partial u} = E_2
\end{aligned}
$$
이고, 양변이 모두 $\mathbb{R}\mathrm{P}^1$의 벡터장이므로 1의 유일성에 의해 $\mathbb{R}\mathrm{P}^1$ 전체에서 성립한다. 나머지는 $[E_i, E_i] = 0$과 $[E_j, E_i] = -[E_i, E_j]$이다.

흐름은 차례로
$$
\begin{aligned}
\theta^0_t([v]) &= [(v_1 + tv_2, v_2)], \\
\theta^1_t([v]) &= [(e^tv_1, v_2)], \\
\theta^2_t([v]) &= [(v_1, v_2 - tv_1)]
\end{aligned}
$$
이다. 오른쪽은 가역행렬로 $v$를 옮긴 것이므로 모든 $t$에서 정의되고, $(t, v)$의 매끄러운 사상으로 $t$의 매끄러운 곡선을 준다. 속도를 확인하자.

- $\theta^0$: $v_2 \ne 0$이면 $u$좌표가 $u + t$이므로 속도는 $\frac{\partial}{\partial u}$이다. $v_2 = 0$이면 움직이지 않는 점이고, 1에서 $E_0 = -w^2\frac{\partial}{\partial w}$의 $w = 0$에서의 값은 $0$이다.
- $\theta^1$: $v_2 \ne 0$이면 $u$좌표가 $e^tu$이므로 속도는 그 점에서 $u\frac{\partial}{\partial u}$이다. $v_2 = 0$이면 움직이지 않고, $E_1 = -w\frac{\partial}{\partial w}$의 값은 $0$이다.
- $\theta^2$: $v_1 \ne 0$이면 $w$좌표가 $w - t$이므로 속도는 $-\frac{\partial}{\partial w} = E_2$이다. $v_1 = 0$이면 움직이지 않고, $E_2 = u^2\frac{\partial}{\partial u}$의 $u = 0$에서의 값은 $0$이다.

따라서 $t$에서의 값이 위와 같은 곡선은 모두 적분곡선이고, [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (1)의 유일성에 의해 위의 식이 흐름이다.

**3.** 늘인 벡터장을 $X$라 하고 $z = [(1, 0)]$이라 하자. 1에 의해 $X_z = -c_2\frac{\partial}{\partial w}\big|_z \ne 0$이다. $c : (-\varepsilon, \varepsilon) \to W$를 $c(0) = z$인 $X$의 적분곡선이라 하면 $w \circ c$의 $0$에서의 도함수는 $-c_2 \ne 0$이므로, $\varepsilon$을 줄여 $t \ne 0$이면 $c(t) \ne z$, 곧 $c(t) \in U$라 해도 된다. $t_0 = -\varepsilon/2$로 둔다.

$X|_U$가 완비라 하면 $c(t_0)$에서 출발하는 $X|_U$의 적분곡선 $b : \mathbb{R} \to U$가 있다. $b$는 $X$의 적분곡선이기도 하므로 벡터장의 흐름의 (1)에 의해 $b(t) = c(t_0 + t)$가 $t_0 + t \in (-\varepsilon, \varepsilon)$에서 성립한다. $t = -t_0$으로 두면 $b(-t_0) = c(0) = z \notin U$이므로 모순이다.
:::

:::exercise[시각에 따라 빠르기가 바뀌는 흐름]
$Y$, $Z$가 다양체 $M$의 완비인 벡터장이고 그 흐름이 $\theta$, $\eta$라 하자. $I$가 열린구간이고 $a, b : I \to \mathbb{R}$가 매끄러우며 $A' = a$, $B' = b$라 하자.

1. 시간에 따르는 벡터장 $X_t = a(t)Y$의 $\varphi_{t,s}$가 $\theta_{A(t) - A(s)}$임을 보여라.
2. $[Y, Z] = 0$이면 $X_t = a(t)Y + b(t)Z$의 $\varphi_{t,s}$가 $\theta_{A(t) - A(s)} \circ \eta_{B(t) - B(s)}$임을 보여라.
3. $M = \mathbb{R}^2$, $I = \mathbb{R}$, $X_t = \frac{\partial}{\partial x} + tx\frac{\partial}{\partial y}$일 때 $\varphi_{t,0}$을 구하고, 2의 식도, 두 흐름의 순서를 바꾼 식도 $t \ne 0$이면 $\varphi_{t,0}$과 다름을 보여라.
:::

:::solution
**1.** 2에서 $Z = 0$, $b = 0$, $B = 0$으로 두면 된다($[Y, 0] = 0$이고 $0$의 흐름은 항등사상이다).

**2.** [[commuting-flows|교환하는 흐름]]의 (5)에 의해 $\Phi((\alpha, \beta), q) = \theta_\alpha(\eta_\beta(q))$는 $\mathbb{R}^2 \times M$에서 정의된 매끄러운 사상이고, 그 항목의 (4)에 의해 $\alpha$만 움직일 때의 속도는 $Y_{\Phi}$, $\beta$만 움직일 때의 속도는 $Z_{\Phi}$이다. (작은 범위에서 말한 (4)는, $\Phi$가 작용이므로 $\Phi((\alpha_0 + \alpha, \beta_0 + \beta), q) = \Phi((\alpha, \beta), \Phi((\alpha_0, \beta_0), q))$를 통해 모든 $(\alpha_0, \beta_0)$에서 쓸 수 있다.)

$s \in I$, $p \in M$을 정하고 $c(t) = \Phi((A(t) - A(s), B(t) - B(s)), p)$로 둔다. [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (1)과 (6)에 의해
$$
\begin{aligned}
c'(t) &= a(t)Y_{c(t)} + b(t)Z_{c(t)} \\
&= X_t(c(t))
\end{aligned}
$$
이고 $c(s) = p$이다. $c$는 $I$ 전체에서 정의된 해이므로 [[isotopy-and-time-dependent-fields|시간에 따르는 벡터장과 등위이동]]의 (1)에 의해 $J_{s,p} = I$이고 $\varphi_{t,s}(p) = c(t)$이다.

**3.** $(x(t), y(t))$가 $(x_0, y_0)$에서 시각 $0$에 출발하는 해이면 $x' = 1$이므로 $x(t) = x_0 + t$이고, $y' = t(x_0 + t)$이므로 $y(t) = y_0 + \frac{t^2}{2}x_0 + \frac{t^3}{3}$이다. 곧
$$
\begin{aligned}
&\varphi_{t,0}(x, y) \\
&\quad = \Bigl(x + t,\ y + \frac{t^2}{2}x + \frac{t^3}{3}\Bigr)
\end{aligned}
$$
이다. $Y = \frac{\partial}{\partial x}$, $Z = x\frac{\partial}{\partial y}$, $a = 1$, $b(t) = t$이고 $A(t) = t$, $B(t) = t^2/2$로 잡는다. $\theta_r(x, y) = (x + r, y)$, $\eta_r(x, y) = (x, y + rx)$는 완비이고
$$
\begin{aligned}
&\theta_{A(t)}(\eta_{B(t)}(x, y)) \\
&\quad = \Bigl(x + t,\ y + \frac{t^2}{2}x\Bigr), \\
&\eta_{B(t)}(\theta_{A(t)}(x, y)) \\
&\quad = \Bigl(x + t,\ y + \frac{t^2}{2}x + \frac{t^3}{2}\Bigr)
\end{aligned}
$$
이다. 둘째 성분의 마지막 항이 차례로 $\frac{t^3}{3}$, $0$, $\frac{t^3}{2}$이므로 $t \ne 0$이면 셋은 서로 다르다. $[Y, Z] = \frac{\partial}{\partial y} \ne 0$이어서 2의 가정이 성립하지 않는 예이다.
:::

:::exercise[늘이기와 교환하는 벡터장]
$n$이 자연수이고 $E = \sum_{i=1}^n x_i\frac{\partial}{\partial x_i} \in \mathfrak{X}(\mathbb{R}^n)$이라 하자. $n \times n$ 행렬 $A$에 대하여 $p$에서의 값이 $Ap$인 $\mathbb{R}^n$의 벡터장을 $X^A$로 쓴다.

1. $[X^A, X^B] = X^{BA - AB}$임을 보여라.
2. $X \in \mathfrak{X}(\mathbb{R}^n)$이 $[E, X] = 0$을 만족하는 것은 정확히 $X = X^A$인 행렬 $A$가 있을 때임을 보여라.
3. $n = 2$이고 $R = -x_2\frac{\partial}{\partial x_1} + x_1\frac{\partial}{\partial x_2}$라 하자. $[E, X] = [R, X] = 0$인 $X \in \mathfrak{X}(\mathbb{R}^2)$을 모두 구하라.
4. 2에서 $\mathbb{R}^n$을 $\mathbb{R}^n - \{0\}$으로 바꾸면 결론이 성립하지 않음을 보여라.
:::

:::solution
**1.** $X^A$의 $k$번째 성분은 $\xi_k = \sum_j a_{k,j}x_j$이고 $\frac{\partial \xi_k}{\partial x_i} = a_{k,i}$이다. $X^B$도 같으므로 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (3)의 (ii)에 의해 $[X^A, X^B]$의 $p$에서의 $k$번째 성분은
$$
\begin{aligned}
&\sum_i \bigl((Ap)_ib_{k,i} - (Bp)_ia_{k,i}\bigr) \\
&\quad = (BAp)_k - (ABp)_k
\end{aligned}
$$
이다.

**2.** $E = X^{I_n}$이므로 1에 의해 $[E, X^A] = X^{A - A} = 0$이다.

거꾸로 $[E, X] = 0$이라 하고 $X$를 매끄러운 사상 $X : \mathbb{R}^n \to \mathbb{R}^n$으로 보자. $E$의 흐름은 $\theta_t(p) = e^tp$이고 완비이며 $d_p\theta_t$는 $e^t$을 곱하는 사상이다. [[lie-derivative-of-a-vector-field|벡터장의 리 미분]]의 (3)에 의해 모든 $t$와 $p$에서 $X(e^tp) = e^tX(p)$이다. 곧 모든 $r > 0$에서
$$
X(rp) = rX(p)
$$
이다. $r \to 0$으로 보내면 $X(0) = 0$이다. $X$는 $0$에서 미분가능하므로
$$
\begin{aligned}
DX(0)p &= \lim_{r \to 0,\, r > 0} \frac{X(rp) - X(0)}{r} \\
&= X(p)
\end{aligned}
$$
이다. $DX(0)$의 행렬을 $A$라 하면 $X = X^A$이다.

**3.** 2에 의해 $X = X^A$이다. $R = X^J$, $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이므로 1에 의해 $[R, X] = 0$인 것은 정확히 $AJ = JA$일 때이다. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면
$$
\begin{aligned}
AJ &= \begin{pmatrix} b & -a \\ d & -c \end{pmatrix}, \\
JA &= \begin{pmatrix} -c & -d \\ a & b \end{pmatrix}
\end{aligned}
$$
이므로 이것은 $a = d$, $b = -c$와 같다. 따라서 답은 정확히 $X = aE + cR$, $a, c \in \mathbb{R}$이다.

**4.** $\mathbb{R}^n - \{0\}$에서 $X = \lVert x \rVert\frac{\partial}{\partial x_1}$은 매끄럽다. $E\lVert x \rVert = \sum_i x_i \cdot x_i/\lVert x \rVert = \lVert x \rVert$이고 성분 공식에서 $\bigl[E, \frac{\partial}{\partial x_1}\bigr] = -\frac{\partial}{\partial x_1}$이므로, 도함수로 본 벡터장과 리 괄호의 (3)의 (i)에 의해
$$
\begin{aligned}
[E, X] &= (E\lVert x \rVert)\frac{\partial}{\partial x_1} \\
&\quad + \lVert x \rVert\Bigl[E, \frac{\partial}{\partial x_1}\Bigr] \\
&= 0
\end{aligned}
$$
이다. $X = X^A$이면 $X(-p) = -X(p)$이어야 하는데 $X(-p) = X(p) \ne 0$이므로 그런 $A$는 없다. 2의 증명에서 $X(0)$과 $DX(0)$을 쓴 곳이 여기서는 없다.
:::

:::exercise[양의 함수를 곱해 완비로 만들기]
$M$이 다양체이고 $X \in \mathfrak{X}(M)$이라 하자. $h \in C^\infty(M)$이 모든 점에서 $h \ge 1$이고, 모든 실수 $c$에서 $\{p \in M : h(p) \le c\}$가 콤팩트하다고 하자.

1. 어떤 실수 $C \ge 0$이 있어 모든 점에서 $|Xh| \le Ch$이면 $X$는 완비임을 보여라.
2. 모든 $X \in \mathfrak{X}(M)$에 대하여, 모든 점에서 $f > 0$이고 $fX$가 완비인 $f \in C^\infty(M)$이 있음을 보여라.
3. 1의 가정을 $|Xh| \le Ch^2$으로 바꾸면 결론이 성립하지 않음을 보여라.
:::

:::solution
**1.** $p \in M$의 최대 적분곡선을 $\theta_p : J_p \to M$이라 하고 $J_p$가 위로 유계라 하자. $\beta = \sup J_p > 0$이다. $u(t) = h(\theta_p(t))$로 두면 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (2)에 의해 $u'(t) = (Xh)(\theta_p(t)) \le Cu(t)$이다. 따라서
$$
\begin{aligned}
&\frac{d}{dt}\bigl(e^{-Ct}u(t)\bigr) \\
&\quad = e^{-Ct}(u'(t) - Cu(t)) \le 0
\end{aligned}
$$
이고, $0 \le t < \beta$이면 $u(t) \le e^{Ct}u(0) \le e^{C\beta}h(p)$이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)). 곧 $0 \le t$인 모든 $t \in J_p$에서 $\theta_p(t)$는 콤팩트 집합 $K = \{q : h(q) \le e^{C\beta}h(p)\}$에 든다. 그러나 벡터장의 흐름의 (4)에 의해 $\beta$에 가까운 $t$에서는 $\theta_p(t) \notin K$이므로 모순이다.

$J_p$가 아래로 유계일 때는 $-X$를 생각한다. $|(-X)h| = |Xh| \le Ch$이고, 벡터장의 흐름의 (3)에 의해 $-X$의 $p$에서의 최대 구간은 $\{t : -t \in J_p\}$로 위로 유계이므로 앞의 경우와 같이 모순이다. 따라서 모든 $p$에서 $J_p = \mathbb{R}$이다.

**2.** [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (5)가 문제의 조건을 만족하는 $h$를 준다.
$$
f = \frac{1}{1 + (Xh)^2}
$$
로 두면 $f$는 매끄럽고 양수이다. 모든 실수 $s$에서 $2|s| \le 1 + s^2$이므로
$$
\begin{aligned}
|(fX)h| &= \frac{|Xh|}{1 + (Xh)^2} \\
&\le \frac12 \le \frac12h
\end{aligned}
$$
이다. 1을 벡터장 $fX$와 $C = \frac12$에 쓰면 $fX$는 완비이다.

**3.** $M = \mathbb{R}$, $X = x^2\frac{\partial}{\partial x}$, $h = 1 + x^2$이라 하자. $\{h \le c\}$는 닫혀 있고 유계이므로 콤팩트하다. $|Xh| = 2|x|^3$이고 $|x| \le 1$이면 $|x|^3 \le 1 \le h^2$, $|x| \ge 1$이면 $|x|^3 \le x^4 \le h^2$이므로 $|Xh| \le 2h^2$이다. $c(t) = 1/(1 - t)$는 $c(0) = 1$인 $(-\infty, 1)$ 위의 적분곡선이고 $t \to 1$일 때 유계가 아니다. 최대 구간이 $1$을 품으면 그 위의 적분곡선은 연속이고 $t < 1$에서 $c$와 같으므로 $1$의 근방에서 유계이어야 해 모순이다. 따라서 $X$는 완비가 아니다.
:::

:::exercise[벡터장을 따른 미분방정식]
$M$이 $m$차원 다양체이고 $X \in \mathfrak{X}(M)$, $g \in C^\infty(M)$이라 하자. 함수 $u$에 대한 방정식 $Xu = g$를 생각한다.

1. $X_p \ne 0$이고 $S$가 $p$를 품는 $m - 1$차원 부분다양체이며 $X_p \notin T_pS$라 하자. 모든 $u_0 \in C^\infty(S)$에 대하여, $p$의 열린 근방 $U$와 $U$에서 $Xu = g$이고 $S \cap U$에서 $u = u_0$인 $u \in C^\infty(U)$가 있음을 보여라. $U$를 알맞게 잡으면 이런 $u$는 하나뿐임도 보여라.
2. $X_p = 0$이고 $g(p) \ne 0$이면 $p$의 어떤 열린 근방에도 해가 없음을 보여라.
3. $M$이 공집합이 아닌 콤팩트 다양체이고 모든 점에서 $g > 0$이면, $X$가 어느 점에서도 $0$이 아니어도 $M$ 전체에서 정의된 매끄러운 해는 없음을 보여라.
:::

:::solution
**1.** $X_p \ne 0$이고 $X_p \notin T_pS$이므로 $X_p$가 생성하는 직선과 $T_pS$의 교집합은 $\{0\}$이다. [[straightening-vector-fields|벡터장 곧게 펴기]]의 (3)을 $k = 1$로 쓰면 $x(p) = 0$이고 $U$에서 $X = \frac{\partial}{\partial x_1}$이며 $S \cap U = \{q \in U : x_1(q) = 0\}$인 차트 $(U, x)$가 있다. 작은 $\varepsilon > 0$에 대하여 $U$를 $x^{-1}((-\varepsilon, \varepsilon)^m)$으로 줄인다. $a \in (-\varepsilon, \varepsilon)^m$에 대하여 첫째 좌표를 $0$으로 바꾼 것을 $\bar a$로 쓰고 $\sigma(a) = x^{-1}(\bar a) \in S$로 둔다.

$M \times \mathbb{R}$ 위의 벡터장 $Z_{(q,r)} = (X_q, g(q))$의 흐름을 $\Psi$라 하자. 그 정의역은 $\mathbb{R} \times M \times \mathbb{R}$의 열린집합이고 $(0, p, u_0(p))$를 품는다([[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (2)). $a$를 $(a_1, \sigma(a), u_0(\sigma(a)))$로 보내는 사상은 매끄럽고 $0$을 $(0, p, u_0(p))$로 보내므로, $\varepsilon$을 더 줄여 모든 $a \in (-\varepsilon, \varepsilon)^m$에서 그 값이 $\Psi$의 정의역에 든다고 해도 된다.
$$
\begin{aligned}
&u(x^{-1}(a)) = \Psi_{a_1}\bigl(\sigma(a), u_0(\sigma(a))\bigr) \\
&\quad \text{의 둘째 성분}
\end{aligned}
$$
으로 $u \in C^\infty(U)$를 정한다. $a_1 = 0$이면 값은 $u_0(\sigma(a))$이므로 $S \cap U$에서 $u = u_0$이다.

$a$의 둘째 좌표부터를 고정하고 $a_1 = t$를 움직이자. $Z$는 사영 $M \times \mathbb{R} \to M$으로 $X$와 관련되므로 벡터장의 흐름의 (6)에 의해 $\Psi_t(\sigma(a), u_0(\sigma(a)))$의 첫째 성분은 $\sigma(a)$를 지나는 $X$의 적분곡선이고, 벡터장 곧게 펴기의 (4)에 의해 그것은 $x^{-1}(\bar a + te_1)$이다. 따라서 둘째 성분의 $t$에 관한 도함수는 $g(x^{-1}(\bar a + te_1))$이다. 곧 $U$에서 $Xu = \frac{\partial u}{\partial x_1} = g$이다.

*유일성.* 이 $U$에서 $u$, $\tilde u$가 둘 다 해이고 $S \cap U$에서 같으면 $w = u - \tilde u$는 $\frac{\partial w}{\partial x_1} = 0$을 만족한다. $x(U)$가 구간의 곱이므로 $w$는 $x_1$에 따르지 않고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)), $x_1 = 0$에서 $0$이므로 $w = 0$이다.

**2.** $p$의 열린 근방 $U$에서 $u \in C^\infty(U)$가 해이면 $g(p) = X_p(u) = 0$이므로 모순이다.

**3.** $u \in C^\infty(M)$이 해라 하자. $M$은 콤팩트하고 공집합이 아니므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $u$가 최댓값을 갖는 점 $p$가 있다. $p$를 지나는 $X$의 적분곡선 $\theta_p$에서 $t$의 함수 $u(\theta_p(t))$는 $0$에서 최댓값을 가지므로 도함수가 $0$이다. 그 도함수는 $(Xu)(p) = g(p) > 0$이므로 모순이다. $X$가 $0$이 되지 않는 곳마다 1의 국소 해가 있어도 이들을 $M$ 전체에서 이어 붙일 수 없다.
:::

:::exercise[서로 늘이는 두 흐름]
$X$, $Y$가 다양체 $M$의 완비인 벡터장이고 흐름이 각각 $\theta$, $\eta$이며, 실수 $c$에 대하여 $[Y, X] = cX$라 하자.

1. 모든 $s$, $t$에서
   $$
   \eta_t \circ \theta_s = \theta_{e^{-ct}s} \circ \eta_t
   $$
   임을 보여라.
2. $c \ne 0$이고 $T > 0$에 대하여 $\eta_T(p) = p$이며 $X_p \ne 0$이라 하자. $s$를 $\theta_s(p)$로 보내는 $\mathbb{R} \to M$이 단사임을 보여라.
3. 2에서 $c \ne 0$이라는 가정도, $\eta_T(p) = p$인 $T > 0$이 있다는 가정도 뺄 수 없음을 예로 보여라.
:::

:::solution
**1.** $p \in M$을 정하자. [[lie-derivative-of-a-vector-field|벡터장의 리 미분]]의 (2)를 $Y$의 흐름 $\eta$와 벡터장 $X$에 쓰면
$$
\begin{aligned}
\frac{d}{dt}(\eta_t^*X)_p &= (\eta_t^*[Y, X])_p \\
&= c\,(\eta_t^*X)_p
\end{aligned}
$$
이다. 그러므로 $T_pM$ 안의 곡선 $e^{-ct}(\eta_t^*X)_p$의 도함수는 $0$이고, $t = 0$에서의 값이 $X_p$이므로 $(\eta_t^*X)_p = e^{ct}X_p$이다. 당긴 벡터장의 정의에서 $X_{\eta_t(p)} = d_p\eta_t(e^{ct}X_p)$, 곧
$$
d_p\eta_t(X_p) = e^{-ct}X_{\eta_t(p)}
$$
이다. $t$를 정하면 이것은 $X$와 $e^{-ct}X$가 $\eta_t$-관련이라는 뜻이다. [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (3)에 의해 $e^{-ct}X$의 흐름은 시각 $s$에서 $\theta_{e^{-ct}s}$이므로, 그 항목의 (6)에 의해 $\eta_t(\theta_s(p)) = \theta_{e^{-ct}s}(\eta_t(p))$이다.

**2.** 단사가 아니라고 하자. $\theta_s(p) = \theta_{s'}(p)$, $s \ne s'$이면 $r = s - s' \ne 0$에 대하여 $\theta_r(p) = p$이다. 정수 $k$마다 $\eta_{kT}(p) = p$이므로 1에 의해
$$
\begin{aligned}
p &= \eta_{kT}(\theta_r(p)) \\
&= \theta_{e^{-ckT}r}(\eta_{kT}(p)) = \theta_{e^{-ckT}r}(p)
\end{aligned}
$$
이다. $cT \ne 0$이므로 $c > 0$이면 $k \to \infty$로, $c < 0$이면 $k \to -\infty$로 보내 $r_k = e^{-ckT}r$가 $0$이 아니면서 $0$으로 가게 할 수 있다. 한편 $\theta_p'(0) = X_p \ne 0$이므로 [[constant-rank-theorem|계수 정리]]의 (3)에 의해 $s$를 $\theta_s(p)$로 보내는 사상은 $0$의 어떤 근방에서 단사이다. 그 근방에 드는 $r_k \ne 0$에서 $\theta_{r_k}(p) = p = \theta_0(p)$이므로 모순이다.

**3.** *$c = 0$일 때.* $M = \mathbb{S}^1$에서 $X$를 흐름이 회전 $\theta_s(\cos a, \sin a) = (\cos(a + s), \sin(a + s))$인 벡터장, $Y = 0$이라 하자. $[Y, X] = 0$이고 모든 $T > 0$에서 $\eta_T(p) = p$이며 $X_p \ne 0$이지만 $\theta_{2\pi}(p) = p$이다.

*$\eta_T(p) = p$인 $T > 0$이 없을 때.* $M = \mathbb{S}^1 \times \mathbb{R}$라 하고 위의 회전 벡터장을 $M$의 첫째 성분에 준 것을 $V$, 둘째 성분의 좌표를 $r$라 하자. $Y = \frac{\partial}{\partial r}$, $X = e^rV$로 두면 $[Y, V] = 0$이므로(두 흐름은 서로 다른 성분만 움직여 교환한다. [[commuting-flows|교환하는 흐름]]의 (3)) [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 (3)의 (i)에 의해 $[Y, X] = (Ye^r)V = X$이다. 곧 $c = 1$이다. $X$의 흐름은 $\theta_s(z, r) = (z\text{를 } e^rs\text{만큼 회전한 점}, r)$이고 $Y$의 흐름은 $\eta_t(z, r) = (z, r + t)$이므로 둘 다 완비이다. $\eta_T(p) = p$인 $T > 0$은 없고, $X$는 $0$이 되지 않지만 $p = (z, r)$에서 $\theta_{2\pi e^{-r}}(p) = p$이다.
:::
