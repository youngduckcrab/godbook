---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[원환면을 만나는 반직선]
$T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$의 안쪽 영역을 $D$, 바깥쪽 영역을 $E$라 하자.

1. $x = 0_{\mathbb{R}^3}$, $v = e_1$일 때와 $x = 2e_1$, $v = -e_1$일 때에 반직선 $x + tv$ ($t > 0$)가 $T$를 만나는 $t$를 모두 구하고, 두 점이 $D$와 $E$ 가운데 어디에 드는지 정하라.
2. $x = (1, -4, 0)$일 때 $v = e_2$와 $v = -e_2$에서 같은 일을 하라. 두 방향의 교점의 개수의 짝홀이 다르다. 어느 쪽을 믿어야 하며, 다른 쪽에서는 [[jordan-brouwer-separation-theorem|매끄러운 초곡면의 조르당–브라우어 분리 정리]]의 어떤 조건이 깨지는가?
:::

:::solution
$x_3$축 밖에서 $r(x) = \sqrt{x_1^2 + x_2^2}$, $g(x) = (r(x) - 2)^2 + x_3^2 - 1$로 쓰면 $T$는 $g = 0$인 집합이고
$$
\begin{aligned}
&Dg(x)h = \frac{2(r(x) - 2)}{r(x)} \\
&\quad \cdot (x_1h_1 + x_2h_2) + 2x_3h_3
\end{aligned}
$$
이다. $T$의 점에서 $x_3 = 0$이면 $r(x)$는 $1$이나 $3$이므로 $Dg(x) \ne 0$이고, [[tangent-space-of-a-manifold|다양체의 접공간]]의 (3)에 의해 $T_xT = \{h : x_1h_1 + x_2h_2 = 0\}$이다. $T$는 [[brouwer-degree-examples|브라우어 차수와 방향의 예]]의 (3)에 의해 콤팩트 연결 $2$차원 다양체이므로 분리 정리를 쓸 수 있다.

1. *$x = 0_{\mathbb{R}^3}$, $v = e_1$.* $(t, 0, 0) \in T$인 것은 $t = 1, 3$일 때이다. 두 점에서 $x_1h_1 + x_2h_2$에 $h = e_1$을 넣은 값은 $1$과 $3$이므로 $e_1$은 접공간에 들지 않는다. 분리 정리의 (6)을 쓸 수 있고 교점이 $2$개이므로 원점은 $E$에 든다.

   *$x = 2e_1$, $v = -e_1$.* $(2 - t, 0, 0) \in T$인 것은 $|2 - t|$가 $1$이나 $3$일 때, 곧 $t = 1, 3, 5$일 때이다. 세 점 $(1, 0, 0)$, $(-1, 0, 0)$, $(-3, 0, 0)$에서 $-e_1$을 넣은 값은 $-1$, $1$, $3$이므로 접공간에 들지 않는다. 교점이 $3$개이므로 $2e_1$은 $D$에 든다.

2. *$v = e_2$.* $(1, -4 + t, 0) \in T$인 것은 $1 + (t - 4)^2$이 $1$이나 $9$일 때, 곧 $t = 4 - 2\sqrt{2},\ 4,\ 4 + 2\sqrt{2}$일 때이고 교점은 $3$개이다.

   *$v = -e_2$.* $(1, -4 - t, 0)$에서 $r$의 값은 $\sqrt{17}$보다 크므로 교점이 없다.

   뒤의 것을 믿어야 한다. 교점이 없으면 (6)의 조건은 저절로 성립하고 $0$은 짝수이므로 $x \in E$이다. $v = e_2$에서는 $t = 4$일 때의 점 $(1, 0, 0)$에서 $x_1h_1 + x_2h_2$에 $h = e_2$를 넣은 값이 $0$이므로 $v \in T_{(1, 0, 0)}T$이다. "만나는 모든 점에서 $v$가 접공간에 들지 않는다"는 (6)의 조건이 깨졌고, 이 방향의 개수로는 아무것도 말할 수 없다. 반직선이 $D$ 안을 지나다가 구멍 쪽 벽에 닿기만 하고 다시 $D$로 들어간 것이다.
:::

