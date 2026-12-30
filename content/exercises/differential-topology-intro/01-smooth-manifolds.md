---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[세 좌표의 곱이 1인 곡면]
$M = \{x \in \mathbb{R}^3 : x_1x_2x_3 = 1\}$이라 하고 $h : M \to \mathbb{R}$를 $h(x) = x_1 + x_2 + x_3$으로 정하자.

1. $M$이 $2$차원 다양체이고 모든 $p \in M$에서
   $$
   \begin{aligned}
   &T_pM = \{v \in \mathbb{R}^3 : \\
   &\quad \tfrac{v_1}{p_1} + \tfrac{v_2}{p_2} + \tfrac{v_3}{p_3} = 0\}
   \end{aligned}
   $$
   임을 보여라.
2. $M$을 그래프로 적어 $p = (1, 2, \tfrac{1}{2})$에서 $T_pM$의 기저를 구하고, 1의 식을 만족하는지 확인하라.
3. $d_ph = 0$인 점 $p \in M$을 모두 구하라.
4. $h$가 최댓값도 최솟값도 갖지 않음을 보여라.
:::

:::solution
1. $g(x) = (x_1x_2x_3 - 1)e_1$로 정한 $g : \mathbb{R}^3 \to \mathbb{R}^1$은 매끄럽고 $M = \{x : g(x) = 0_{\mathbb{R}^1}\}$이다. $p \in M$이면 $p_1p_2p_3 = 1$이므로 세 성분은 $0$이 아니고 $p_2p_3 = p_1^{-1}$, $p_1p_3 = p_2^{-1}$, $p_1p_2 = p_3^{-1}$이다. 따라서
   $$
   Dg(p)v = \Bigl(\tfrac{v_1}{p_1} + \tfrac{v_2}{p_2} + \tfrac{v_3}{p_3}\Bigr)e_1
   $$
   이고, $v = p_1e_1$에서의 값이 $e_1$이므로 $Dg(p)$는 전사이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)의 (ii)에 의해 $M$은 $2$차원 다양체이고, [[tangent-space-of-a-manifold|다양체의 접공간]]의 (3)에 의해 $T_pM = \operatorname{Ker} Dg(p)$이다.

2. $U = \{u \in \mathbb{R}^2 : u_1u_2 \ne 0\}$은 열린집합이고, $M$은 $u \in U$에서의 값이 $(u_1u_2)^{-1}$인 함수의 그래프이다. [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (2)에 의해 $T_pM$은 $v \in \mathbb{R}^2$에 대한
   $$
   \Bigl(v_1,\ v_2,\ -\tfrac{v_1}{u_1^2u_2} - \tfrac{v_2}{u_1u_2^2}\Bigr)
   $$
   전체이다. $u = (1, 2)$에서 $v = e_1$, $e_2$를 넣으면 기저 $(1, 0, -\tfrac{1}{2})$, $(0, 1, -\tfrac{1}{4})$을 얻는다. 1의 식은 $p = (1, 2, \tfrac{1}{2})$에서 $v_1 + \tfrac{1}{2}v_2 + 2v_3 = 0$이고, 두 벡터에서 왼쪽은 $1 - 1 = 0$과 $\tfrac{1}{2} - \tfrac{1}{2} = 0$이다.

3. $h$는 선형함수의 제한이므로 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)과 (8)에 의해 $d_ph(v) = v_1 + v_2 + v_3$이다. 1에 의해 $(p_1, -p_2, 0)$과 $(0, p_2, -p_3)$은 $T_pM$의 원소이다. $d_ph = 0$이면 두 벡터에서의 값 $p_1 - p_2$와 $p_2 - p_3$이 $0$이므로 $p_1 = p_2 = p_3$이고, $p_1^3 = 1$에서 $p = (1, 1, 1)$이다. 거꾸로 $p = (1, 1, 1)$이면 $T_pM = \{v : v_1 + v_2 + v_3 = 0\}$이므로 $d_ph = 0$이다. 그런 점은 $(1, 1, 1)$ 하나이다.

4. $h$가 $q$에서 최댓값이나 최솟값을 가지면 다양체 사이의 사상의 미분의 (8)에 의해 $d_qh = 0$이고, 3에 의해 $q = (1, 1, 1)$, $h(q) = 3$이다. 그런데 $(4, 1, \tfrac{1}{4})$과 $(-1, -1, 1)$은 $M$의 원소이고 $h$의 값은 $\tfrac{21}{4} > 3$과 $-1 < 3$이다. 그러므로 $3$은 최댓값도 최솟값도 아니다. $M$이 콤팩트였다면 이런 일은 없다.
:::

