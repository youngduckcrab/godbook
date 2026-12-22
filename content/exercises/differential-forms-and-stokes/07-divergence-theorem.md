---
written_by: Claude
status: reviewed
sources:
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, Exercise 16.9.11, 16.9.12 — 상수 벡터장의 유량이 0 이라는 것과 위치 벡터장의 유량으로 부피를 쓰는 것. 문제 '일차 벡터장의 유량과 좌표의 평균'의 1 에서 A 가 영사상이거나 항등사상인 경우이다"
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, Exercise 16.9.1, 16.9.7 — 원기둥의 겉면 전체를 지나는 유량을 발산 정리로 구한다. 문제 '원기둥의 옆면만 지나는 유량'은 같은 모양의 영역에서 옆면의 몫만 묻는다"
added: 2026-12-22
---

:::exercise[지붕이 기운 정육면체의 여섯 면]
$T$를 $(0, 0, 0)$과 $(1, 1, 1)$이 정하는 $\mathbb{R}^3$의 닫힌 상자라 하고, $t \in T$에서
$$
c(t) = (t_1,\ t_2,\ t_3(1 + t_1))
$$
이라 하자. $F(x) = (x_1^2, x_2, x_3)$이다.

1. $c$가 $G = c(T)$를 매개하는 입방체임을 보이고, $G$를 부등식으로 적어라.
2. 세 면 벡터 $N^c_1$, $N^c_2$, $N^c_3$을 구하라.
3. $\int_G \operatorname{div} F$와 $\int_{\partial c} {\operatorname{fl}_F}$를 따로 계산해 같음을 확인하라.
:::

:::solution
**1.** $c$의 성분은 다항식이므로 $c$는 두 번 연속미분가능하다. $x = c(t)$이면 $t_1 = x_1$, $t_2 = x_2$이고 $1 + t_1 > 0$이므로 $t_3 = x_3/(1 + x_1)$이다. 따라서 $c$는 $T$ 전체에서 단사이고
$$
\begin{aligned}
G = \{x : {}&0 \le x_1 \le 1,\ 0 \le x_2 \le 1, \\
&0 \le x_3 \le 1 + x_1\}
\end{aligned}
$$
이다.
$$
\begin{gathered}
\partial_1c(t) = (1, 0, t_3), \\
\partial_2c(t) = (0, 1, 0), \\
\partial_3c(t) = (0, 0, 1 + t_1)
\end{gathered}
$$
이므로 $\det\,[Dc(t)] = 1 + t_1 > 0$이다. [[parametrized-region|입방체가 매개하는 영역]]의 정의의 세 조건이 모두 맞는다.

**2.** 같은 항목의 (4)의 (ii)에 의해
$$
\begin{aligned}
N^c_1 &= \partial_2c \times \partial_3c = (1 + t_1, 0, 0), \\
N^c_2 &= \partial_3c \times \partial_1c = (0, 1 + t_1, 0), \\
N^c_3 &= \partial_1c \times \partial_2c = (-t_3, 0, 1)
\end{aligned}
$$
이다.

**3.** (안쪽) $\operatorname{div} F(x) = 2x_1 + 2$이므로 같은 항목의 (2)에 의해
$$
\begin{aligned}
\int_G \operatorname{div} F &= \int_T 2(1 + t_1)^2\,dt \\
&= \frac{2(2^3 - 1)}{3} = \frac{14}{3}
\end{aligned}
$$
이다.

(겉면) $F(c(t)) = (t_1^2, t_2, t_3(1 + t_1))$과 면 벡터의 내적은 차례로
$$
\begin{gathered}
t_1^2(1 + t_1), \quad t_2(1 + t_1), \\
-t_1^2t_3 + t_3(1 + t_1)
\end{gathered}
$$
이다. $i$번째 것을 $t_i = 1$인 면과 $t_i = 0$인 면에서 적분한다. $t_i = 0$이면 셋 모두 $0$이다. $t_i = 1$이면
$$
\begin{gathered}
\int_0^1\!\int_0^1 2\,ds\,dt = 2, \\
\int_0^1\!\int_0^1 (1 + s)\,ds\,dt = \frac{3}{2}, \\
\int_0^1\!\int_0^1 (1 + s - s^2)\,ds\,dt = \frac{7}{6}
\end{gathered}
$$
이다. 같은 항목의 (4)의 (iii)에 의해 $\int_{\partial c} {\operatorname{fl}_F} = 2 + \frac{3}{2} + \frac{7}{6} = \frac{14}{3}$이다. [[divergence-theorem|발산 정리]]의 (1)이 말하는 대로 두 값이 같다.
:::