:::exercise[타원면의 방향과 반사]
$q(x) = x_1^2 + 2x_2^2 + 3x_3^2$이고 $M = \{x \in \mathbb{R}^3 : q(x) = 6\}$이라 하자. $p = (1, 1, 1)$, $w_1 = (2, -1, 0)$, $w_2 = (3, 0, -1)$이다. $h(x) = \tfrac{1}{\sqrt{6}}(x_1, \sqrt{2}\,x_2, \sqrt{3}\,x_3)$으로 정한 선형사상을 $h : \mathbb{R}^3 \to \mathbb{R}^3$이라 한다.

1. $h$가 매끄러운 미분동형 $M \to \mathbb{S}^2$를 줌을 보이고, $M$의 안쪽 영역이 $D = \{x : q(x) < 6\}$임을 보여라. 바깥쪽 단위 법벡터 $\nu(x)$를 구하라.
2. $w_1$, $w_2$가 $T_pM$의 기저임을 보여라. $\mathbb{R}^3$의 표준 방향을 준 $D \cup M$이 정하는 $M$의 방향에서 이것은 양의 기저인가? $\{x : q(x) \ge 6\}$이 정하는 방향에서는 어떠한가?
3. $M$에 $D \cup M$이 정하는 방향을, $\mathbb{S}^2$에 표준 방향을 주면 $h : M \to \mathbb{S}^2$가 방향을 지킴을 보여라. $p$에서 $h(p)$, $h(w_1)$, $h(w_2)$의 행렬식을 직접 셈하여 2를 다시 확인하라.
4. $x$를 $(x_1, -x_2, x_3)$으로 보내는 사상 $M \to M$의 브라우어 차수를 구하라.
:::

:::solution
1. $\lVert h(x) \rVert^2 = \tfrac{1}{6}q(x)$이므로 $x \in M$인 것은 정확히 $h(x) \in \mathbb{S}^2$일 때이다. $h$는 가역인 선형사상이므로 $M = h^{-1}(\mathbb{S}^2)$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (4)에 의해 $2$차원 다양체이고, $h : M \to \mathbb{S}^2$는 매끄러운 미분동형이다. 따라서 $M$은 콤팩트이고, [[sphere-is-simply-connected|구면의 단일연결]]의 (1)에 의해 $\mathbb{S}^2$가 경로연결이고 따라서 연결이므로 $M$도 연결이다.

   $\mathbb{R}^3 - M$은 서로 만나지 않는 공집합이 아닌 열린집합 $\{q < 6\}$과 $\{q > 6\}$의 합집합이므로 둘은 저마다 연결 성분의 합집합이다. [[jordan-brouwer-separation-theorem|매끄러운 초곡면의 조르당–브라우어 분리 정리]]의 (1)에 의해 성분은 정확히 둘이므로 둘이 바로 두 성분이고, 유계인 $\{q < 6\}$이 $D$이다.

   $D \cup M = \{x : 6 - q(x) \ge 0\}$이고 $Dq(x)v = 2\langle bx, v \rangle$이다. 여기서 $bx = (x_1, 2x_2, 3x_3)$으로 쓴다. $M$에서 $bx \ne 0$이므로 $0$은 $6 - q$의 정칙값이다. [[manifold-with-boundary|경계가 있는 다양체]]의 (8)에 의해 $T_xM = \{v : \langle bx, v \rangle = 0\}$이고 $v$가 $D \cup M$의 바깥쪽인 것은 $\langle bx, v \rangle > 0$일 때이다. 따라서
   $$
   \nu(x) = \lVert bx \rVert^{-1}(x_1, 2x_2, 3x_3)
   $$
   이다.

2. $q(p) = 6$이고 $bp = (1, 2, 3)$이다. $\langle bp, w_1 \rangle = 2 - 2 = 0$, $\langle bp, w_2 \rangle = 3 - 3 = 0$이므로 $w_1, w_2 \in T_pM$이다. 열이 $bp$, $w_1$, $w_2$인 행렬의 행렬식은
   $$
   \begin{aligned}
   &\det \begin{pmatrix} 1 & 2 & 3 \\ 2 & -1 & 0 \\ 3 & 0 & -1 \end{pmatrix} \\
   &= 1 \cdot 1 - 2 \cdot (-2) + 3 \cdot 3 \\
   &= 14
   \end{aligned}
   $$
   이다. $0$이 아니므로 $w_1$, $w_2$는 일차독립이고 $2$차원 공간 $T_pM$의 기저이다. $\nu(p)$는 $bp$의 양수배이므로 $\det[\nu(p) \; w_1 \; w_2] > 0$이다. [[boundary-orientation|경계의 방향]]의 정의에 의해 $(w_1, w_2)$는 $D \cup M$이 정하는 방향의 양의 기저이다. [[brouwer-degree-examples|브라우어 차수와 방향의 예]]의 (2)의 (ii)에 의해 바깥쪽 영역이 정하는 방향은 반대이므로 거기서는 음의 기저이다.