:::exercise[$x_2^3 = x_1^k$로 정한 여섯 곡선]
$k = 1, 2, 3, 4, 5, 6$에 대하여 $M_k = \{x \in \mathbb{R}^2 : x_2^3 = x_1^k\}$라 하자.

1. $M_1$, $M_3$, $M_6$이 $1$차원 다양체임을 보여라.
2. $M_2$가 $1$차원 다양체가 아님을 보여라.
3. $k$가 $4$이거나 $5$이면 $M_k$는 $0$에서 미분가능한 실함수의 그래프이지만 $1$차원 다양체가 아님을 보여라. (원점을 지나는 $M_k$ 안의 매끄러운 곡선 $\gamma$에서 $\gamma_1(t)/t$와 $\gamma_2(t)/t^2$을 견주어라.)
:::

:::solution
1. $M_1$은 $g(x) = (x_2^3 - x_1)e_1$의 값이 $0_{\mathbb{R}^1}$인 점 전체이고 $Dg(x)(-e_1) = e_1$이므로 $Dg(x)$는 모든 점에서 전사이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)의 (ii)에 의해 $M_1$은 $1$차원 다양체이다. 실수의 세제곱은 단사이므로 $M_3 = \{x : x_2 = x_1\}$이고 $M_6 = \{x : x_2 = x_1^2\}$이다. 둘은 매끄러운 함수의 그래프이므로 [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (2)에 의해 $1$차원 다양체이다.

2. $\Psi(x) = (x_2, x_1)$로 정한 $\Psi : \mathbb{R}^2 \to \mathbb{R}^2$은 매끄러운 미분동형이고
   $$
   \Psi(M_2) = \{y \in \mathbb{R}^2 : y_1^3 = y_2^2\}
   $$
   이다. $M_2$가 $1$차원 다양체이면 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (4)에 의해 $\Psi(M_2)$도 $1$차원 다양체인데, 이것은 다양체인 것과 아닌 것의 (5)의 (ii)에 어긋난다.

3. 실수 $t$마다 $\theta(t)^3 = t^k$인 실수 $\theta(t)$가 하나 있고 $M_k$는 $\theta$의 그래프이다. $\theta(0) = 0$이고 $t \ne 0$이면 $(\theta(t)/t)^3 = t^{k-3}$이다. $k > 3$이므로 이 값은 $t$가 $0$으로 갈 때 $0$으로 가고, $\theta'(0) = 0$이다.

   $M_k$가 $1$차원 다양체라 하자. $T_0M_k$의 차원이 $1$이므로, 원점을 지나는 $M_k$ 안의 매끄러운 곡선 $\gamma$로 $\gamma'(0) \ne 0$인 것이 있다. $t \ne 0$에서 $\gamma_2(t)^3 = \gamma_1(t)^k$을 $t^3$으로 나누면
   $$
   \Bigl(\frac{\gamma_2(t)}{t}\Bigr)^3 = \Bigl(\frac{\gamma_1(t)}{t}\Bigr)^k t^{k-3}
   $$
   이다. $t$가 $0$으로 가면 오른쪽은 $\gamma_1'(0)^k \cdot 0 = 0$으로 가므로 $\gamma_2'(0) = 0$이고, 따라서 $a = \gamma_1'(0) \ne 0$이다.

   $\gamma_2(0) = \gamma_2'(0) = 0$이고 $\gamma_2''$은 연속이므로 $0$의 어떤 근방에서 유계이다. [[taylor-theorem|테일러 정리]]의 (4)를 $n = 1$에 쓰면 실수 $K$가 있어 $0$에 가까운 $t \ne 0$에서 $|\gamma_2(t)/t^2| \le K$이다. 한편 $\gamma_2(t)^3 = \gamma_1(t)^k$을 $t^6$으로 나누고 $t^{6-k}$을 곱하면
   $$
   t^{6-k}\Bigl(\frac{\gamma_2(t)}{t^2}\Bigr)^3 = \Bigl(\frac{\gamma_1(t)}{t}\Bigr)^k
   $$
   이다. $k < 6$이므로 $t$가 $0$으로 가면 왼쪽은 $0$으로 가고, 오른쪽은 $a^k \ne 0$으로 간다. 모순이다.
:::

:::exercise[타원면을 단위구면으로 줄이기]
$E = \{x \in \mathbb{R}^3 : x_1^2 + 2x_2^2 + 3x_3^2 = 6\}$이라 하고, $f : E \to \mathbb{S}^2$을 $f(x) = \lVert x \rVert^{-1}x$로 정하자. $p = (1, 1, 1) \in E$로 둔다.

1. $f$가 매끄러운 미분동형임을, 역함수를 식으로 적어 보여라.
2. $E$가 $2$차원 다양체임을 보이고 $T_pE$를 구하라.
3. $v \in T_pE$에서 $d_pf(v)$를 구하고, $T_pE$의 기저 $(2, -1, 0)$, $(1, 1, -1)$에서의 값을 계산하라.
4. $d_pf(v) = (1, -1, 0)$인 $v \in T_pE$를 구하라.
:::

:::solution
1. $0 \notin E$이므로 $f$는 매끄럽다. $y \in \mathbb{S}^2$에서 $s(y) = y_1^2 + 2y_2^2 + 3y_3^2 \ge \lVert y \rVert^2 = 1$이므로
   $$
   k(y) = \sqrt{\frac{6}{s(y)}}\;y
   $$
   로 정한 $k$는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (4)와 (8)에 의해 매끄럽고, $k(y)$는 $E$의 방정식을 만족한다. $x \in E$이면 $s(f(x)) = 6\lVert x \rVert^{-2}$이므로 $k(f(x)) = \lVert x \rVert\,\lVert x \rVert^{-1}x = x$이다. $y \in \mathbb{S}^2$이면 $k(y)$는 $y$의 양수배이고 $\lVert y \rVert = 1$이므로 $f(k(y)) = y$이다. 그러므로 $k$는 $f$의 역함수이고 $f$는 매끄러운 미분동형이다.

2. $g(x) = (x_1^2 + 2x_2^2 + 3x_3^2 - 6)e_1$이라 하면 $Dg(x)v = (2x_1v_1 + 4x_2v_2 + 6x_3v_3)e_1$이다. $x \in E$이면 $Dg(x)x = 12e_1$이므로 $Dg(x)$는 전사이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)의 (ii)와 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (3)에 의해 $E$는 $2$차원 다양체이고
   $$
   T_pE = \{v : v_1 + 2v_2 + 3v_3 = 0\}
   $$
   이다.