:::exercise[일차 벡터장의 유량과 좌표의 평균]
$c : T \to \mathbb{R}^n$이 $G$를 매개하는 입방체라 하자.

1. $A : \mathbb{R}^n \to \mathbb{R}^n$이 선형사상이고 $[A]$의 $(i, j)$ 성분이 $a_{i,j}$이며 $q \in \mathbb{R}^n$이고 $F(x) = Ax + q$이면
   $$
   \begin{aligned}
   &\int_{\partial c} {\operatorname{fl}_F} \\
   &\quad = (a_{1,1} + \cdots + a_{n,n})\operatorname{vol}(G)
   \end{aligned}
   $$
   임을 보여라.
2. $j \in \{1, \dots, n\}$이고 $H(x) = x_jx$이면
   $$
   \int_G x_j\,dx = \frac{1}{n + 1}\int_{\partial c} {\operatorname{fl}_H}
   $$
   임을 보여라.
3. $p \in \mathbb{R}^3$, $r > 0$이고 $j \in \{1, 2, 3\}$이라 하자. 벡터장 $\lVert x - p \rVert^2e_j$를 써서 $\int_{C(p,r)} x_j\,dx = \frac{4}{3}\pi r^3p_j$임을 보여라.
:::

:::solution
**1.** $F_i(x) = a_{i,1}x_1 + \cdots + a_{i,n}x_n + q_i$이므로 $\partial_iF_i = a_{i,i}$이고, $\operatorname{div} F$는 값이 $a_{1,1} + \cdots + a_{n,n}$인 상수함수이다. [[divergence-theorem|발산 정리]]의 (1)에 의해 유량은 이 상수를 $G$에서 적분한 값이고, 그것은 상수에 $\operatorname{vol}(G)$를 곱한 것이다.

**2.** 위치 벡터장의 발산은 $n$이고 $\operatorname{grad} x_j = e_j$이므로 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (7)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{div} H(x) &= nx_j + \langle e_j, x \rangle \\
&= (n + 1)x_j
\end{aligned}
$$
이다. 발산 정리의 (1)에 의해 $\int_{\partial c} {\operatorname{fl}_H} = (n + 1)\int_G x_j\,dx$이다.

**3.** $H(x) = \lVert x - p \rVert^2e_j$라 하자. $\lVert x - p \rVert^2$은 $x_i - p_i$의 제곱의 합이므로 $H$는 연속미분가능하고 $\operatorname{div} H(x) = 2(x_j - p_j)$이다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\int_{C(p,r)} 2(x_j - p_j)\,dx \\
&\quad = \int_{s_{p,r}} {\operatorname{fl}_H}
\end{aligned}
$$
이다. $s_{p,r}$의 상의 점에서는 $\lVert x - p \rVert^2 = r^2$이므로 $H$는 거기서 상수 벡터장 $r^2e_j$와 값이 같다. 따라서 오른쪽은 $r^2\int_{s_{p,r}} {\operatorname{fl}_{e_j}}$이고, $\partial b_{p,r}$과 $s_{p,r}$의 적분이 같으므로 [[volume-as-flux|부피는 유량]]의 (1)의 (iii)과 (2)에 의해 $0$이다. 그러므로
$$
\begin{aligned}
\int_{C(p,r)} x_j\,dx &= p_j\operatorname{vol}(C(p, r)) \\
&= \frac{4}{3}\pi r^3p_j
\end{aligned}
$$
이다.
:::

:::exercise[원기둥의 옆면만 지나는 유량]
$Z = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 \le 1,\ 0 \le x_3 \le 2\}$이고 $z = z_{0,1,2}$를 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 원기둥 입방체라 하자. $F(x) = (x_1^3,\ x_2^3,\ x_1^2x_3^2)$이다.