3. $x \in M$이고 $(v_1, v_2)$가 $T_xM$의 양의 기저, 곧 $\det[\nu(x) \; v_1 \; v_2] > 0$이라 하자. $\langle x, bx \rangle = q(x) = 6$이므로 $a = \langle x, \nu(x) \rangle > 0$이고 $x - a\nu(x) \in T_xM$이다. $T_xM$의 벡터는 $v_1$, $v_2$의 일차결합이므로
   $$
   \begin{aligned}
   &\det[x \; v_1 \; v_2] \\
   &\quad = a\det[\nu(x) \; v_1 \; v_2] > 0
   \end{aligned}
   $$
   이다. $h$의 행렬식은 $\tfrac{\sqrt{6}}{6\sqrt{6}} = \tfrac{1}{6}$이므로 [[determinant-of-product|곱의 행렬식]]에 의해
   $$
   \begin{aligned}
   &\det[h(x) \; h(v_1) \; h(v_2)] \\
   &\quad = \tfrac{1}{6}\det[x \; v_1 \; v_2] > 0
   \end{aligned}
   $$
   이다. $d_xh$는 $h$의 제한이므로 경계의 방향의 (5)에 의해 $h$는 방향을 지킨다.

   $p$에서는
   $$
   \begin{aligned}
   &\det \begin{pmatrix} 1 & 2 & 3 \\ 1 & -1 & 0 \\ 1 & 0 & -1 \end{pmatrix} \\
   &\quad = 1 \cdot 1 - 2 \cdot (-1) + 3 \cdot 1 = 6
   \end{aligned}
   $$
   이 $\det[p \; w_1 \; w_2]$이고, $h$를 거친 행렬식은 $\tfrac{1}{6} \cdot 6 = 1 > 0$이다. $(h(w_1), h(w_2))$가 $T_{h(p)}\mathbb{S}^2$의 양의 기저이고 $h$가 방향을 지키므로 $(w_1, w_2)$는 양의 기저이다. 2와 맞는다.

4. 이 사상을 $s : M \to M$, 같은 식으로 정한 $\mathbb{S}^2 \to \mathbb{S}^2$를 $s'$이라 하면 $h \circ s = s' \circ h$이다. [[brouwer-degree-applications|브라우어 차수의 응용]]의 (1)에 의해 $\deg s' = -1$이고, [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (2)의 (i)에 의해 $\deg h = 1$이다. 같은 항목의 (1)에 의해 $\deg h \cdot \deg s = \deg s' \cdot \deg h$이므로 $\deg s = -1$이다.
:::

:::exercise[여섯 점을 부호를 붙여 세기]
$x \in \mathbb{R}^3$에 대하여
$$
\begin{aligned}
G(x) = (&x_1^2 - x_2^2,\ 2x_1x_2, \\
&4x_3^3 - 3x_3)
\end{aligned}
$$
이라 하자.