3. $\mathbb{R}^3 - \{0\}$에서 $F(x) = \lVert x \rVert^{-1}x$로 정한 매끄러운 연장의 전미분은 $DF(p)v = \lVert p \rVert^{-1}v - \lVert p \rVert^{-3}\langle p, v \rangle p$이다. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)에 의해
   $$
   d_pf(v) = \tfrac{1}{\sqrt{3}}\Bigl(v - \tfrac{v_1 + v_2 + v_3}{3}\,p\Bigr)
   $$
   이다. 두 벡터에서 성분의 합은 모두 $1$이므로 값은 차례로
   $$
   \begin{aligned}
   &\tfrac{1}{3\sqrt{3}}(5, -4, -1), \\
   &\tfrac{1}{3\sqrt{3}}(2, 2, -4)
   \end{aligned}
   $$
   이다. 둘 다 성분의 합이 $0$이므로 $T_{f(p)}\mathbb{S}^2 = \{w : \langle p, w \rangle = 0\}$의 원소이고, 어느 하나가 다른 하나의 실수배가 아니다.

4. 3의 식에서 $v = \sqrt{3}\,(1, -1, 0) + \lambda p$($\lambda$는 실수)이어야 한다. $T_pE$의 방정식에 넣으면 $-\sqrt{3} + 6\lambda = 0$이므로 $\lambda = \tfrac{\sqrt{3}}{6}$이고
   $$
   v = \tfrac{\sqrt{3}}{6}(7, -5, 1)
   $$
   이다. $7 - 10 + 3 = 0$이므로 $v \in T_pE$이고, $v$의 성분의 합의 $\tfrac{1}{3}$은 $\tfrac{\sqrt{3}}{6}$이므로 3의 식의 값은 $(1, -1, 0)$이다.
:::

:::exercise[원점에서 가장 먼 점의 접공간]
$N$은 자연수이고 $M \subseteq \mathbb{R}^N$은 공집합이 아닌 콤팩트 $m$차원 다양체이다($m \ge 0$).

