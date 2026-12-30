---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[두 포물선의 교점을 부호를 붙여 세기]
$\mathbb{R}^2$에서 $v(x) = (x_1^2 - x_2,\ x_2^2 - x_1)$로 정한 벡터장을 생각하자. 영점은 두 포물선 $x_2 = x_1^2$과 $x_1 = x_2^2$의 교점이다.

1. $v$의 영점을 모두 구하고 지표를 구하라.
2. $r = 1$일 때와 $r = 2$일 때 $\deg(v, C(0_{\mathbb{R}^2}, r), 0_{\mathbb{R}^2})$를 구하라.
3. $r = 2$일 때의 값을, 영점을 쓰지 않고 $f(x) = (x_1^2, x_2^2)$과 경계에서 견주어 다시 구하라.
:::

:::solution
1. $x_2 = x_1^2$이고 $x_1 = x_2^2 = x_1^4$이면 $x_1(x_1^3 - 1) = 0$이므로 영점은 $(0, 0)$과 $(1, 1)$이다.
   $$
   Dv(x) = \begin{pmatrix} 2x_1 & -1 \\ -1 & 2x_2 \end{pmatrix}
   $$
   의 행렬식 $4x_1x_2 - 1$은 $(0, 0)$에서 $-1$, $(1, 1)$에서 $3$이다. [[index-of-an-isolated-zero|고립 영점의 지표]]의 (2)에 의해 두 영점은 비퇴화이고 지표는 차례로 $-1$과 $1$이다.

2. $(1, 1)$의 노름은 $\sqrt{2}$이고 $1 < \sqrt{2} < 2$이므로 두 원 위에는 영점이 없다. 고립 영점의 지표의 (1)의 (iii)에 의해 차수는 원 안의 영점의 지표의 합이다. $r = 1$이면 $-1$, $r = 2$이면 $-1 + 1 = 0$이다.