1. $x \in \mathbb{S}^2$이면 $G(x) \ne 0_{\mathbb{R}^3}$임을 보이고, $f(x) = \rho(G(x))$로 정한 $f : \mathbb{S}^2 \to \mathbb{S}^2$에서 $f^{-1}(e_1)$의 원소 여섯 개를 구하라. $\rho$는 노름으로 나누는 사상이다.
2. $x \in \mathbb{S}^2$이고 $DG(x)$가 가역이며 $u = DG(x)^{-1}G(x)$라 하자. $\mathbb{S}^2$에 표준 방향을 줄 때, $\langle u, x \rangle \ne 0$이면 $x$는 $f$의 정칙점이고 $\operatorname{sgn} d_xf$는 $\langle u, x \rangle \det DG(x)$의 부호임을 보여라.
3. 여섯 점의 부호를 구하고 $\deg f$를 구하라.
4. $f$를 [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (7)의 $f_2$와 견주어 3의 답을 다시 확인하라.
:::

:::solution
1. $x_1 + x_2i$를 $z$로 쓰면 $G(x)$의 앞의 두 좌표는 $z^2$의 실수부와 허수부이다. $G(x) = 0_{\mathbb{R}^3}$이면 $z = 0$, $x_3 = \pm 1$인데 이때 셋째 좌표는 $x_3$이므로 모순이다.

   $f(x) = e_1$인 것은 $z^2$이 양수이고 $x_3(4x_3^2 - 3) = 0$일 때이다. $z^2$이 양수인 것은 $x_2 = 0$, $x_1 \ne 0$일 때이다. $x_1^2 + x_3^2 = 1$이므로 역상은
   $$
   (\pm 1, 0, 0), \quad \bigl(\pm\tfrac{1}{2},\ 0,\ \pm\tfrac{\sqrt{3}}{2}\bigr)
   $$
   의 여섯 점이다(뒤의 두 부호는 따로 고른다).

2. $y \ne 0_{\mathbb{R}^3}$에서 $D\rho(y)h = \lVert y \rVert^{-1}\bigl(h - \langle h, \rho(y) \rangle\,\rho(y)\bigr)$이다. $w \in T_x\mathbb{S}^2$이면 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)과 (3)에 의해 $d_xf(w) = D\rho(G(x))DG(x)w$이고, 이것은 $\lVert G(x) \rVert^{-1}DG(x)w$에 $f(x)$의 실수배를 더한 것이다. $(w_1, w_2)$가 $T_x\mathbb{S}^2$의 양의 기저, 곧 $\det[x \; w_1 \; w_2] > 0$이라 하자. $L = DG(x)$, $c = \lVert G(x) \rVert^{-1}$로 쓰면 $f(x) = cG(x)$이고 $G(x) = Lu$이므로
   $$
   \begin{aligned}
   &\det[f(x) \; d_xf(w_1) \; d_xf(w_2)] \\
   &\quad = c^3\det[Lu \; Lw_1 \; Lw_2] \\
   &\quad = c^3\det L \cdot \det[u \; w_1 \; w_2]
   \end{aligned}
   $$
   이다. $u - \langle u, x \rangle x$는 $x$와 직교하므로 $w_1$, $w_2$의 일차결합이고, $\det[u \; w_1 \; w_2] = \langle u, x \rangle\det[x \; w_1 \; w_2]$이다.

   따라서 $\langle u, x \rangle \ne 0$이면 처음의 행렬식은 $0$이 아니고 그 부호는 $\langle u, x \rangle\det DG(x)$의 부호이다. $d_xf(w_1)$과 $d_xf(w_2)$는 일차독립이므로 $d_xf$는 동형사상이고, [[boundary-orientation|경계의 방향]]의 (5)에 의해 이 부호가 $\operatorname{sgn} d_xf$이다.

3. $x = (a, 0, c)$가 여섯 점 가운데 하나라 하자. $DG(x)$는 세 좌표에 $2a$, $2a$, $12c^2 - 3$을 곱하는 사상이고 $G(x) = a^2e_1$이므로
   $$
   \begin{aligned}
   &u = \tfrac{a}{2}e_1, \quad \langle u, x \rangle = \tfrac{a^2}{2} > 0, \\
   &\det DG(x) = 4a^2(12c^2 - 3)
   \end{aligned}
   $$
   이다. $c = 0$인 두 점에서 $12c^2 - 3 = -3$이므로 부호는 $-1$이고, $c = \pm\tfrac{\sqrt{3}}{2}$인 네 점에서 $12c^2 - 3 = 6$이므로 부호는 $1$이다. $e_1$은 정칙값이고 [[brouwer-degree|브라우어 차수]]의 정의에 의해 $\deg f = 4 - 2 = 2$이다.

4. $f_2(x) = \rho(\varphi_2(x))$이고 $\varphi_2(x) = (x_1^2 - x_2^2,\ 2x_1x_2,\ x_3)$이다. $f(x) = -f_2(x)$이면 $G(x) = -b\varphi_2(x)$인 $b > 0$이 있고 앞의 두 좌표에서 $z^2 = -bz^2$, 곧 $z = 0$이다. 그러면 $x_3 = \pm 1$이고 $G(x) = \varphi_2(x)$가 되어 모순이다. 따라서 브라우어 차수의 성질과 연속함수의 (6)의 (ii)에 의해 $\deg f = \deg f_2 = 2$이다.
:::

