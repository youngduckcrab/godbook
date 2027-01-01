---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[평면을 현수선 모양으로 굽히기]
$F : \mathbb{R}^2 \to \mathbb{R}^3$을
$$
F(u) = \bigl(\operatorname{arsinh} u_1,\ \sqrt{1 + u_1^2},\ u_2\bigr)
$$
로 정하고 $M = \{x \in \mathbb{R}^3 : x_2 = \cosh x_1\}$이라 하자. $\mathbb{R}^2$와 $M$에 유도 계량을 준다.

1. $F$가 $\mathbb{R}^2$에서 $M$으로 가는 리만 등거리사상임을 보이고 $M$의 단면곡률을 구하라.
2. $\mathbb{R}^3$ 안의 $M$의 제2 기본 형식 $\mathbf{B}$에 대하여 $\mathbf{B}(\partial_i F, \partial_j F)$를 모두 구하고, $M$이 $\mathbb{R}^3$에서 전측지가 아님을 보여라.
3. $M$의 상수가 아닌 측지선 가운데 $\mathbb{R}^3$의 측지선이기도 한 것을 모두 구하라.
4. 모든 $p, q \in M$에서 $d_g(p, q) \le C\lVert p - q \rVert$인 실수 $C$가 없음을 보여라. $g$는 $M$의 유도 계량이다.
:::

:::solution
$w = (1 + u_1^2)^{-1/2}$으로 쓴다.

**1.** [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)에 의해 $\cosh(\operatorname{arsinh} u_1) = \sqrt{1 + u_1^2}$이므로 $F$의 값은 $M$에 든다. $x$에서의 값이 $(\sinh x_1, x_3)$인 매끄러운 사상을 $M$으로 제한한 것이 $F$의 역함수이므로 $F : \mathbb{R}^2 \to M$은 매끄러운 미분동형이다. $M$은 $x_1$, $x_3$의 함수의 그래프여서 $2$차원 다양체이다.
$$
\begin{aligned}
\partial_1F &= (w,\ u_1w,\ 0), \\
\partial_2F &= (0, 0, 1)
\end{aligned}
$$
이고 $w^2(1 + u_1^2) = 1$이므로 둘은 정규직교이다. 따라서 $\lVert d_uF(h) \rVert = \lVert h \rVert$이고 $F$는 리만 등거리사상이다. $\mathbb{R}^2$의 단면곡률은 $0$이므로 [[sectional-curvature|단면곡률]]의 (4)의 (i)에 의해 $K_g = 0$이다.

**2.** $F$는 $M$의 국소 매개화이므로 [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]]의 (5)의 (i)에 의해 $\mathbf{B}(\partial_iF, \partial_jF) = (\partial_i\partial_jF)^\perp$이다. $\partial_1\partial_2F = \partial_2\partial_2F = 0$이고 $\partial_1w = -u_1w^3$이므로
$$
\partial_1\partial_1F = (-u_1w^3,\ w^3,\ 0)
$$
이다. 이 벡터는 $\partial_1F$, $\partial_2F$와 직교하므로 이미 법벡터이다. 따라서
$$
\begin{aligned}
\mathbf{B}(\partial_1F, \partial_1F) &= w^3(-u_1, 1, 0), \\
\mathbf{B}(\partial_1F, \partial_2F) &= 0, \\
\mathbf{B}(\partial_2F, \partial_2F) &= 0
\end{aligned}
$$
이다. 첫째의 노름은 $w^2 = (1 + u_1^2)^{-1} > 0$이므로 $M$은 전측지가 아니다.

**3.** [[riemannian-geodesic|리만 측지선]]의 (6)에 의해 $M$의 측지선은 $\gamma(t) = F(a + th)$의 꼴이고, 상수가 아니면 $h \ne 0$이다. 부분다양체의 제2 기본 형식의 (2)에 의해 $\mathbb{R}^3$의 접속으로 구한 $\bar{\nabla}_t\gamma'$은 $\mathbf{B}(\gamma', \gamma')$과 같다. 쌍선형이므로
$$
\mathbf{B}(\gamma', \gamma') = h_1^2\,\mathbf{B}(\partial_1F, \partial_1F)
$$
이고, 이것이 $0$인 것은 정확히 $h_1 = 0$일 때이다. 곧 $x_3$축과 나란한 직선을 일정한 속력으로 가는 것들뿐이다.