1. 모든 $v \in T_pM$에서 $\langle p, v \rangle = 0$인 $p \in M$이 있음을 보여라.
2. 1을 써서 $m \ne N$임을 보여라. ([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (6)을 쓰지 않는다.)
3. $M$이 콤팩트라는 가정을 빼면 1의 결론이 성립하지 않을 수 있음을 $\mathbb{R}^2$ 안의 $1$차원 다양체로 보여라.
:::

:::solution
1. $g(x) = \lVert x \rVert^2$으로 정한 $g : M \to \mathbb{R}$는 연속이고 $M$은 공집합이 아닌 콤팩트 집합이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $g$가 최댓값을 갖는 $p \in M$이 있다. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (8)에 의해 $d_pg = 0$이다. $p$를 지나는 $M$ 안의 매끄러운 곡선 $\gamma$의 속도가 $v$이면
   $$
   \begin{aligned}
   0 &= d_pg(v) = (g \circ \gamma)'(0) \\
   &= 2\langle \gamma(0), \gamma'(0) \rangle = 2\langle p, v \rangle
   \end{aligned}
   $$
   이다.

2. $m = N$이라 하고 1의 $p$를 잡자. [[tangent-space-of-a-manifold|다양체의 접공간]]의 (5)에 의해 $T_pM = \mathbb{R}^N$이므로 $v = p$로 두면 $\lVert p \rVert^2 = 0$, 곧 $p = 0$이다. $p$에서 $g$가 최댓값을 가지므로 모든 $x \in M$에서 $\lVert x \rVert \le 0$이고 $M = \{0\}$이다. 그런데 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (i)에 의해 $M$은 $\mathbb{R}^N$의 열린집합이다. $N \ge 1$이므로 한 점 집합은 열린집합이 아니다. 모순이다.

3. $M = \{(t, 0) : 0 < t < 1\}$을 잡는다. $M$은 직선 $\{(t, 0) : t \in \mathbb{R}\}$에서 열린집합이므로 $1$차원 다양체이고, 모든 $p \in M$에서 $T_pM$은 $e_1$의 실수배 전체이다. $p = (t, 0)$이면 $\langle p, e_1 \rangle = t \ne 0$이다. $M$은 유계이지만 닫혀 있지 않아 원점에서 가장 먼 점이 없다.
:::

:::exercise[몇 점에서는 값이 꼭 맞는 매끄러운 근사]
$K \subseteq \mathbb{R}^N$은 콤팩트이고 $f : K \to \mathbb{R}^P$는 연속이며 $\varepsilon$은 양수, $A \subseteq K$라 하자. 다음을 만족하는 매끄러운 사상 $F : \mathbb{R}^N \to \mathbb{R}^P$를 찾으려 한다.

- 모든 $x \in K$에서 $\lVert F(x) - f(x) \rVert < \varepsilon$이다.
- 모든 $a \in A$에서 $F(a) = f(a)$이다.

1. $A$가 유한집합이면 이런 $F$가 있음을 보여라.
2. $N = P = 1$, $K = \{te_1 : 0 \le t \le 1\}$, $f(te_1) = \sqrt{t}\,e_1$이고 $A = \{k^{-2}e_1 : k \in \mathbb{N}\}$이면 이런 $F$가 어떤 $\varepsilon$에 대해서도 없음을 보여라.
:::

:::solution
1. [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)에 의해 모든 $x \in K$에서 $\lVert F_0(x) - f(x) \rVert < \tfrac{\varepsilon}{2}$인 매끄러운 $F_0 : \mathbb{R}^N \to \mathbb{R}^P$가 있다. $A = \emptyset$이면 $F = F_0$이면 된다. $A \ne \emptyset$이면 그 원소를 한 번씩 $a_1, \dots, a_q$로 늘어놓고, 서로 다른 두 원소 사이의 거리가 모두 $2s$ 이상인 양수 $s$를 잡는다($q = 1$이면 $s = 1$). 삼각부등식에 의해 열린 공 $B(a_i, s)$들은 서로 만나지 않는다. $\beta_i$를 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)의 $C(a_i, \tfrac{s}{2})$와 $B(a_i, s)$의 범프 함수라 하고, $w_i = f(a_i) - F_0(a_i)$로 두어
   $$
   F = F_0 + \beta_1w_1 + \cdots + \beta_qw_q
   $$
   로 정하자. $F$는 매끄럽다. $\beta_i(a_i) = 1$이고 $j \ne i$이면 $\beta_j(a_i) = 0$이므로 $F(a_i) = F_0(a_i) + w_i = f(a_i)$이다. $x \in K$에서 $0$이 아닌 $\beta_i(x)$는 많아야 하나이고 $0 \le \beta_i(x) \le 1$, $\lVert w_i \rVert < \tfrac{\varepsilon}{2}$이므로
   $$
   \begin{aligned}
   &\lVert F(x) - f(x) \rVert \\
   &\quad \le \lVert F_0(x) - f(x) \rVert + \tfrac{\varepsilon}{2} < \varepsilon
   \end{aligned}
   $$
   이다.