:::exercise[두 인자를 맞바꾸는 사상]
$m, \ell \ge 1$이 정수이고 $M$, $L$은 공집합이 아닌 방향이 있는 $m$차원, $\ell$차원 다양체이다. 곱에는 [[oriented-manifold|방향이 있는 다양체]]의 (5)의 곱의 방향을 준다. $\tau(x \frown y) = y \frown x$로 정한 $\tau : M \frown L \to L \frown M$은 매끄러운 미분동형이다.

1. $\tau$는 $m\ell$이 짝수이면 방향을 지키고 홀수이면 뒤집음을 보여라.
2. $X = \mathbb{S}^m \frown \mathbb{S}^m$이고 $\tau(a \frown b) = b \frown a$로 정한 $\tau : X \to X$의 브라우어 차수를 구하라. $m$이 홀수이면 $\tau$는 항등사상과 매끄럽게 호모토픽이 아님을 보여라.
3. $\kappa(a \frown b) = b \frown (-a)$로 정한 $\kappa : X \to X$는 $m$이 무엇이든 항등사상과 매끄럽게 호모토픽이 아님을 보여라. $\kappa \circ \kappa$의 차수는 얼마인가?
:::

:::solution
1. $(v_1, \dots, v_m)$이 $T_xM$의, $(w_1, \dots, w_\ell)$이 $T_yL$의 양의 기저라 하자. $T_{x \frown y}(M \frown L)$의 양의 기저
   $$
   \begin{aligned}
   (&v_1 \frown 0, \dots, v_m \frown 0, \\
   &0 \frown w_1, \dots, 0 \frown w_\ell)
   \end{aligned}
   $$
   를 $d\tau$는 차례로 $0 \frown v_1, \dots, 0 \frown v_m$, $w_1 \frown 0, \dots, w_\ell \frown 0$으로 보낸다. $T_{y \frown x}(L \frown M)$의 양의 기저는 $w_j \frown 0$들을 앞에, $0 \frown v_i$들을 뒤에 놓은 것이다. 앞의 열에서 뒤의 $\ell$개의 벡터를 하나씩 $m$개의 벡터 앞으로 옮기면 이 양의 기저가 되고, 이웃한 두 벡터를 모두 $m\ell$번 맞바꾼다. [[orientation-of-a-vector-space|벡터공간의 방향]]의 (2)의 (i)에 의해 한 번 맞바꿀 때마다 방향이 바뀌므로 $\operatorname{sgn} d_{x \frown y}\tau = (-1)^{m\ell}$이다. 이 값은 점에 따르지 않는다.