**4.** $r > 0$이고 $p = F(-r, 0)$, $q = F(r, 0)$이라 하자. 1과 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (ii)에 의해 $d_g(p, q) = 2r$이고
$$
\begin{aligned}
\lVert p - q \rVert &= 2\operatorname{arsinh} r \\
&= 2\ln\bigl(r + \sqrt{r^2 + 1}\bigr) \\
&\le 2\ln(1 + 2r)
\end{aligned}
$$
이다. $r$이 한없이 커지면 $r/\ln(1 + 2r)$도 한없이 커지므로 그런 $C$는 없다.
:::

:::exercise[포물면의 단면곡률의 범위]
$n \ge 2$가 자연수이고 $h(x) = \frac{1}{2}\lVert x \rVert^2$($x \in \mathbb{R}^n$)이라 하자. 그래프 $M = \{x \frown h(x) : x \in \mathbb{R}^n\} \subseteq \mathbb{R}^{n+1}$에 유도 계량 $g$를 주고 $\psi(x) = x \frown h(x)$라 하자.

1. $a, b \in \mathbb{R}^n$이 정규직교일 때, $\psi(x)$에서
   $$
   \begin{aligned}
   &K_g\bigl(D\psi(x)a, D\psi(x)b\bigr)^{-1} \\
   &= (1 + \lVert x \rVert^2) \\
   &\quad \cdot (1 + \langle x, a \rangle^2 + \langle x, b \rangle^2)
   \end{aligned}
   $$
   임을 보여라.
2. $\psi(x)$에서의 모든 평면 $\sigma$에 대하여
   $$
   \begin{aligned}
   (1 + \lVert x \rVert^2)^{-2} &\le K_g(\sigma) \\
   &\le (1 + \lVert x \rVert^2)^{-1}
   \end{aligned}
   $$
   임을 보이고, 두 등호가 각각 언제 성립하는지 구하라.
3. $n \ge 3$이면 $x \ne 0$인 모든 점에서 단면곡률이 평면에 따라 달라지고, $n = 2$이면 2의 왼쪽 등호가 늘 성립함을 설명하라.
:::