2. 그런 $F$가 있다고 하고 $F(te_1) = \theta(t)e_1$로 쓰자. $\theta$는 매끄러우므로 $0$에서 미분가능하고, 모든 자연수 $k$에서 $\theta(k^{-2}) = k^{-1}$이다. $\theta$가 연속이므로 $\theta(0) = 0$이다. 그러면
   $$
   \frac{\theta(k^{-2}) - \theta(0)}{k^{-2}} = k
   $$
   인데 $k$가 커질 때 왼쪽은 $\theta'(0)$으로 수렴해야 한다. 모순이다. 첫째 조건은 쓰지 않았으므로 $\varepsilon$을 크게 잡아도 $F$는 없다.
:::

:::exercise[행렬식이 0인 $2 \times 2$ 행렬]
$2 \times 2$ 실행렬 $A$의 성분을 늘어놓은 벡터 $\operatorname{vec} A \in \mathbb{R}^4$는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이다.
$$
\begin{aligned}
Z &= \{\operatorname{vec} A : \det A = 0\}, \\
M &= Z - \{0\}
\end{aligned}
$$
이라 하자.

1. $M$이 $3$차원 다양체임을 보여라.
2. $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$일 때 $T_{\operatorname{vec} A}M$을 행렬의 말로 적어라.
3. 영행렬을 도로 넣은 $Z$는 $0$ 이상인 어떤 정수 $d$에 대해서도 $d$차원 다양체가 아님을 보여라.
:::

:::solution
$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $\operatorname{vec} A = (a, c, b, d)$이고 $\det A = ad - bc$이다. 따라서 $g(x) = (x_1x_4 - x_2x_3)e_1$이라 하면 $Z = \{x \in \mathbb{R}^4 : g(x) = 0_{\mathbb{R}^1}\}$이다.

1. $x \in \mathbb{R}^4$에서
   $$
   \begin{aligned}
   Dg(x)v = (&x_4v_1 - x_3v_2 \\
   &- x_2v_3 + x_1v_4)e_1
   \end{aligned}
   $$
   이다. $x \ne 0$이면 네 계수 가운데 $0$이 아닌 것이 있으므로 $Dg(x)$는 전사이다. $W = \mathbb{R}^4 - \{0\}$은 열린집합이고 $W \cap M = \{x \in W : g(x) = 0_{\mathbb{R}^1}\}$이므로 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)의 (ii)에 의해 $M$은 $3$차원 다양체이다.

2. $\operatorname{vec} A = e_1$이고 $Dg(e_1)v = v_4e_1$이다. [[tangent-space-of-a-manifold|다양체의 접공간]]의 (3)에 의해 접공간은 $\{v \in \mathbb{R}^4 : v_4 = 0\}$, 곧 오른쪽 아래 성분이 $0$인 $2 \times 2$ 행렬 $H$의 $\operatorname{vec} H$ 전체이다.

3. $Z$가 $d$차원 다양체라 하자. $i = 1, 2, 3, 4$와 모든 실수 $t$에서 $te_i$는 성분이 많아야 하나만 $0$이 아닌 행렬의 $\operatorname{vec}$이므로 $Z$의 원소이다. 따라서 $e_i$는 원점을 지나는 $Z$ 안의 매끄러운 곡선의 속도이고 $e_i \in T_0Z$이다. 다양체의 접공간의 (1)에 의해 $T_0Z$는 $d$차원 부분공간이므로 $T_0Z = \mathbb{R}^4$이고 $d = 4$이다. 그러면 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (i)에 의해 $Z$는 $\mathbb{R}^4$의 열린집합이다. 그런데 $t > 0$이면 $\operatorname{vec}(tI_2)$는 $\det(tI_2) = t^2 \ne 0$이므로 $Z$의 원소가 아니고, $t$를 작게 잡으면 원점에 얼마든지 가깝다. 모순이다.
:::