1. $\int_Z \operatorname{div} F$를 구하라.
2. 옆면의 적분을 바로 계산하지 않고 $\int_{z_1^+} {\operatorname{fl}_F}$를 구하라.
3. 2의 답을 써서 $\int_0^{2\pi} \bigl((\cos\theta)^4 + (\sin\theta)^4\bigr)\,d\theta$를 구하라.
:::

:::solution
**1.** $\operatorname{div} F(x) = 3(x_1^2 + x_2^2) + 2x_1^2x_3$이다. 원판, 원기둥, 공, 원환면의 입방체의 (5)에 의해
$$
\begin{aligned}
&\int_Z \operatorname{div} F \\
&= \int_T \bigl(3t_1^3 \\
&\qquad + 2t_1^3(\cos t_2)^2t_3\bigr)\,dt \\
&= 3 \cdot \frac{1}{4} \cdot 2\pi \cdot 2 + 2 \cdot \frac{1}{4} \cdot \pi \cdot 2 \\
&= 3\pi + \pi = 4\pi
\end{aligned}
$$
이다. $\int_0^{2\pi} (\cos\theta)^2\,d\theta = \pi$를 썼다.

**2.** $B$를 $\mathbb{R}^2$의 단위원판이라 하자. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (4)에 의해 $\int_Z \operatorname{div} F$는 옆면, 윗면, 뒤집은 아랫면의 유량의 합이다. 윗면에서 $F_3 = 4x_1^2$이므로 윗면의 유량은
$$
\int_B 4y_1^2\,dy = 4 \cdot \frac{1}{4} \cdot \pi = \pi
$$
이고, 아랫면에서는 $F_3 = 0$이므로 유량이 $0$이다. 따라서
$$
\int_{z_1^+} {\operatorname{fl}_F} = 4\pi - \pi - 0 = 3\pi
$$
이다.

**3.** 같은 (4)의 옆면 항에 $r = 1$, $h = 2$와 $F_1 = (\cos s_1)^3$, $F_2 = (\sin s_1)^3$을 넣으면
$$
\begin{aligned}
&\int_{z_1^+} {\operatorname{fl}_F} \\
&= 2\int_0^{2\pi} \bigl((\cos\theta)^4 \\
&\qquad\qquad + (\sin\theta)^4\bigr)\,d\theta
\end{aligned}
$$
이다. 2에 의해 구하는 적분은 $\frac{3\pi}{2}$이다.
:::

:::exercise[마주 보는 두 포물면 사이]
$D$를 중심이 $0$이고 반지름이 $2$인 $\mathbb{R}^2$의 원판이라 하고, $y \in \mathbb{R}^2$에서 $u(y) = \lVert y \rVert^2$, $v(y) = 8 - \lVert y \rVert^2$이라 하자.
$$
\begin{aligned}
K = \{x \in \mathbb{R}^3 : {}&(x_1, x_2) \in D, \\
&u((x_1, x_2)) \le x_3, \\
&x_3 \le v((x_1, x_2))\}
\end{aligned}
$$
이고 $F(x) = (x_1, x_2, x_3^2)$이다.

1. $\int_K \operatorname{div} F$를 겉면의 두 적분으로 구하라.
2. 같은 값을 $K$ 위의 적분으로 구해 확인하라.
:::