:::solution
**1.** $\partial_ih = x_i$이고 $\partial_i\partial_jh$는 $i = j$이면 $1$, 아니면 $0$이다. $s^2 = 1 + \lVert x \rVert^2$으로 쓰면 [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (3)의 (i)과 $\mathbf{B}$의 쌍선형성에 의해, 길이 $1$인 법벡터 $\nu$에 대하여
$$
\mathbf{B}(D\psi(x)a, D\psi(x)b) = s^{-1}\langle a, b \rangle\,\nu
$$
이다. 이 식은 모든 $a, b \in \mathbb{R}^n$에서 성립한다. $a$, $b$가 정규직교라 하고 $v = D\psi(x)a = a \frown \langle x, a \rangle$, $w = D\psi(x)b = b \frown \langle x, b \rangle$라 하자. $\lambda = \langle x, a \rangle$, $\mu = \langle x, b \rangle$로 쓰면
$$
\begin{aligned}
&\lVert v \rVert^2\lVert w \rVert^2 - \langle v, w \rangle^2 \\
&= (1 + \lambda^2)(1 + \mu^2) - \lambda^2\mu^2 \\
&= 1 + \lambda^2 + \mu^2
\end{aligned}
$$
이다. $\mathbb{R}^{n+1}$의 단면곡률은 $0$이므로 [[gauss-equation-of-a-submanifold|부분다양체의 가우스 방정식]]의 (2)에서
$$
(1 + \lambda^2 + \mu^2)K_g(v, w) = s^{-2}
$$
이고, 이것이 구하는 식이다.

**2.** $D\psi(x)$는 $\mathbb{R}^n$에서 $T_{\psi(x)}M$으로 가는 동형사상이므로, 모든 평면 $\sigma$는 정규직교인 $a$, $b$에 대하여 $D\psi(x)a$와 $D\psi(x)b$가 생성하는 평면이다. $\lambda^2 + \mu^2$은 $x$를 $E = \operatorname{span}(a, b)$로 직교사영한 벡터의 길이의 제곱이므로 $0 \le \lambda^2 + \mu^2 \le \lVert x \rVert^2$이다. 1에 넣으면 두 부등식을 얻는다. 왼쪽 등호는 정확히 $x \in E$일 때, 오른쪽 등호는 정확히 $x$가 $a$, $b$와 모두 직교할 때 성립한다.

**3.** $n \ge 3$이고 $x \ne 0$이라 하자. $x$를 원소로 갖는 평면 $E$도 있고, $x$와 직교하는 평면 $E$도 있다($x$의 직교 여공간의 차원은 $n - 1 \ge 2$이다). 두 곡률 $(1 + \lVert x \rVert^2)^{-2}$과 $(1 + \lVert x \rVert^2)^{-1}$은 서로 다르다. $n = 2$이면 $E = \mathbb{R}^2$뿐이고 늘 $x \in E$이다.
:::

:::exercise[쌍곡공간의 직각삼각형]
$n \ge 2$이고 $\mathsf{U}^n$에 [[hyperbolic-space-as-a-half-space|상반공간 모형의 쌍곡공간]]의 계량 $g$를 주자. $u$가 $\lVert u \rVert = 1$인 수평 벡터이고
$$
\begin{aligned}
\alpha(t) &= \exp(t)e_n, \\
\beta(t) &= \tanh t\,u + \frac{1}{\cosh t}\,e_n
\end{aligned}
$$
이라 하자. $a, b > 0$이고 $c = d_g(\alpha(a), \beta(b))$라 하자.

1. $\alpha$와 $\beta$가 $e_n$에서 직교하며 출발하는 속력 $1$의 측지선임을 확인하고, $d_g(e_n, \alpha(a))$와 $d_g(e_n, \beta(b))$를 구하라.
2. $\cosh c = \cosh a\cosh b$임을 보여라.
3. $a + b - 2\ln 2 < c < a + b$임을 보여라. 유클리드 평면에서 두 변의 길이가 모두 $r$인 직각삼각형의 빗변과 견주어라.
:::

:::solution
**1.** $\alpha$는 상반공간 모형의 쌍곡공간의 (3)의 (i)에서 $a = 0$, $b = 1$, $\sigma = 1$인 것이고, $\beta$는 (ii)에서 $a = 0$, $\rho = 1$, $s = 0$인 것이다. 둘은 속력이 $1$인 측지선이고 $\alpha(0) = \beta(0) = e_n$이다. $\alpha'(0) = e_n$이고, $\tanh$와 $1/\cosh$의 $0$에서의 미분계수가 $1$과 $0$이므로 $\beta'(0) = u$이다. $\langle e_n, u \rangle = 0$이므로 둘은 직교한다. 같은 항목의 (5)에 의해 $d_g(e_n, \alpha(a)) = a$이고 $d_g(e_n, \beta(b)) = b$이다.

**2.** $x = \alpha(a)$, $y = \beta(b)$라 하면 $x_n = \exp(a)$, $y_n = 1/\cosh b$이다. $\lVert x \rVert^2 = \exp(2a)$이고 $(\tanh b)^2 + (\cosh b)^{-2} = 1$이므로 $\lVert y \rVert = 1$이며, $\langle x, y \rangle = x_ny_n$이다. 상반공간 모형의 쌍곡공간의 (5)에 의해
$$
\begin{aligned}
\cosh c &= 1 + \frac{\lVert x - y \rVert^2}{2x_ny_n} \\
&= \frac{\lVert x \rVert^2 + \lVert y \rVert^2}{2x_ny_n} \\
&= \frac{\exp(2a) + 1}{2\exp(a)}\cosh b \\
&= \cosh a\cosh b
\end{aligned}
$$
이다.

**3.** [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (5)에 의해
$$
\begin{aligned}
&\cosh(a + b) - \cosh a\cosh b \\
&\quad = \sinh a\sinh b > 0
\end{aligned}
$$
이므로 $\cosh c < \cosh(a + b)$이고, [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 $c < a + b$이다. 한편 모든 실수 $t$에서 $\cosh t > \frac{1}{2}\exp(t)$이고, $c \ge 0$이므로 $\cosh c \le \exp(c)$이다. 따라서
$$
\begin{aligned}
\exp(c) &\ge \cosh a\cosh b \\
&> \tfrac{1}{4}\exp(a + b)
\end{aligned}
$$
이고 로그를 취하면 $c > a + b - 2\ln 2$이다.

두 변이 모두 $r$이면 쌍곡공간의 빗변은 $2r$에서 $2\ln 2$보다 적게 모자란다. 유클리드 평면에서는 빗변이 $\sqrt{2}\,r$이어서 모자라는 양 $(2 - \sqrt{2})r$이 $r$과 함께 한없이 커진다. 쌍곡공간에서 먼 두 점 사이의 가장 짧은 길은 직각의 꼭짓점 가까이로 돌아가는 길과 길이가 거의 같다.
:::

:::exercise[두 구면의 곱 안에 있는 전측지 곡면 셋]
$\bar{M} = \mathbb{S}^2 \frown \mathbb{S}^2 \subseteq \mathbb{R}^6$에 유도 계량 $\bar{g}$를 주자. 이것은 $\mathbb{S}^2$의 유도 계량끼리의 곱 계량이다. $q \in \mathbb{S}^2$이고 $C = \{x \in \mathbb{S}^2 : x_3 = 0\}$이라 하자.
$$
\begin{aligned}
M_1 &= \mathbb{S}^2 \frown \{q\}, \\
M_2 &= \{x \frown x : x \in \mathbb{S}^2\}, \\
M_3 &= C \frown C
\end{aligned}
$$

1. 세 집합이 $2$차원 다양체이고 $\bar{M}$에서 전측지임을 보여라. (각각을 고정하는 $\bar{M}$의 등거리사상을 찾아라.)
2. 제한한 계량의 단면곡률을 각각 구하라.
:::

:::solution
$\mathbb{R}^3$의 직교변환 $A$, $B$에 대하여 $x \frown y$를 $Ax \frown By$로 보내는 사상과, $x \frown y$를 $y \frown x$로 보내는 사상은 $\mathbb{R}^6$의 직교변환을 $\bar{M}$으로 제한한 것이다. 이들은 $\bar{M}$을 $\bar{M}$으로 보내고 접벡터의 노름을 지키므로 국소 등거리사상이다. $\bar{M}$의 $x \frown y$에서의 접공간은 $\langle v, x \rangle = \langle w, y \rangle = 0$인 $v \frown w$ 전체이다.

**1.** 모두 [[totally-geodesic-submanifold|전측지 부분다양체]]의 (3)을 쓴다.

- $M_1$: 한 점 $\{q\}$는 $0$차원 다양체이므로 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)에 의해 $M_1$은 $2$차원 다양체이고, 접공간은 $v \frown 0$ 전체이다. $B(y) = 2\langle y, q \rangle q - y$는 직교변환이고 $B(q) = q$이다. $F_1(x \frown y) = x \frown By$는 $M_1$의 점을 모두 고정한다. $x \frown q$에서 $w \in T_q\mathbb{S}^2$이면 $Bw = -w$이므로 미분은 $v \frown w$를 $v \frown (-w)$로 보낸다. 고정되는 벡터는 $w = 0$인 것, 곧 $M_1$의 접벡터뿐이다.
- $M_2$: $G(x) = x \frown x$로 정한 $G : \mathbb{S}^2 \to \bar{M}$은 단사인 잠김이고 $\mathbb{S}^2$는 콤팩트이므로 [[immersions-and-embeddings|잠김과 매장]]의 (3)과 (2)에 의해 $M_2$는 $2$차원 다양체이고 $G$는 $M_2$로 가는 매끄러운 미분동형이다. 접공간은 $v \frown v$ 전체이다. $F_2(x \frown y) = y \frown x$는 $M_2$의 점을 모두 고정한다. 그 미분은 $v \frown w$를 $w \frown v$로 보내므로 고정되는 벡터는 $v = w$인 것, 곧 $M_2$의 접벡터뿐이다.
- $M_3$: $C$는 전측지 부분다양체의 (4)의 (ii)에 의해 $1$차원 다양체이므로 $M_3$은 $2$차원 다양체이다. $C$의 $x$에서의 접공간은 $\langle v, x \rangle = 0$이고 $v_3 = 0$인 $v$ 전체이다. $A(x) = (x_1, x_2, -x_3)$이라 하면 $F_3(x \frown y) = Ax \frown Ay$는 $M_3$의 점을 모두 고정한다. 미분이 고정하는 $v \frown w$는 $v_3 = w_3 = 0$인 것, 곧 $M_3$의 접벡터뿐이다.

따라서 셋은 모두 전측지이다.

**2.** 전측지 부분다양체의 (2)에 의해 제한한 계량의 단면곡률은 같은 평면의 $\bar{M}$의 단면곡률과 같다.

$M_1$의 접평면은 $v_1 \frown 0$과 $v_2 \frown 0$이 생성하므로 [[curvature-examples|곡률의 계산]]의 (4)의 (ii)에 의해 곡률은 $\mathbb{S}^2$의 곡률 $1$이다. $M_3$의 접평면은 $0$이 아닌 $v \frown 0$과 $0 \frown w$가 생성하므로 같은 항목에 의해 곡률은 $0$이다.

$M_2$에서는 $\lVert v \frown v \rVert^2 = 2\lVert v \rVert^2$이므로 $G$는 $\mathbb{S}^2$의 유도 계량의 $2$배에서 $M_2$의 계량으로 가는 리만 등거리사상이다. [[sectional-curvature|단면곡률]]의 (4)에 의해 곡률은 $\frac{1}{2}$이다.

한 공간 안에 곡률이 $1$, $\frac{1}{2}$, $0$인 전측지 곡면이 함께 있다.
:::

:::exercise[상반공간의 기울어진 평면]
$\mathsf{U}^3$에 [[hyperbolic-space-as-a-half-space|상반공간 모형의 쌍곡공간]]의 계량을 주자. 실수 $c$에 대하여
$$
M_c = \{x \in \mathsf{U}^3 : x_1 = cx_3\}
$$
이라 하고 $\theta = \sqrt{1 + c^2}$으로 쓰자.

1. $F(y) = (c\theta^{-1}y_2,\ y_1,\ \theta^{-1}y_2)$로 정한 $F : \mathsf{U}^2 \to M_c$가, $\mathsf{U}^2$의 계량 $y_2^{-2}\langle \cdot, \cdot \rangle$의 $\theta^2$배에서 $M_c$로 제한한 계량으로 가는 리만 등거리사상임을 보여라. $M_c$의 단면곡률을 구하라.
2. $M_c$가 $\mathsf{U}^3$에서 전측지인 것은 정확히 $c = 0$일 때임을 보여라. $c \ne 0$이면 [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (2)의 (ii)의 $\lambda_1$, $\lambda_2$가 모두 $0$이 아니고 부호가 같음을 보여라.
3. $x \in M_c$라 하자. $y$가 $M_0$의 점일 때 $x$와 $y$ 사이의 거리의 최솟값을 $\delta$라 하면 $\cosh \delta = \theta$임을 보여라. 따라서 $M_c$의 점은 모두 $M_0$에서 같은 거리에 있고 $M_c$의 곡률은 $-(\cosh \delta)^{-2}$이다.
:::

:::solution
$M_c$는 $\mathbb{R}^3$의 $2$차원 부분공간 $\{x : x_1 = cx_3\}$에서 열린집합이므로 $2$차원 다양체이다.

**1.** $F$의 값은 $M_c$에 들고, $x$를 $(x_2, \theta x_3)$으로 보내는 사상이 역함수이므로 $F$는 매끄러운 미분동형이다. $F(y)$의 셋째 성분은 $\theta^{-1}y_2$이고
$$
\begin{aligned}
&\lVert DF(y)w \rVert^2 \\
&= \frac{c^2w_2^2}{\theta^2} + w_1^2 + \frac{w_2^2}{\theta^2} \\
&= \lVert w \rVert^2
\end{aligned}
$$
이므로, $\mathsf{U}^3$의 계량으로 잰 $DF(y)w$의 노름의 제곱은 $\theta^2y_2^{-2}\lVert w \rVert^2$이다. 이것이 말한 계량으로 잰 $w$의 노름의 제곱이다. $\mathsf{U}^2$의 단면곡률은 $-1$이므로 [[sectional-curvature|단면곡률]]의 (4)에 의해 $M_c$의 단면곡률은 $-\theta^{-2} = -(1 + c^2)^{-1}$이다.

**2.** $c = 0$이면 $M_0$은 $e_3$을 원소로 갖는 $2$차원 부분공간 $\{x : x_1 = 0\}$과 $\mathsf{U}^3$의 교집합이므로 [[totally-geodesic-submanifold|전측지 부분다양체]]의 (4)의 (iii)에 의해 전측지이다. $c \ne 0$이면 $M_c$의 곡률은 $-1$이 아니다. $\mathsf{U}^3$의 단면곡률이 모두 $-1$이므로 전측지 부분다양체의 (2)에 의해 $M_c$는 전측지가 아니다.

구면과 초곡면의 곡률의 (2)의 (ii)에 의해 $-(1 + c^2)^{-1} = -1 + \lambda_1\lambda_2$이므로
$$
\lambda_1\lambda_2 = \frac{c^2}{1 + c^2}
$$
이다. $c \ne 0$이면 이 값은 양수이므로 둘은 $0$이 아니고 부호가 같다.

**3.** $x = (cx_3, x_2, x_3)$이고 $y = (0, y_2, y_3) \in M_0$이라 하자. 거리를 $d$로 쓰면 상반공간 모형의 쌍곡공간의 (5)에 의해
$$
\begin{aligned}
\cosh d &= \frac{1}{2x_3y_3}\bigl(c^2x_3^2 + x_3^2 \\
&\quad + y_3^2 + (x_2 - y_2)^2\bigr) \\
&\ge \frac{\theta^2x_3^2 + y_3^2}{2x_3y_3} \\
&\ge \theta
\end{aligned}
$$
이다. 마지막 부등식은 $(\theta x_3 - y_3)^2 \ge 0$에서 나온다. $y_2 = x_2$이고 $y_3 = \theta x_3$이면 두 등호가 모두 성립한다. $\cosh$는 $0$ 이상인 실수에서 순증가이므로 거리의 최솟값 $\delta$가 있고 $\cosh \delta = \theta$이다. 이 값은 $x$에 따르지 않는다. 1의 곡률은 $-\theta^{-2} = -(\cosh \delta)^{-2}$이다.
:::

:::exercise[사영의 다양체의 거리]
$n$이 자연수이고 [[projections-of-rank-one|계수 1 인 사영의 다양체와 구면의 피복]]의 $q : \mathbb{S}^n \to \mathcal{P}^n$과 $\mathcal{P}^n$의 계량 $h$를 쓰자. $x, y \in \mathbb{S}^n$이라 하자.

1. $\mathbb{S}^n$의 유도 계량의 거리를 $d$라 할 때, $0 \le d(x, y) \le \pi$이고 $\cos d(x, y) = \langle x, y \rangle$임을 보여라.
2. $0 \le d_h(q(x), q(y)) \le \frac{\pi}{2}$이고
   $$
   \cos d_h(q(x), q(y)) = |\langle x, y \rangle|
   $$
   임을 보여라.
3. $\mathcal{P}^n$의 점들 가운데 둘씩의 거리가 모두 $\frac{\pi}{2}$인 것은 많아야 몇 개인가?
4. $\gamma : \mathbb{R} \to \mathcal{P}^n$이 속력이 $1$인 측지선이고 $b > 0$이라 하자. $\gamma|_{[0, b]}$가 가장 짧은 측지선인 것은 정확히 $b \le \frac{\pi}{2}$일 때임을 보여라.
:::

:::solution
**1.** [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 (ii)에 의해 $\pi$는 $x$에서의 정규 반지름이고 그 정규 공은 $\mathbb{S}^n - \{-x\}$이다. $y \ne -x$이면 $y = \exp_x(v)$이고 $\lVert v \rVert < \pi$인 $v$가 있고, [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 (2)의 (i)에 의해 $d(x, y) = \lVert v \rVert$이다. 측지선과 지수 사상의 예의 (2)의 (i)에서 $\langle x, \exp_x(v) \rangle = \cos\lVert v \rVert$이므로 주장이 성립한다. $y = -x$이면 길이가 $\pi$인 측지선으로 이어지므로 $d(x, y) \le \pi$이고, 정규 공 안의 가장 짧은 곡선의 (3)의 (i)에 의해 $y \notin B(x, \pi)$이므로 $d(x, y) = \pi$이다. 여기서 $B(x, \pi)$는 $d$의 열린 공이다.

**2.** $q$는 국소 등거리사상이므로 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (ii)에 의해 $d_h(q(x), q(y))$는 $d(x, y)$와 $d(x, -y)$ 이하이다. 거꾸로 $(\mathcal{P}^n, h)$는 완비이므로 [[hopf-rinow-theorem|호프–리노 정리]]의 (3)에 의해 $q(x)$에서 $q(y)$로 가는 가장 짧은 측지선 $[0, 1] \to \mathcal{P}^n$이 있다. [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]]의 (1)의 (ii)에 의해 이것은 $x$에서 출발하는 측지선으로 들어올려지고, 그 끝점은 $q(y)$ 위의 점, 곧 $y$이거나 $-y$이다. 길이는 그대로이므로 $d_h(q(x), q(y))$는 $d(x, y)$와 $d(x, -y)$ 가운데 하나 이상이다. 따라서
$$
\begin{aligned}
&d_h(q(x), q(y)) \\
&\quad = \min\{d(x, y), d(x, -y)\}
\end{aligned}
$$
이다. $\cos$은 $[0, \pi]$에서 순감소이고 1에 의해 두 거리의 코사인은 $\langle x, y \rangle$와 $-\langle x, y \rangle$이므로, 작은 쪽의 코사인은 $|\langle x, y \rangle|$이다. 이 값이 $0$ 이상이므로 거리는 $\frac{\pi}{2}$ 이하이다.

**3.** 2에 의해 거리가 $\frac{\pi}{2}$인 것은 정확히 $\langle x, y \rangle = 0$일 때이다. $q(x_1), \dots, q(x_k)$의 거리가 둘씩 모두 $\frac{\pi}{2}$이면 $x_1, \dots, x_k$는 $\mathbb{R}^{n+1}$에서 정규직교이므로 $k \le n + 1$이다. 정규직교 기저를 잡으면 $n + 1$개를 얻는다. 답은 $n + 1$개이다.

**4.** $\gamma(0) = q(x)$인 $x$를 잡고 $\gamma$를 들어올리면, $\lVert v \rVert = 1$이고 $\langle x, v \rangle = 0$인 $v$가 있어 $\gamma(t) = q(\cos t\,x + \sin t\,v)$이다. $\gamma|_{[0, b]}$의 길이는 $b$이다. $b \le \frac{\pi}{2}$이면 2에 의해 $\gamma(0)$과 $\gamma(b)$의 거리는 $[0, \frac{\pi}{2}]$에 들고 코사인이 $\cos b$이므로 $b$이다. 따라서 가장 짧은 측지선이다. $b > \frac{\pi}{2}$이면 길이 $b$가 거리의 상한 $\frac{\pi}{2}$보다 크므로 가장 짧지 않다.
:::

:::exercise[곱은 한 차원 높은 유클리드 공간에 들어가지 않는다]
1. $T = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$에 유도 계량을 주자. $v \in T_xT$가 $\lVert v \rVert = 1$이면 $\mathbb{R}^4$ 안의 $T$의 제2 기본 형식이 $\lVert \mathbf{B}(v, v) \rVert \ge \frac{1}{\sqrt{2}}$을 만족함을 보여라. 그런데도 $T$의 단면곡률은 $0$임을 [[gauss-equation-of-a-submanifold|부분다양체의 가우스 방정식]]의 (3)으로 확인하라.
2. $(M, g)$와 $(L, h)$가 공집합이 아니고 콤팩트이며 차원이 자연수 $m$, $\ell$인 리만 다양체라 하자. $\mathbb{R}^{m+\ell+1}$에 유도 계량을 줄 때, 곱 계량을 준 $M \frown L$에서 $\mathbb{R}^{m+\ell+1}$로 가고 계량을 보존하는 단사인 매끄러운 사상이 없음을 보여라.
3. 2에서 $L$이 콤팩트라는 가정을 빼면 성립하지 않음을 보여라.
:::

:::solution
**1.** [[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 $P$는 국소 등거리사상이므로, $x = P(u)$에서 $b_i = \partial_iP(u)$는 $T_xT$의 정규직교 기저이고 $P$를 작은 열린집합으로 제한한 것은 $T$의 국소 매개화이다. [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]]의 (5)의 (i)을 쓰자.
$$
\begin{aligned}
\partial_1\partial_1P &= (-x_1, -x_2, 0, 0), \\
\partial_2\partial_2P &= (0, 0, -x_3, -x_4)
\end{aligned}
$$
이고 $\partial_1\partial_2P = 0$이다. 앞의 두 벡터는 $b_1$, $b_2$와 직교하므로 법벡터이고, 차례로 $\mathbf{B}(b_1, b_1)$과 $\mathbf{B}(b_2, b_2)$이다. 둘은 길이가 $1$이고 서로 직교하며 $\mathbf{B}(b_1, b_2) = 0$이다. $v = \lambda b_1 + \mu b_2$이고 $\lambda^2 + \mu^2 = 1$이면
$$
\begin{aligned}
\lVert \mathbf{B}(v, v) \rVert^2 &= \lambda^4 + \mu^4 \\
&\ge \tfrac{1}{2}(\lambda^2 + \mu^2)^2 \\
&= \tfrac{1}{2}
\end{aligned}
$$
이다. 한편 부분다양체의 가우스 방정식의 (3)에 의해 단면곡률은
$$
\begin{aligned}
&\langle \mathbf{B}(b_1, b_1), \mathbf{B}(b_2, b_2) \rangle \\
&\quad - \lVert \mathbf{B}(b_1, b_2) \rVert^2 = 0
\end{aligned}
$$
이다. 모든 방향으로 굽어 있지만 굽는 방향들이 서로 직교하여 곡률이 생기지 않는다.

**2.** 그런 $F$가 있다고 하자. $n = m + \ell$이라 하면 $n \ge 2$이다. [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)에 의해 $F$는 잠김이고, $M \frown L$은 콤팩트이므로 [[immersions-and-embeddings|잠김과 매장]]의 (3)과 (2)에 의해 $X = F(M \frown L)$은 $n$차원 다양체이고 $F$는 $X$로 가는 매끄러운 미분동형이다. $X$에 유도 계량을 주면 $F : M \frown L \to X$는 리만 등거리사상이다.

$X$는 공집합이 아니고 콤팩트이므로 [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (5)에 의해 $X$에는 모든 평면의 단면곡률이 양수인 점이 있다. [[sectional-curvature|단면곡률]]의 (4)의 (i)에 의해 $M \frown L$에도 그런 점이 있다. 그러나 [[curvature-examples|곡률의 계산]]의 (4)의 (ii)에 의해 $M \frown L$의 모든 점에는 단면곡률이 $0$인 평면이 있다. $0$이 아닌 $v \frown 0$과 $0 \frown w$가 생성하는 평면이다. 모순이다.

**3.** $M = \mathbb{S}^1$, $L = \mathbb{R}^1$에 유도 계량을 주면 $M \frown L$은 $\mathbb{R}^3$ 안의 원기둥이고, 곱 계량은 유도 계량이다. 포함사상은 계량을 보존하는 단사인 매끄러운 사상 $M \frown L \to \mathbb{R}^3$이고 $3 = 1 + 1 + 1$이다.
:::