3. $D = C(0_{\mathbb{R}^2}, 2)$로 쓰자. $\lVert x \rVert = 2$이면 $\lVert v(x) - f(x) \rVert = \lVert (x_2, x_1) \rVert = 2$이고, $2(x_1^4 + x_2^4) \ge (x_1^2 + x_2^2)^2 = 16$이므로 $\lVert f(x) \rVert \ge 2\sqrt{2} > 2$이다. [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 (4)에 의해
   $$
   \deg(v, D, 0_{\mathbb{R}^2}) = \deg(f, D, 0_{\mathbb{R}^2})
   $$
   이다. $z = (-1, 0)$이면 $\partial D$에서 $\lVert z \rVert = 1 < \lVert f(x) \rVert$이므로 같은 항목의 (2)의 (iii)에 의해 오른쪽은 $\deg(f, D, z)$이다. $f(x)$의 좌표는 $0$ 이상이라서 $f(x) = z$인 $x$가 없고, 같은 항목의 (6)에 의해 이 차수는 $0$이다.
:::

:::exercise[좌표마다 거듭제곱한 벡터장]
$n$과 $a_1, \dots, a_n$이 자연수이고 $c_1, \dots, c_n$이 $0$이 아닌 실수라 하자. $\mathbb{R}^n$에서
$$
v(x) = (c_1x_1^{a_1}, \dots, c_nx_n^{a_n})
$$
으로 정한 벡터장의 영점은 $0_{\mathbb{R}^n}$뿐이다.

1. $a_1, \dots, a_n$이 모두 홀수이면 $0_{\mathbb{R}^n}$에서의 지표는 곱 $c_1c_2 \cdots c_n$의 부호임을 보여라.
2. $a_1, \dots, a_n$ 가운데 짝수가 있으면 지표가 $0$임을 보여라.
3. $0_{\mathbb{R}^n}$이 비퇴화 영점일 조건을 구하라. 퇴화한 영점의 지표가 $1$이나 $-1$일 수 있는가?
:::

:::solution
$D = C(0_{\mathbb{R}^n}, 1)$로 쓴다. $1$은 영점을 떼어 놓는 반지름이므로 지표는 $\deg(v, D, 0_{\mathbb{R}^n})$이다.

1. $w(x) = (c_1x_1, \dots, c_nx_n)$이라 하고 $0 \le t \le 1$에서 $h_t = (1 - t)v + tw$로 두자. $h_t(x)$의 $i$번째 좌표는 $c_i\bigl((1 - t)x_i^{a_i} + tx_i\bigr)$이다. $a_i$가 홀수이므로 $x_i \ne 0$이면 $x_i^{a_i}$와 $x_i$는 부호가 같고 괄호 안은 $0$이 아니다. 따라서 $h_t(x) = 0_{\mathbb{R}^n}$이면 $x = 0_{\mathbb{R}^n}$이고, $\partial D$에는 $h_t$의 영점이 없다. [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 (3)에 의해 지표는 $\deg(w, D, 0_{\mathbb{R}^n})$이다. $w$는 선형이고 행렬식이 $c_1 \cdots c_n \ne 0$이므로 같은 항목의 (2)의 (i)에 의해 이 값은 $c_1 \cdots c_n$의 부호이다.

2. $a_i$가 짝수라 하자. $\partial D$는 공집합이 아닌 콤팩트 집합이고 거기서 $v \ne 0_{\mathbb{R}^n}$이므로 $\lVert v(x) \rVert$의 최솟값 $\mu$는 양수이다. $c_i > 0$이면 $z = -\tfrac{\mu}{2}e_i$, $c_i < 0$이면 $z = \tfrac{\mu}{2}e_i$로 둔다. $\partial D$에서 $\lVert z \rVert < \lVert v(x) \rVert$이므로 콤팩트 집합 위의 사상의 차수의 (2)의 (iii)에 의해 지표는 $\deg(v, D, z)$이다. $x_i^{a_i} \ge 0$이므로 $v(x)$의 $i$번째 좌표는 $0$이거나 $c_i$와 부호가 같다. $z$의 $i$번째 좌표는 $c_i$와 부호가 반대이므로 $v(x) = z$인 $x$는 없고, 같은 항목의 (6)에 의해 차수는 $0$이다.

3. $Dv(0_{\mathbb{R}^n})$은 대각 성분이 $a_i = 1$이면 $c_i$, $a_i \ge 2$이면 $0$인 대각행렬이 주는 선형사상이다. 따라서 비퇴화인 것은 정확히 $a_1 = \cdots = a_n = 1$일 때이다. 1에 의해 $a_1 = 3$이고 $a_2 = \cdots = a_n = 1$이면 퇴화한 영점인데 지표가 $1$이나 $-1$이다. 지표가 $1$이나 $-1$이라는 것에서 비퇴화를 끌어낼 수 없다.
:::

:::exercise[행렬이 구면에 주는 접벡터장]
$n$이 자연수이고 $A$가 $(n + 1) \times (n + 1)$ 실행렬이라 하자. $A$는 대칭이 아니어도 된다. $x \in \mathbb{S}^n$에서
$$
v(x) = Ax - \langle Ax, x \rangle x
$$
로 정한다. $p_A(t) = \det(A - tI_{n+1})$은 $A$의 특성다항식이다.

1. $v$는 $\mathbb{S}^n$ 위의 매끄러운 접벡터장이고, 영점은 $A$의 길이가 $1$인 고유벡터임을 보여라.
2. $p \in \mathbb{S}^n$이고 $Ap = \lambda p$이면 $\det d_pv = -p_A'(\lambda)$임을 보여라. $p$가 비퇴화 영점일 조건과 그때의 지표를 $p_A'(\lambda)$로 적어라.
3. $n = 2$이고 $Ax = (-x_2,\ x_1,\ cx_3)$일 때($c$는 실수) 영점과 지표를 모두 구하고 지표의 합을 $I(\mathbb{S}^2)$와 견주어라.
4. $n = 1$이고 $Ax = (x_2, 0)$일 때 영점과 지표를 모두 구하라. 이 영점은 비퇴화인가?
:::

:::solution
1. $T_x\mathbb{S}^n$은 $x$와 직교하는 벡터 전체이고([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)), $v(x)$는 $Ax$의 $T_x\mathbb{S}^n$으로의 직교사영이다. [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)에 의해 $v$는 매끄러운 접벡터장이다. $v(x) = 0$이면 $Ax = \langle Ax, x \rangle x$이므로 $x$는 고유벡터이다. 거꾸로 $\lVert x \rVert = 1$이고 $Ax = \lambda x$이면 $\langle Ax, x \rangle = \lambda$이므로 $v(x) = 0$이다.

2. $h \in T_p\mathbb{S}^n$이라 하자. $v$의 식은 $\mathbb{R}^{n+1}$ 전체에서 매끄러우므로 그것을 미분하면
   $$
   \begin{aligned}
   d_pv(h) = {}&Ah - \langle Ah, p \rangle p \\
   &- \langle Ap, h \rangle p \\
   &- \langle Ap, p \rangle h
   \end{aligned}
   $$
   이다. $\langle Ap, h \rangle = \lambda\langle p, h \rangle = 0$이고 $\langle Ap, p \rangle = \lambda$이므로
   $$
   d_pv(h) = \bigl(Ah - \langle Ah, p \rangle p\bigr) - \lambda h
   $$
   이다. [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)에 의해 $p, b_1, \dots, b_n$이 $\mathbb{R}^{n+1}$의 정규직교 기저인 $b_1, \dots, b_n \in T_p\mathbb{S}^n$이 있다. $Ap = \lambda p$이므로 이 기저에서 $A$의 행렬은
   $$
   \begin{pmatrix} \lambda & C \\ O & B \end{pmatrix}
   $$
   꼴이고, $B$는 $b_1, \dots, b_n$에서 $h$를 $Ah - \langle Ah, p \rangle p$로 보내는 사상의 행렬이다. 따라서 $\det d_pv = \det(B - \lambda I_n)$이다. 닮은 행렬의 행렬식은 같으므로 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (2)에 의해 모든 실수 $t$에서
   $$
   p_A(t) = (\lambda - t)\det(B - tI_n)
   $$
   이고, $t = \lambda$에서 미분하면 $p_A'(\lambda) = -\det(B - \lambda I_n) = -\det d_pv$이다.

   접벡터장의 (3)의 (iii)에 의해 $p$가 비퇴화 영점인 것은 정확히 $p_A'(\lambda) \ne 0$일 때, 곧 $\lambda$가 $p_A$의 단순근일 때이고, 지표는 $-p_A'(\lambda)$의 부호이다.

3. $p_A(t) = (t^2 + 1)(c - t)$이므로 실수인 고윳값은 $c$뿐이다. $Ax = cx$이면 $-x_2 = cx_1$, $x_1 = cx_2$에서 $(c^2 + 1)x_2 = 0$이므로 $x_1 = x_2 = 0$이고, 영점은 $e_3$과 $-e_3$이다. $p_A'(c) = -(c^2 + 1) < 0$이므로 두 지표는 모두 $1$이고 합은 $2$이다. [[index-sums-of-manifolds|지표합의 계산]]의 (1)의 $I(\mathbb{S}^2) = 2$와 같고 [[poincare-hopf-theorem|푸앵카레–호프 정리]]의 (2)와 맞는다. $c$의 부호는 상관없다.

4. $p_A(t) = t^2$이고 고유벡터는 $e_1$의 실수배이므로 영점은 $e_1$과 $-e_1$이다. $p_A'(0) = 0$이므로 비퇴화가 아니다. $\psi(te_1) = (\cos t, \sin t)$를 짧은 열린구간으로 제한한 국소 매개화로 읽자. $\psi$의 도함수는 $(-\sin t, \cos t)$이고
   $$
   \begin{aligned}
   &v(\psi(te_1)) \\
   &\quad = (\sin t - \cos^2 t\sin t, \\
   &\qquad -\cos t\sin^2 t) \\
   &\quad = -\sin^2 t \cdot (-\sin t, \cos t)
   \end{aligned}
   $$
   이므로 옮긴 벡터장은 $te_1$을 $-\sin^2 t\,e_1$로 보낸다. 영점 $t = 0$과 $t = \pi$의 양쪽에서 부호가 모두 음이므로 [[index-of-an-isolated-zero|고립 영점의 지표]]의 (6)의 (ii)에 의해 두 지표는 모두 $0$이다. 합 $0$은 $I(\mathbb{S}^1) = 0$과 같다.
:::

:::exercise[영점이 하나뿐인 구면의 접벡터장]
$x \in \mathbb{S}^2$에서
$$
v(x) = (1 - x_3)e_1 + x_1e_3 - x_1x
$$
로 정한다.

1. $v$는 $\mathbb{S}^2$ 위의 매끄러운 접벡터장이고 영점은 $e_3$ 하나뿐임을 보여라.
2. 계산하지 않고 $e_3$에서의 지표를 구하라. $e_3$은 비퇴화 영점인가?
3. $B(0_{\mathbb{R}^2}, 1)$에서 $\psi(u) = \bigl(u_1, u_2, \sqrt{1 - \lVert u \rVert^2}\bigr)$로 정한 국소 매개화로 $v$를 옮겨 2의 지표를 직접 확인하라.
:::

:::solution
1. $v$는 다항식으로 주어지므로 매끄럽다. $\lVert x \rVert = 1$이므로
   $$
   \begin{aligned}
   &\langle v(x), x \rangle \\
   &\quad = (1 - x_3)x_1 + x_1x_3 - x_1 \\
   &\quad = 0
   \end{aligned}
   $$
   이고 $v(x) \in T_x\mathbb{S}^2$이다. $v(x) = 0$이라 하자. 셋째 좌표는 $x_1(1 - x_3) = 0$, 첫째 좌표는 $1 - x_3 - x_1^2 = 0$이다. $x_3 \ne 1$이면 $x_1 = 0$이고 $1 - x_3 = 0$이 되어 모순이다. 따라서 $x_3 = 1$, $x = e_3$이고, $v(e_3) = 0$이다.

2. [[poincare-hopf-theorem|푸앵카레–호프 정리]]의 (2)와 [[index-sums-of-manifolds|지표합의 계산]]의 (1)에 의해 지표의 합은 $I(\mathbb{S}^2) = 2$이다. 영점이 하나이므로 그 지표가 $2$이다. [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (3)의 (iii)에 의해 비퇴화 영점의 지표는 $1$이나 $-1$이므로 $e_3$은 비퇴화가 아니다.

3. $\psi(0_{\mathbb{R}^2}) = e_3$이다. $D\psi(u)\xi$의 앞의 두 좌표는 $\xi$ 자신이므로 $v_\psi(u)$는 $v(\psi(u))$의 앞의 두 좌표이다. $s = \lVert u \rVert^2$으로 쓰면
   $$
   \begin{aligned}
   v_\psi(u) = \bigl(&1 - \sqrt{1 - s} - u_1^2, \\
   &-u_1u_2\bigr)
   \end{aligned}
   $$
   이다. 이것을
   $$
   w(u) = \bigl(\tfrac{1}{2}(u_2^2 - u_1^2),\ -u_1u_2\bigr)
   $$
   와 견준다. $\tfrac{s}{2} - u_1^2 = \tfrac{1}{2}(u_2^2 - u_1^2)$이므로 $v_\psi(u) - w(u)$의 둘째 좌표는 $0$이고, $\kappa = \sqrt{1 - s}$로 쓰면 첫째 좌표는
   $$
   \begin{aligned}
   1 - \kappa - \frac{s}{2} &= \frac{s}{1 + \kappa} - \frac{s}{2} \\
   &= \frac{s}{2} \cdot \frac{1 - \kappa}{1 + \kappa}
   \end{aligned}
   $$
   이다. $0 < s < 1$이면 $0 < \kappa < 1$이므로 이 값은 $0$보다 크고 $\tfrac{s}{2}$보다 작다. 한편 $u$를 복소수로 보면 $w(u) = -\tfrac{1}{2}u^2$이므로 $\lVert w(u) \rVert = \tfrac{s}{2}$이다. 따라서 $\lVert u \rVert = \tfrac{1}{2}$인 원 위에서 $\lVert v_\psi(u) - w(u) \rVert < \lVert w(u) \rVert$이고, [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 (4)에 의해 $C(0_{\mathbb{R}^2}, \tfrac{1}{2})$에서 두 사상의 $0_{\mathbb{R}^2}$ 위의 차수가 같다. 두 벡터장 모두 이 원판의 영점이 $0_{\mathbb{R}^2}$뿐이므로 지표가 같다.

   $u^2$의 지표는 [[index-of-an-isolated-zero|고립 영점의 지표]]의 (7)에 의해 $2$이고, 같은 항목의 (5)에 의해 $\tfrac{1}{2}$을 곱하거나 부호를 바꾸어도($n = 2$이므로) $2$이다. 2의 답과 맞는다.
:::

:::exercise[구멍이 k개인 공]
$n \ge 2$와 $k \ge 0$이 정수이고 $R$, $r_1, \dots, r_k$가 양수라 하자. $c_1, \dots, c_k \in \mathbb{R}^n$이고 닫힌 공 $C(c_1, r_1), \dots, C(c_k, r_k)$는 서로 만나지 않으며 모두 열린 공 $B(0_{\mathbb{R}^n}, R)$에 포함된다.
$$
\begin{aligned}
D = \{x : {}&\lVert x \rVert \le R, \text{ 모든 } i \text{에서} \\
&\lVert x - c_i \rVert \ge r_i\}
\end{aligned}
$$
로 둔다.

1. $D$는 경계가 있는 콤팩트 $n$차원 다양체이고, 경계는 구면 $S_0 = \{\lVert x \rVert = R\}$과 $S_i = \{\lVert x - c_i \rVert = r_i\}$ ($1 \le i \le k$)의 합집합임을 보여라. 경계의 점에서 바깥쪽 벡터는 어떤 것인가?
2. $f : D \to \mathbb{R}^n$이 매끄럽고 $\operatorname{bdry} D$의 모든 점 $x$에서 $f(x)$가 바깥쪽 벡터이면
   $$
   \deg(f, D, 0_{\mathbb{R}^n}) = 1 - (-1)^nk
   $$
   임을 보여라.
3. 2에 의해 $f$에 영점이 반드시 있다고 말할 수 있는 $n$과 $k$를 모두 구하라. 나머지 경우 가운데 $n = 2$이고 $D = \{x : 1 \le \lVert x \rVert \le 2\}$일 때
   $$
   f(x) = \bigl(\lVert x \rVert - \tfrac{3}{2}\bigr)x + (-x_2, x_1)
   $$
   이 두 원에서 바깥쪽 벡터이고 영점을 갖지 않음을 보여라.
:::

:::solution
1. $D$는 닫힌집합이고 유계이므로 콤팩트이다. $g_0(x) = R^2 - \lVert x \rVert^2$, $1 \le i \le k$에서 $g_i(x) = \lVert x - c_i \rVert^2 - r_i^2$으로 두자. $D$는 $g_0, \dots, g_k$가 모두 $0$ 이상인 점의 집합이다. 가정에 의해 $D$의 점 $p$에서 $0$이 되는 $g_i$는 많아야 하나이다. 하나도 없으면 $p$를 품는 어떤 열린집합이 $D$에 포함된다. $g_i(p) = 0$이면 $p$ 근방에서 나머지는 모두 양수이므로 $D$는 $\{g_i \ge 0\}$과 같다. $g_i(x) = 0$인 점에서 $Dg_i(x) \ne 0$이므로 [[manifold-with-boundary|경계가 있는 다양체]]의 (8)과 (2)의 (ii)에 의해 $D$는 경계가 있는 $n$차원 다양체이고 경계는 $S_0 \cup \cdots \cup S_k$이다.

   바깥쪽 벡터인지는 $p$ 근방의 $D$만으로 정해지므로 다시 (8)에 의해, $v$가 바깥쪽인 것은 $x \in S_0$이면 $\langle x, v \rangle > 0$, $x \in S_i$ ($i \ge 1$)이면 $\langle x - c_i, v \rangle < 0$일 때이다.

2. $\operatorname{bdry} D$에 $D$의 표준 방향이 정하는 경계의 방향을 준다. [[degree-from-the-boundary|경계에서 읽는 차수]]의 (2)에 의해 구할 차수는 $\rho \circ f : \operatorname{bdry} D \to \mathbb{S}^{n-1}$의 브라우어 차수이다. $S_0$에서 $\nu(x) = R^{-1}x$, $S_i$에서 $\nu(x) = -r_i^{-1}(x - c_i)$로 두면 $\nu$는 바깥쪽 단위 법벡터이다. 1에 의해 $\langle f(x), \nu(x) \rangle > 0$이므로 $\rho(f(x)) \ne -\nu(x)$이고, [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (6)의 (ii)에 의해 구할 차수는 $\deg \nu$이다. 같은 항목의 (5)에 의해 이것은 $\deg(\nu|_{S_i})$의 합이다.

   [[boundary-orientation|경계의 방향]]의 (6)에 의해 $S_i$의 방향은 $\nu$가 정하는 방향 $o^\nu$이다. 곧 $(w_1, \dots, w_{n-1})$이 $T_xS_i$의 양의 기저인 것은 $\det[\nu(x) \; w_1 \; \cdots \; w_{n-1}] > 0$일 때이고, 이것은 $\mathbb{S}^{n-1}$의 점 $\nu(x)$에서 표준 방향의 양의 기저인 것과 같다. $d_x\nu(w)$는 $S_0$에서 $R^{-1}w$, $S_i$ ($i \ge 1$)에서 $-r_i^{-1}w$이다. $\nu|_{S_i}$는 $\mathbb{S}^{n-1}$로의 미분동형이므로 차수는 $S_0$에서 $1$, $i \ge 1$이면 $n - 1$개의 벡터의 부호가 바뀌므로 $(-1)^{n-1}$이다. 합은
   $$
   1 + (-1)^{n-1}k = 1 - (-1)^nk
   $$
   이다.

3. $1 - (-1)^nk = 0$인 것은 $n$이 짝수이고 $k = 1$일 때뿐이다. 그 밖의 모든 경우에는 [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 (6)에 의해 $f$에 영점이 있다.

   주어진 $f$에서 $x$와 $(-x_2, x_1)$은 직교하므로
   $$
   \begin{aligned}
   &\langle f(x), x \rangle = \bigl(\lVert x \rVert - \tfrac{3}{2}\bigr)\lVert x \rVert^2, \\
   &\langle f(x), (-x_2, x_1) \rangle = \lVert x \rVert^2
   \end{aligned}
   $$
   이다. 첫째 값은 $\lVert x \rVert = 2$이면 $2 > 0$, $\lVert x \rVert = 1$이면 $-\tfrac{1}{2} < 0$이므로 $f$는 두 원에서 모두 바깥쪽을 향한다. 둘째 값은 $D$에서 양수이므로 $f$에는 영점이 없다. $n = 2$, $k = 1$일 때의 차수 $0$과 맞는다.
:::

:::exercise[타원면과 쌍곡면의 법벡터]
$n \ge 2$가 정수이고 $b_1, \dots, b_n$이 양수라 하자. $M = \{x \in \mathbb{R}^n : b_1x_1^2 + \cdots + b_nx_n^2 = 1\}$이고, $x \in M$에서 $\nu(x) = \rho(b_1x_1, \dots, b_nx_n)$이다. $\rho$는 노름으로 나누는 사상이다.

1. $\nu$가 콤팩트 $n - 1$차원 다양체 $M$의 연속 단위 법벡터장이고, $\nu : M \to \mathbb{S}^{n-1}$이 매끄러운 미분동형임을 역함수를 구하여 보여라.
2. $\deg \nu = 1$임을 보여라. $I(M)$을 두 가지 방법으로 구하라.
3. $H = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 - x_3^2 = 1\}$은 $2$차원 다양체이다. $a = e_1$일 때와 $a = e_3$일 때, $H$ 위의 접벡터장 $v_a(p) = \operatorname{proj}_{T_pH}a$의 영점과 지표를 모두 구하라. 두 합이 다른 것이 [[poincare-hopf-theorem|푸앵카레–호프 정리]]와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
1. $h(x) = (\sqrt{b_1}\,x_1, \dots, \sqrt{b_n}\,x_n)$은 가역인 선형사상이고 $M = h^{-1}(\mathbb{S}^{n-1})$이므로, [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (4)에 의해 $M$은 $\mathbb{S}^{n-1}$과 미분동형인 콤팩트 $n - 1$차원 다양체이다. $bx = (b_1x_1, \dots, b_nx_n)$으로 쓰자. $g(x) = b_1x_1^2 + \cdots + b_nx_n^2 - 1$에서 $Dg(x)v = 2\langle bx, v \rangle$이고 $M$에서 $bx \ne 0$이므로 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (3)에 의해 $T_xM$은 $bx$와 직교하는 벡터 전체이다. 따라서 $\nu$는 연속(실은 매끄러운) 단위 법벡터장이다.

   $y \in \mathbb{S}^{n-1}$이라 하자. $\nu(x) = y$이면 $bx = cy$인 $c > 0$이 있고 $x_i = cy_i/b_i$이다. $x \in M$이라는 조건은 $c^2(y_1^2/b_1 + \cdots + y_n^2/b_n) = 1$이므로 $c$는
   $$
   c(y) = \Bigl(\frac{y_1^2}{b_1} + \cdots + \frac{y_n^2}{b_n}\Bigr)^{-1/2}
   $$
   하나로 정해진다. 거꾸로 이렇게 정한 $x$는 $M$에 들고 $\nu(x) = y$이다. $c(y)$는 $y$의 매끄러운 함수이므로 역함수도 매끄럽고 $\nu$는 미분동형이다.

2. $M$에 $o^\nu$를, $\mathbb{S}^{n-1}$에 표준 방향을 준다. $x \in M$이고 $(w_1, \dots, w_{n-1})$이 $T_xM$의 양의 기저, 곧 $\det[\nu(x) \; w_1 \; \cdots \; w_{n-1}] > 0$이라 하자. $s = \lVert bx \rVert^{-1}$로 쓰면 $\nu(x) = s\,bx$이고, $L = d_x\nu$라 하면 $Lw$는 $s\,bw$에 $\nu(x)$의 실수배를 더한 것이다. 여기서 $bw$는 $w$의 $i$번째 좌표에 $b_i$를 곱한 벡터이다. 따라서
   $$
   \begin{aligned}
   &\det[\nu(x) \; Lw_1 \; \cdots \; Lw_{n-1}] \\
   &\quad = s^n\det[bx \; bw_1 \; \cdots \; bw_{n-1}] \\
   &\quad = s^nb_1 \cdots b_n \\
   &\qquad \cdot \det[x \; w_1 \; \cdots \; w_{n-1}]
   \end{aligned}
   $$
   이다. $\langle x, \nu(x) \rangle = s\langle x, bx \rangle = s > 0$이고 $x - s\nu(x) \in T_xM$이므로 마지막 행렬식은 $s\det[\nu(x) \; w_1 \; \cdots \; w_{n-1}] > 0$이다. 곧 $\nu$는 방향을 지키는 미분동형이다. 점마다 역상이 한 점이고 부호가 $1$이므로 $\deg \nu = 1$이다.

   *첫째 방법.* [[gauss-map-degree-and-index-sum|가우스 사상의 차수와 지표의 합]]의 (3)에 의해 $I(M) = \bigl(1 + (-1)^{n-1}\bigr) \cdot 1$이다. *둘째 방법.* $h$가 미분동형 $M \to \mathbb{S}^{n-1}$을 주므로 푸앵카레–호프 정리의 (3)과 [[index-sums-of-manifolds|지표합의 계산]]의 (1)에 의해 $I(M) = I(\mathbb{S}^{n-1}) = 1 + (-1)^{n-1}$이다.

3. $g(x) = x_1^2 + x_2^2 - x_3^2 - 1$로 두면 $H$의 점 $p$에서 $T_pH$는 $(p_1, p_2, -p_3)$과 직교하는 벡터 전체이다. $v_a(p) = 0$인 것은 $a$가 $T_pH$와 직교할 때, 곧 $a$가 $(p_1, p_2, -p_3)$의 실수배일 때이다.

   *$a = e_3$.* $p_1 = p_2 = 0$이어야 하는데 그러면 $-p_3^2 = 1$이 되어 모순이다. 영점이 없고 지표의 합은 $0$이다.

   *$a = e_1$.* $p_2 = p_3 = 0$이므로 영점은 $e_1$과 $-e_1$이다. $0_{\mathbb{R}^2}$을 품는 작은 열린 공에서
   $$
   \begin{aligned}
   \psi_\pm(u) = \bigl(&\pm\sqrt{1 - u_1^2 + u_2^2}, \\
   &u_1,\ u_2\bigr)
   \end{aligned}
   $$
   는 $\pm e_1$ 근방의 국소 매개화이다. $\langle e_1, \psi_+(u) \rangle = \sqrt{1 - u_1^2 + u_2^2}$의 원점에서의 헤세 행렬은 대각 성분이 $-1$, $1$인 대각행렬이고, $\psi_-$에서는 $1$, $-1$인 대각행렬이다. 행렬식은 둘 다 $-1$이므로 [[tangent-fields-with-nondegenerate-zeros|영점이 모두 비퇴화인 접벡터장]]의 (3)에 의해 두 영점의 지표는 모두 $-1$이고 합은 $-2$이다.

   $H$는 모든 실수 $t$에서 $(\sqrt{1 + t^2}, 0, t)$를 품으므로 유계가 아니고 콤팩트가 아니다. 푸앵카레–호프 정리는 콤팩트 다양체에 대한 것이므로 어긋나지 않는다. 콤팩트가 아니면 지표의 합이 접벡터장에 따라 달라질 수 있다.
:::

:::exercise[대척점에서 맞물리는 접벡터장]
$n \ge 2$가 짝수이고 $v$가 $\mathbb{S}^n$ 위의 매끄러운 접벡터장이며 영점이 유한 개라 하자. 또 다음 가운데 하나가 성립한다고 하자.

- (가) 모든 $x \in \mathbb{S}^n$에서 $v(-x) = -v(x)$이다.
- (나) 모든 $x \in \mathbb{S}^n$에서 $v(-x) = v(x)$이다.

1. $p$가 $v$의 영점이면 $-p$도 영점이고 $\operatorname{ind}_{-p}(v) = \operatorname{ind}_p(v)$임을 보여라.
2. 지표가 홀수인 영점이 있음을 보여라. 영점이 모두 비퇴화이면 영점의 개수를 $4$로 나눈 나머지는 $2$임을 보여라.
3. $n$이 짝수라는 가정을 빼면 2의 앞부분이 거짓일 수 있음을 $n = 1$에서 보여라. (가)와 (나)를 모두 빼면 거짓일 수 있음을 $n = 2$에서 보여라.
:::

:::solution
1. 어느 경우에나 $v(p) = 0$이면 $v(-p) = 0$이다. $h(x) = -x$로 정한 미분동형 $h : \mathbb{S}^n \to \mathbb{S}^n$에 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (6)을 쓴다. $d_xh$는 부호를 바꾸므로 모든 $x$에서 $(h_*v)(-x) = -v(x)$이고 $\operatorname{ind}_{-p}(h_*v) = \operatorname{ind}_p(v)$이다. 영점이 유한 개이므로 모두 고립 영점이다.

   (가)이면 $(h_*v)(-x) = v(-x)$, 곧 $h_*v = v$이므로 바로 결론이 나온다. (나)이면 $(h_*v)(-x) = -v(-x)$, 곧 $h_*v = -v$이다. 접벡터장의 (8)에 의해 $\operatorname{ind}_{-p}(-v) = (-1)^n\operatorname{ind}_{-p}(v)$이고 $n$이 짝수이므로 역시 $\operatorname{ind}_{-p}(v) = \operatorname{ind}_p(v)$이다.

2. $p \ne -p$이므로 영점은 $\{p, -p\}$ 꼴의 쌍으로 나뉜다. 쌍의 개수를 $l$이라 하고 쌍마다 지표를 $j_1, \dots, j_l$이라 하자. [[poincare-hopf-theorem|푸앵카레–호프 정리]]의 (2)와 [[index-sums-of-manifolds|지표합의 계산]]의 (1)에 의해
   $$
   2(j_1 + \cdots + j_l) = I(\mathbb{S}^n) = 2
   $$
   이고 $j_1 + \cdots + j_l = 1$이다. 합이 홀수이므로 홀수인 $j_i$가 있다.

   영점이 모두 비퇴화이면 $j_i$는 모두 $1$이나 $-1$이다. 홀수인 정수 $l$개를 더한 합의 짝홀은 $l$의 짝홀과 같으므로 $l$은 홀수이고, 영점의 개수 $2l$을 $4$로 나눈 나머지는 $2$이다. (앞의 연습문제에서 행렬 $A$가 $\mathbb{S}^2$에 준 접벡터장은 (가)를 만족한다. $A = \operatorname{diag}(1, 2, 3)$이면 영점이 $6$개이고, $Ax = (-x_2, x_1, cx_3)$이면 $2$개이다.)

3. $n = 1$이고 $v(x) = (-x_2, x_1)$이면 $v(-x) = -v(x)$이고 영점은 $0$개로 유한하지만, 지표가 홀수인 영점은 없다.

   $n = 2$이고 $v(x) = (1 - x_3)e_1 + x_1e_3 - x_1x$이면 앞의 연습문제에 의해 영점은 $e_3$ 하나이고 지표는 $2$이다. 지표가 홀수인 영점이 없다. $-e_3$이 영점이 아니므로 이 $v$는 (가)도 (나)도 만족하지 않는다.
:::