:::solution
$\lVert y \rVert < 2$이면 $\lVert y \rVert^2 < 4$이므로 $u(y) < 4 < v(y)$이고, $\lVert y \rVert = 2$이면 $u(y) = v(y) = 4$이다. $u$, $v$는 다항식이라 두 번 연속미분가능하다. $q_{0,2}$는 $D$를 매개하고 정의역의 내부의 점을 $\lVert y \rVert < 2$인 점으로 보내므로, [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (6)의 가정이 맞고 (iv)의 둘째 경우이다.

**1.** (iv)에 의해 $\int_K \operatorname{div} F = \Psi_v - \Psi_u$이다. $\partial_qv(y) = -2y_q$, $\partial_qu(y) = 2y_q$이므로
$$
\begin{aligned}
\Psi_v &= \int_D \bigl((8 - \lVert y \rVert^2)^2 \\
&\qquad\qquad + 2\lVert y \rVert^2\bigr)\,dy, \\
\Psi_u &= \int_D \bigl(\lVert y \rVert^4 - 2\lVert y \rVert^2\bigr)\,dy
\end{aligned}
$$
이다. $(8 - \rho^2)^2 - \rho^4 = 64 - 16\rho^2$이므로 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해
$$
\begin{aligned}
&\Psi_v - \Psi_u \\
&\quad = \int_D (64 - 12\lVert y \rVert^2)\,dy \\
&\quad = 2\pi\int_0^2 (64\rho - 12\rho^3)\,d\rho \\
&\quad = 2\pi(128 - 48) = 160\pi
\end{aligned}
$$
이다.

**2.** $\operatorname{div} F(x) = 2 + 2x_3$이다. (6)의 (i)의 입방체 $c$로 [[parametrized-region|입방체가 매개하는 영역]]의 (2)를 쓰면, 행렬식은 $\det\,[Dq_{0,2}(s)](v - u)$이고 $x_3 = (1 - \lambda)u + \lambda v$이다. $\lambda$에 대해 먼저 적분하면
$$
\begin{aligned}
&(v - u)\int_0^1 \bigl(2 + 2(1 - \lambda)u \\
&\qquad\qquad\qquad + 2\lambda v\bigr)\,d\lambda \\
&\quad = (v - u)(2 + u + v) \\
&\quad = 10(v - u)
\end{aligned}
$$
이다. $u + v = 8$을 썼다. 따라서
$$
\begin{aligned}
\int_K \operatorname{div} F &= \int_D 10(8 - 2\lVert y \rVert^2)\,dy \\
&= 20\pi\int_0^2 (8\rho - 2\rho^3)\,d\rho \\
&= 20\pi(16 - 8) = 160\pi
\end{aligned}
$$
이다.
:::

:::exercise[발산이 0 이상이고 나가는 양이 없는 벡터장]
$c : T \to \mathbb{R}^n$이 $G$를 매개하는 입방체이고 $F$가 $G$를 포함하는 열린집합 위의 연속미분가능한 벡터장이며, $G$의 모든 점에서 $\operatorname{div} F \ge 0$이라 하자.

1. $\int_{\partial c} {\operatorname{fl}_F} \le 0$이면 $G$의 모든 점에서 $\operatorname{div} F = 0$임을 보여라.
2. $c(\partial T)$의 모든 점에서 $F(x) = 0$이면 $G$의 모든 점에서 $\operatorname{div} F = 0$임을 보여라.
3. 2의 가정을 만족하지만 $G$에서 영벡터장이 아닌 $F$의 예를 $n = 2$, $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$, $c = i_T$에서 들어라.
:::

:::solution
**1.** $f = \operatorname{div} F$는 연속이고 $G$에서 $0$ 이상이다. [[divergence-theorem|발산 정리]]의 (1)에 의해 $\int_G f \le 0$이다.

$f(p) > 0$인 $p \in G$가 있다고 하자. [[parametrized-region|입방체가 매개하는 영역]]의 (1)의 (ii)에 의해 $W = c(\operatorname{Int} T)$는 열린집합이고 $G = \overline{W}$이다. $f$는 $p$에서 연속이므로 $p$에 가까운 $W$의 점 $q$에서 $f(q) > 0$이다. $W$가 열린집합이고 $f$가 $q$에서 연속이므로 양수 $\delta$가 있어, $\lVert x - q \rVert < \delta$이면 $x \in W$이고 $f(x) \ge \frac{1}{2}f(q)$이다. $q$를 가운데 둔 충분히 작은 비퇴화 닫힌 상자 $R$를 이 공 안에 잡으면, [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (8)과 (2)에 의해
$$
\begin{aligned}
\int_G f &\ge \int_R f \\
&\ge \frac{1}{2}f(q)\operatorname{vol}(R) > 0
\end{aligned}
$$
이다. 이것은 $\int_G f \le 0$과 모순이다. 따라서 $G$에서 $f = 0$이다.

**2.** [[boundary-of-a-cube|입방체의 경계]]의 (3)에 의해 $\partial c$의 상은 $c(\partial T)$이다. 거기서 $F$의 값이 $0$이므로 $\partial c$의 상에서 ${\operatorname{fl}_F}$와 영형식의 값이 같고, [[chain-of-cubes|입방체 사슬]]의 (1)의 (iii)에 의해 유량은 $0$이다. 1을 쓴다.

**3.** $h(x) = x_1(1 - x_1)x_2(1 - x_2)$, $g = h^2$이라 하고
$$
F = (\partial_2g, -\partial_1g)
$$
라 하자. $g$는 다항식이므로 $\operatorname{div} F = \partial_1\partial_2g - \partial_2\partial_1g = 0$이다. $\partial_ig = 2h\,\partial_ih$이고 $\partial T$에서 $h = 0$이므로 $F$는 $\partial T$에서 $0$이다. 그러나 $x = \bigl(\frac{1}{2}, \frac{1}{4}\bigr)$에서 $h(x) = \frac{3}{64}$, $\partial_2h(x) = \frac{1}{4}\bigl(1 - \frac{1}{2}\bigr) = \frac{1}{8}$이므로
$$
F_1(x) = 2 \cdot \frac{3}{64} \cdot \frac{1}{8} = \frac{3}{256}
$$
이고 $F$는 영벡터장이 아니다.
:::

:::exercise[겉면에서 상수인 함수의 편도함수]
$c : T \to \mathbb{R}^n$이 $G$를 매개하는 입방체이고 $U$가 $G$를 포함하는 $\mathbb{R}^n$의 열린집합이며 $i, j \in \{1, \dots, n\}$이라 하자. $u : U \to \mathbb{R}$는 연속미분가능하고 $w : U \to \mathbb{R}$는 두 번 연속미분가능하다.

1. $u$가 $c(\partial T)$에서 상수이면 $\int_G \partial_iu = 0$임을 보여라.
2. $u$가 $c(\partial T)$에서 상수이면
   $$
   \begin{aligned}
   &\int_G (\partial_iu)(\partial_jw) \\
   &\quad = \int_G (\partial_ju)(\partial_iw)
   \end{aligned}
   $$
   임을 보여라.
3. $u$에 대한 가정을 빼면 2의 등식이 성립하지 않을 수 있음을 한 예로 보여라.
:::

:::solution
**1.** $c(\partial T)$에서 $u$의 값을 $\kappa$라 하자. [[boundary-of-a-cube|입방체의 경계]]의 (3)에 의해 $\partial c$의 상은 $c(\partial T)$이므로 [[chain-of-cubes|입방체 사슬]]의 (1)의 (iii)과 (ii), [[divergence-theorem|발산 정리]]의 (3)의 (i)에 의해
$$
\begin{aligned}
\int_G \partial_iu &= \int_{\partial c} u\,{\operatorname{fl}_{e_i}} \\
&= \kappa\int_{\partial c} {\operatorname{fl}_{e_i}}
\end{aligned}
$$
이다. 마지막 적분은 [[volume-as-flux|부피는 유량]]의 (1)의 (iii)에 의해 $0$이다.

**2.** $u - \kappa$의 편도함수는 $u$의 것과 같으므로 $c(\partial T)$에서 $u = 0$이라 해도 된다. 발산 정리의 (3)의 (ii)에서 $u$의 자리에 $\partial_jw$를, $v$의 자리에 $u$를 넣으면
$$
\begin{aligned}
&\int_G (\partial_jw)(\partial_iu) \\
&\ = \int_{\partial c} (\partial_jw)u\,{\operatorname{fl}_{e_i}} \\
&\qquad - \int_G u\,\partial_i\partial_jw
\end{aligned}
$$
이다. $\partial c$의 상에서 $u = 0$이므로 오른쪽 첫째 항은 $0$이다. $i$와 $j$를 바꾸어도 같은 식이 성립하므로
$$
\begin{gathered}
\int_G (\partial_iu)(\partial_jw) = -\int_G u\,\partial_i\partial_jw, \\
\int_G (\partial_ju)(\partial_iw) = -\int_G u\,\partial_j\partial_iw
\end{gathered}
$$
이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 두 오른쪽은 같다($i = j$이면 두 식이 같은 식이다).

**3.** $n = 2$이고 $G$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자, $c = i_G$라 하자. $u(x) = x_1$, $w(x) = x_2$, $i = 1$, $j = 2$이면 $(\partial_1u)(\partial_2w) = 1$이고 $(\partial_2u)(\partial_1w) = 0$이므로 두 적분은 $1$과 $0$이다. $u$는 $c(\partial T) = \partial G$에서 상수가 아니다.
:::

:::exercise[유량과 발산에 관한 틀린 주장 셋]
다음 주장은 모두 틀렸다. 저마다 반례를 하나씩 들어라. $T \subseteq \mathbb{R}^n$은 비퇴화 닫힌 상자이고 포함 입방체 $i_T$는 $T$를 매개하며, $F$, $H$는 $\mathbb{R}^n$ 위의 연속미분가능한 벡터장이다.

1. $T$의 모든 점에서 $\operatorname{div} F > 0$이면 $T$의 끝 면마다 바깥으로 나가는 유량이 $0$ 이상이다. 곧 모든 $i$에서 $(-1)^{i-1}\int_{(i_T)_i^+} {\operatorname{fl}_F} \ge 0$이다.
2. $\partial T$의 모든 점에서 $F(x) = H(x)$이면 $T$의 모든 점에서 $\operatorname{div} F = \operatorname{div} H$이다.
3. $n = 3$이고 $\operatorname{vol}(T) = 1$이며 $T$의 모든 점에서 $\lVert F(x) \rVert \le 1$이면 $\int_{\partial i_T} {\operatorname{fl}_F} \le 6$이다.
:::

:::solution
$i_T$의 $i$번째 면 벡터는 $e_i$이다([[parametrized-region|입방체가 매개하는 영역]]의 정의에서 단위행렬의 $i$번째 열을 $e_q$로 바꾼 행렬식은 $q = i$일 때 $1$, 아니면 $0$이다). 따라서 $n \ge 2$일 때 그 항목의 (4)의 (iii)에 의해 $(-1)^{i-1}\int_{(i_T)_i^+} {\operatorname{fl}_F}$는 끝 면에서 $F_i$를 적분한 값이다.

**1.** $n = 2$, $T = \{t : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$이고 $F(x) = (x_1 - 2, x_2)$라 하자. $\operatorname{div} F = 2 > 0$이지만 첫째 끝 면 $x_1 = 1$에서 $F_1 = -1$이므로 그 면의 유량은 $-1$이다. 첫째 시작 면에서는 $F_1 = -2$이고 이것이 부호를 바꾸어 $2$로 들어가므로 두 면의 합은 $1$이다. 발산의 부호는 유량의 합만 정한다.

**2.** 1의 $T$에서 $h(x) = x_1(1 - x_1)x_2(1 - x_2)$이고 $F = (h, 0)$, $H = (0, 0)$이라 하자. $\partial T$에서 $h = 0$이므로 $F = H$이다. 그러나 $\operatorname{div} F(x) = (1 - 2x_1)x_2(1 - x_2)$이고 이것은 $x = \bigl(\frac{1}{4}, \frac{1}{2}\bigr)$에서 $\frac{1}{8}$이다. 같은 것은 발산의 적분이다.

**3.** 길고 가는 상자를 쓴다. $T$를 $(0, 0, 0)$과 $\bigl(16, \frac{1}{4}, \frac{1}{4}\bigr)$이 정하는 상자라 하고 $F(x) = (0, 8x_2 - 1, 0)$이라 하자. $\operatorname{vol}(T) = 1$이고, $0 \le x_2 \le \frac{1}{4}$이면 $-1 \le 8x_2 - 1 \le 1$이므로 $\lVert F(x) \rVert \le 1$이다. $\operatorname{div} F = 8$이므로 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (1)에 의해 유량은 $8 > 6$이다. 부피만으로는 겉면의 넓이를 누를 수 없다. $6$은 변의 길이가 모두 $1$인 정육면체의 겉넓이이다.
:::