2. $\mathbb{S}^m$은 콤팩트이고 [[sphere-is-simply-connected|구면의 단일연결]]의 (1)에 의해 경로연결이고 따라서 연결이므로, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (v), (vii)과 [[product-of-connected-spaces|두 연결공간의 곱]]의 (1)에 의해 $X$는 콤팩트이고 연결이다. $m^2$과 $m$은 짝홀이 같으므로 1과 [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (2)의 (i)에 의해 $\deg \tau = (-1)^{m^2} = (-1)^m$이다. $m$이 홀수이면 이것은 $-1$이고 항등사상의 차수는 $1$이므로, [[brouwer-degree|브라우어 차수]]의 (5)에 의해 둘은 매끄럽게 호모토픽이 아니다.

3. $\sigma(a \frown b) = a \frown (-b)$로 정하면 $\kappa = \sigma \circ \tau$이다. [[brouwer-degree-applications|브라우어 차수의 응용]]의 (1)에 의해 $\mathbb{S}^m$의 대척 사상의 차수는 $(-1)^{m+1}$이므로 대척 사상은 모든 점에서 부호가 $(-1)^{m+1}$이다. $d\sigma$는 양의 기저의 $v_i \frown 0$을 그대로 두고 $0 \frown w_j$를 $0 \frown (-w_j)$로 보내므로, $\sigma$의 부호는 대척 사상의 부호와 같다. 따라서 $\deg \sigma = (-1)^{m+1}$이고 차수의 곱셈에 의해
   $$
   \deg \kappa = (-1)^{m+1}(-1)^m = -1
   $$
   이다. 이것은 $1$이 아니므로 $\kappa$는 항등사상과 매끄럽게 호모토픽이 아니다.

   $\deg(\kappa \circ \kappa) = (-1)^2 = 1$이다. 직접 보면 $\kappa(\kappa(a \frown b)) = (-a) \frown (-b)$이고, 두 성분의 부호를 곱한 $(-1)^{m+1}(-1)^{m+1} = 1$과 맞는다.
:::

:::exercise[세 테두리의 브라우어 차수]
$\mathbb{R}^2$에서 $c_0 = 0_{\mathbb{R}^2}$, $c_1 = 2e_1$, $c_2 = -2e_1$로 두고, $C_0$은 중심이 $c_0$이고 반지름이 $4$인 원, $C_1$과 $C_2$는 중심이 $c_1$, $c_2$이고 반지름이 $1$인 원이라 하자.
$$
\begin{aligned}
W = \{x \in \mathbb{R}^2 : {}&\lVert x \rVert \le 4, \\
&\lVert x - c_1 \rVert \ge 1, \\
&\lVert x - c_2 \rVert \ge 1\}
\end{aligned}
$$
은 경계가 $C_0 \cup C_1 \cup C_2$인 콤팩트 $2$차원 다양체이다(앞 단원의 연습문제). 세 원에는 모두 반시계 방향, 곧 $x \in C_i$에서 $J(x - c_i)$가 양의 기저인 방향을 준다. $J(y) = (-y_2, y_1)$이다. 매끄러운 $F : W \to \mathbb{S}^1$에 대하여 $d_i = \deg(F|_{C_i})$라 하자.

1. $d_0 = d_1 + d_2$임을 보여라.
2. 정수 $a$, $b$마다 $d_1 = a$, $d_2 = b$인 $F$가 있음을 보여라.
3. $(d_0, d_1, d_2)$가 $(1, 1, 1)$인 $F$와 $(2, 0, 0)$인 $F$가 있는가? 법 2 차수만으로 답할 수 있는 것은 어느 쪽인가?
:::

:::solution
1. $W$에 표준 방향을 주고 $W$가 정하는 경계의 방향을 세 원의 반시계 방향과 견준다. $C_0$의 점 $x$에서 $W$는 $\lVert x \rVert \le 4$인 쪽이므로 $x$가 바깥쪽 벡터이고, $\det[x \; Jx] = \lVert x \rVert^2 > 0$이므로 경계의 방향은 반시계 방향이다. $i = 1, 2$이고 $x \in C_i$이면 $W$는 $\lVert x - c_i \rVert \ge 1$인 쪽이므로 $-(x - c_i)$가 바깥쪽 벡터이다. $\det[-(x - c_i) \;\; J(x - c_i)] = -1 < 0$이므로 경계의 방향은 반시계 방향의 반대이다. (바깥쪽의 판정은 [[manifold-with-boundary|경계가 있는 다양체]]의 (8)에 의한다. $C_0$ 근방에서는 $16 - \lVert x \rVert^2$을, $C_i$ 근방에서는 $\lVert x - c_i \rVert^2 - 1$을 쓴다.)

   [[brouwer-degree|브라우어 차수]]의 (6)에 의해 $\deg(F|_{\operatorname{bdry} W}) = 0$이고, [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (5)와 (3)에 의해 이것은 $d_0 - d_1 - d_2$이다.

2. $\alpha(x) = \rho(x - c_1)$, $\beta(x) = \rho(x - c_2)$로 두고 값을 절댓값이 $1$인 복소수로 보아 $F = \alpha^a\beta^b$로 정한다. 절댓값이 $1$인 복소수의 역수는 켤레이므로 지수가 음수여도 $F$는 매끄럽다.

   *$C_1$에서.* $x \in C_1$이면 $x - c_2$의 첫째 좌표가 $3$ 이상이므로 $\beta(x) \ne -1$이다. 따라서 $0 \le s \le 1$에서 $(1 - s)\beta(x) + s \ne 0$이고
   $$
   \begin{aligned}
   &\alpha(x)^a \\
   &\quad \cdot \rho\bigl((1 - s)\beta(x) + s\bigr)^b
   \end{aligned}
   $$
   는 $F|_{C_1}$에서 $\alpha^a|_{C_1}$로의 호모토피이다. $x$를 $x - c_1$로 보내는 $\alpha|_{C_1} : C_1 \to \mathbb{S}^1$은 $J(x - c_1)$을 그대로 옮기므로 방향을 지키는 미분동형이다. $z$를 $z^a$로 보내는 사상 $\mathbb{S}^1 \to \mathbb{S}^1$의 차수는 $a$이다. $a \ge 1$이면 브라우어 차수의 성질과 연속함수의 (7)의 $f_a$이고, $a \le -1$이면 $z^a = \overline{z^{-a}}$이므로 $r \circ f_{-a}$이며, $a = 0$이면 상수 사상이기 때문이다. 따라서 [[brouwer-degree|브라우어 차수]]의 (5)와 성질의 (2)의 (ii)에 의해 $d_1 = a$이다.

   *$C_2$에서.* $x \in C_2$이면 $x - c_1$의 첫째 좌표가 $-3$ 이하이므로 $\alpha(x) \ne 1$이다. $0 \le s \le 1$에서 $(1 - s)\alpha(x) - s \ne 0$이므로 같은 방법으로 $F|_{C_2}$는 $(-1)^a\beta^b|_{C_2}$와 호모토픽이다. $\mathbb{S}^1$에서 $-1$을 곱하는 사상의 차수는 [[brouwer-degree-applications|브라우어 차수의 응용]]의 (1)에 의해 $(-1)^2 = 1$이므로 $d_2 = b$이다.

3. 둘 다 없다. $1 \ne 1 + 1$이고 $2 \ne 0 + 0$이다. $(1, 1, 1)$은 [[brouwer-degree|브라우어 차수]]의 (7)과 [[mod-2-degree-and-boundary|경계에서 온 사상의 법 2 차수]]의 (1)로도 막힌다. 세 수의 합이 홀수이기 때문이다. $(2, 0, 0)$은 세 수의 법 2 차수가 모두 $0$이어서 법 2 차수로는 막을 수 없고, 정수 차수가 있어야 한다.
:::

:::exercise[고정점 없는 사상들의 모임]
$n$은 자연수이고, $\mathbb{S}^n$의 항등함수를 $i$로 쓴다.

1. $n$이 짝수이고 $f, g : \mathbb{S}^n \to \mathbb{S}^n$이 연속이면, $f$, $g$, $g \circ f$ 가운데 적어도 하나는 고정점을 가짐을 보여라.
2. $n$이 짝수라 하자. $G$는 연속함수 $\mathbb{S}^n \to \mathbb{S}^n$을 원소로 갖는 집합이고, $i \in G$이며, $f, g \in G$이면 $g \circ f \in G$이고, $G$의 원소 가운데 고정점을 갖는 것은 $i$뿐이라 하자. $G$의 원소는 많아야 두 개임을 보여라.
3. $n$이 홀수이면 2의 조건을 만족하고 원소가 $q$개인 $G$가 모든 자연수 $q$에서 있음을 보여라.
:::

:::solution
1. $f$와 $g$가 모두 고정점을 갖지 않는다고 하자. [[brouwer-degree-applications|브라우어 차수의 응용]]의 (4)에 의해 $\deg f = \deg g = (-1)^{n+1} = -1$이다. [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (6)의 (iii)에 의해 $\deg(g \circ f) = 1 \ne (-1)^{n+1}$이므로, 다시 응용의 (4)에 의해 $g \circ f$는 고정점을 갖는다.

2. $f, g \in G$가 모두 $i$가 아니라 하자. 둘은 고정점을 갖지 않으므로 1에 의해 $g \circ f$가 고정점을 갖고, $g \circ f \in G$이므로 $g \circ f = i$이다. 이것은 $i$가 아닌 어느 두 원소에서도 성립하므로 $f \circ f = i$이기도 하다. 그러면
   $$
   \begin{aligned}
   g &= g \circ (f \circ f) \\
   &= (g \circ f) \circ f = f
   \end{aligned}
   $$
   이다. $i$가 아닌 원소는 많아야 하나이므로 $G$의 원소는 많아야 두 개이다. ($\{i\}$와, $i$와 대척 사상의 집합이 그런 예이다.)

3. $n + 1$은 짝수이다. $x \in \mathbb{R}^{n+1}$에 대하여
   $$
   Kx = (-x_2, x_1, \dots, -x_{n+1}, x_n)
   $$
   으로 두면 $K(Kx) = -x$, $\langle Kx, x \rangle = 0$, $\lVert Kx \rVert = \lVert x \rVert$이다. 실수 $\theta$에 대하여 $R_\theta x = (\cos\theta)x + (\sin\theta)Kx$로 정하면 $x \in \mathbb{S}^n$에서 $\lVert R_\theta x \rVert = 1$이고, 삼각함수의 덧셈 정리에 의해 $R_\theta(R_\varphi x) = R_{\theta + \varphi}x$이다.

   $x \in \mathbb{S}^n$이고 $R_\theta x = x$이면 $x$와의 내적에서 $\cos\theta = 1$이다. 따라서 $\theta$가 $2\pi$의 정수배가 아니면 $R_\theta$는 고정점을 갖지 않고, 정수배이면 $R_\theta = i$이다.
   $$
   \begin{aligned}
   G = \{&R_{2\pi j/q} : j \in \mathbb{Z}, \\
   &0 \le j < q\}
   \end{aligned}
   $$
   로 두면 $R_{2\pi q/q} = i$이므로 $G$는 합성에 닫혀 있다. $0 \le j < j' < q$이고 $R_{2\pi j/q} = R_{2\pi j'/q}$이면 $R_{-2\pi j/q}$를 합성하여 $R_{2\pi(j' - j)/q} = i$를 얻는데, $0 < j' - j < q$이므로 모순이다. 따라서 $G$의 원소는 $q$개이고 $i$ 말고는 고정점을 갖지 않는다.
:::

:::exercise[켤레의 거듭제곱이 들어간 방정식]
$d$가 자연수이고 $R > 0$이며, $q$는 $|z| \le R$인 복소수 $z$에서 정의된 복소숫값 연속함수라 하자. $\mathbb{R}^2$의 점은 [[plane-and-complex-plane|ℝ² 와 ℂ 의 대응]]으로 복소수로 본다.

1. $|z| = R$인 모든 $z$에서 $|q(z)| < R^d$이면, $\overline{z}^{\,d} + q(z) = 0$이고 $|z| < R$인 $z$가 있음을 보여라.
2. $\overline{z}^{\,3} + 2z^2 + iz - 5 = 0$인 복소수 $z$가 있음을 보여라.
3. 1의 부등식을 $|q(z)| \le R^d$로 바꾸면 결론이 성립하지 않을 수 있음을 $d = 1$에서 보여라.
:::

:::solution
1. $|z| < R$인 근이 없다고 하자. $|z| = R$이면 $|\overline{z}^{\,d}| = R^d > |q(z)|$이므로 역시 $\overline{z}^{\,d} + q(z) \ne 0$이다. 따라서 $|w| \le 1$인 $w$에서
   $$
   \Phi(w) = \rho\bigl(\overline{Rw}^{\,d} + q(Rw)\bigr)
   $$
   로 정한 $\Phi : C(0_{\mathbb{R}^2}, 1) \to \mathbb{S}^1$은 연속이다. [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (6)의 (v)에 의해 $\varphi = \Phi|_{\mathbb{S}^1}$의 차수는 $0$이다.

   한편 $|w| = 1$이고 $\varphi(w) = -\overline{w}^{\,d}$이면 $R^d\overline{w}^{\,d} + q(Rw) = -c\overline{w}^{\,d}$인 $c > 0$이 있고 $|q(Rw)| = R^d + c > R^d$가 되어 가정에 어긋난다. 따라서 같은 항목의 (6)의 (ii)에 의해 $\varphi$의 차수는 $w$를 $\overline{w}^{\,d}$로 보내는 사상의 차수와 같다. 이 사상은 같은 항목의 (7)의 $r \circ f_d$이고 차수는 $-d$이다. $-d \ne 0$이므로 모순이다.

2. $q(z) = 2z^2 + iz - 5$, $R = 3$으로 둔다. $|z| = 3$이면
   $$
   \begin{aligned}
   |q(z)| &\le 18 + 3 + 5 \\
   &= 26 < 27 = R^3
   \end{aligned}
   $$
   이므로 1에 의해 $|z| < 3$인 근이 있다.

3. $d = 1$이고 $q$가 값이 $-R$인 상수함수라 하자. $|q(z)| = R$이다. $\overline{z} - R = 0$의 해는 $z = R$뿐이고 $|z| < R$인 해는 없다.
:::
