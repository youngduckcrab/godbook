---
written_by: Claude
status: reviewed
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "2 Shape derivatives via averaged adjoint method, 평균 수반 방정식 (2.3)과 식 (2.4) (p.5)"
added: 2027-01-02
---

:::exercise[아홉 성분 가운데 가장 크게 듣는 것]
$$
A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}, \quad b = \begin{pmatrix} 4 \\ 1 \\ 0 \end{pmatrix}
$$
이고 $Au = b$라 하자. $J = 3u_1$의 값에 관심이 있다.

1. $u$와 수반 상태 $q$를 구하라.
2. $A$의 $(j, k)$ 성분 하나만 $s$만큼 늘릴 때, $s$의 함수 $J$의 $0$에서의 미분계수를 아홉 성분 모두에서 구하라.
3. 2의 값이 가장 큰 양수인 성분을 골라, 그 성분을 $s$만큼 늘린 방정식을 직접 풀어 답을 확인하라.
4. $b$의 성분 하나만 $s$만큼 늘릴 때에는 어느 성분이 $J$를 가장 많이 늘리는가?
:::

:::solution
$\det A = 3$이므로 $A$는 가역이다. 아래에서 쓰는 것은 [[finite-dimensional-adjoint-method|유한차원의 수반법]]의 (2)와 (3)이고 $c = (3, 0, 0)$이다.

**1.** $2u_1 + u_2 = 4$, $u_2 + u_3 = 1$, $u_1 + u_3 = 0$을 풀면 $u = (1, 2, -1)$이고 $J = 3$이다. $A^Tq = c$는 $2q_1 + q_3 = 3$, $q_1 + q_2 = 0$, $q_2 + q_3 = 0$이고 해는 $q = (1, -1, 1)$이다. $\langle q, b \rangle = 4 - 1 = 3$으로 $J$와 맞는다.

**2.** $b$는 그대로이고 $A$의 도함수는 $(j, k)$ 성분만 $1$인 행렬이다. 이 행렬에 $u$를 곱하면 $j$번째 성분만 $u_k$인 벡터이므로 미분계수는 $-q_ju_k$이다. $(j, k)$ 자리에 이 수를 적으면
$$
\begin{pmatrix} -1 & -2 & 1 \\ 1 & 2 & -1 \\ -1 & -2 & 1 \end{pmatrix}
$$
이다. $s$를 $0$에 가깝게 잡으면 행렬식이 $0$이 되지 않으므로 방정식은 가역인 채로 있다.

**3.** $(2, 2)$ 성분의 값 $2$가 가장 크다. 둘째 방정식을 $(1 + s)u_2 + u_3 = 1$로 바꾸면, $u_2 = 4 - 2u_1$, $u_3 = -u_1$에서
$$
(1 + s)(4 - 2u_1) - u_1 = 1
$$
이므로
$$
J = 3u_1 = \frac{3(3 + 4s)}{3 + 2s}
$$
이다. $0$에서의 미분계수는 $3 \cdot \frac{4 \cdot 3 - 3 \cdot 2}{9} = 2$이다.

**4.** $A$가 그대로이고 $b$의 $j$번째 성분만 늘리면 미분계수는 $q_j$이다. $q = (1, -1, 1)$이므로 첫째 성분이나 셋째 성분을 늘릴 때 $J$가 같은 빠르기 $1$로 늘어나고, 둘째 성분을 늘리면 줄어든다. 행렬이 그대로이면 $J$는 $b$의 선형함수이므로 이 경우 일차 어림은 등식이다.
:::

:::exercise[하중과 재는 것을 맞바꾸기]
$a$가 [[hilbert-space|힐베르트 공간]] $H$ 위의 유계이고 강압적인 쌍선형 형식이라 하자. $\ell \in \mathscr{L}(H, \mathbb{R})$마다 $u_\ell \in H$는 모든 $v \in H$에서 $a(u_\ell, v) = \ell(v)$인 벡터이다.

1. $a$가 대칭이면 모든 $\ell, J \in \mathscr{L}(H, \mathbb{R})$에서 $J(u_\ell) = \ell(u_J)$임을 보여라.
2. 거꾸로 모든 $\ell, J$에서 $J(u_\ell) = \ell(u_J)$이면 $a$가 대칭임을 보여라.
3. $H = \mathbb{R}^2$이고 $a(v, w) = v_1w_1 + v_2w_1 + v_2w_2$라 하자. $a$가 강압적임을 보이고, $J(u_\ell) \ne \ell(u_J)$인 $\ell$과 $J$를 하나 찾아라.
:::

:::solution
**1.** $q$를 $a$와 $J$의 수반 상태라 하자. 모든 $v$에서 $a(q, v) = a(v, q) = J(v)$이므로 $q$는 $u_J$의 방정식을 만족하고, 해는 하나이므로 $q = u_J$이다([[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]]의 (1)). [[adjoint-state|수반 상태]]의 (1)에 의해 $J(u_\ell) = \ell(q) = \ell(u_J)$이다.

**2.** $v, w \in H$라 하자. $\ell(z) = a(v, z)$, $J(z) = a(w, z)$로 두면 $a$가 유계이므로 $\ell, J \in \mathscr{L}(H, \mathbb{R})$이다. 해가 하나뿐이므로 $u_\ell = v$이고 $u_J = w$이다. 가정에 의해
$$
a(w, v) = J(v) = \ell(w) = a(v, w)
$$
이다.

**3.** $a(v, v) = v_1^2 + v_1v_2 + v_2^2 \ge \frac12(v_1^2 + v_2^2)$이다. 두 변의 차가 $\frac12(v_1 + v_2)^2$이기 때문이다. 따라서 상수 $\frac12$로 강압적이다.

$\ell(w) = w_1$, $J(w) = w_2$로 두자. $u_\ell$의 방정식은 $w_1$과 $w_2$의 계수를 견주면 $u_1 + u_2 = 1$, $u_2 = 0$이므로 $u_\ell = (1, 0)$이고 $J(u_\ell) = 0$이다. $u_J$의 방정식은 $u_1 + u_2 = 0$, $u_2 = 1$이므로 $u_J = (-1, 1)$이고 $\ell(u_J) = -1$이다. 두 값이 다르다.
:::

:::exercise[합이 0 이라는 조건을 붙이기]
$a$는 힐베르트 공간 $H$ 위의 대칭이고 유계이며 강압적인 쌍선형 형식이고 $\ell, m \in \mathscr{L}(H, \mathbb{R})$, $m \ne 0$이라 하자. $W = \{v \in H : m(v) = 0\}$이고, $u_0$은 전체 공간의 해, $u_W$는 $W$로 좁힌 문제의 해이다. $g \in H$는 모든 $v \in H$에서 $a(g, v) = m(v)$인 벡터이다.

1. $m(g) > 0$이고
   $$
   u_W = u_0 - \frac{m(u_0)}{m(g)}\,g
   $$
   임을 보여라.
2. $J \in \mathscr{L}(H, \mathbb{R})$이면 $J(u_W) - J(u_0) = -\dfrac{m(u_0)J(g)}{m(g)}$임을 보이고, 컴플라이언스의 변화 $\ell(u_W) - \ell(u_0)$을 $m(u_0)$과 $m(g)$로 나타내어라.
3. $H = \mathbb{R}^3$이고 $a(v, w) = \langle Kv, w \rangle$, $\ell(w) = 4w_1$, $m(w) = w_1 + w_2 + w_3$이며
   $$
   K = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}
   $$
   이라 하자. $u_W$와 컴플라이언스의 변화를 구하라.
:::

:::solution
$W$는 연속인 선형 범함수의 값이 $0$인 집합이므로 닫힌 부분공간이다.

**1.** $m \ne 0$이므로 $g \ne 0$이고 $m(g) = a(g, g) > 0$이다. 오른쪽의 벡터를 $y$라 하자. $m(y) = m(u_0) - m(u_0) = 0$이므로 $y \in W$이다. 또 모든 $w \in W$에서
$$
a(u_0 - y, w) = \frac{m(u_0)}{m(g)}\,m(w) = 0
$$
이다. 따라서 $y$는 $u_0$의 $W$로의 에너지 사영이고, [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (3)에 의해 $y = u_W$이다.

**2.** 첫 식은 1의 등식에 $J$를 쓴 것이다. $J = \ell$로 두자. $a$가 대칭이므로 $\ell(g) = a(u_0, g) = a(g, u_0) = m(u_0)$이다. 따라서
$$
\ell(u_W) - \ell(u_0) = -\frac{m(u_0)^2}{m(g)}
$$
이다. 이 값은 $0$ 이하이고, $0$인 것은 정확히 $u_0$이 이미 조건 $m(u_0) = 0$을 만족할 때이다.

**3.** $a(v, v) = v_1^2 + (v_1 - v_2)^2 + (v_2 - v_3)^2 + v_3^2$이므로 $v \ne 0$이면 $a(v, v) > 0$이다. 단위구면에서 이 연속함수의 최솟값이 양수이므로 $a$는 강압적이다. $Ku_0 = (4, 0, 0)$의 해는 $u_0 = (3, 2, 1)$이고, $Kg = (1, 1, 1)$의 해는 $g = (\frac32, 2, \frac32)$이다. $m(u_0) = 6$, $m(g) = 5$이므로
$$
\begin{aligned}
u_W &= (3, 2, 1) - \tfrac65\bigl(\tfrac32, 2, \tfrac32\bigr) \\
&= \bigl(\tfrac65, -\tfrac25, -\tfrac45\bigr)
\end{aligned}
$$
이다. 성분의 합은 $0$이다. 컴플라이언스는 $12$에서 $\frac{24}{5}$로 줄고, 변화 $-\frac{36}{5}$은 $-m(u_0)^2/m(g)$와 같다.
:::

:::exercise[정해진 양의 재료를 어디에 더할까]
$\Omega = \{x \in \mathbb{R}^1 : 0 < x_1 < 1\}$이고 $\gamma_0 = 1$, $f = h = J_\Omega1$이라 하자. 상자마다 적분가능한 함수 $\beta : \Omega \to \mathbb{R}$가 $|\beta| \le 1$과 $\int_\Omega \beta = 0$을 만족한다고 하자. 곧 어떤 곳의 전도율을 높이려면 다른 곳에서 그만큼 낮추어야 한다. $u_t$는 전도율이 $1 + t\beta$인 문제의 약한 해이고 $C(t) = \langle J_\Omega1, u_t \rangle$이다.

1. $C'(0) = -\displaystyle\int_\Omega \beta(x)\bigl(\tfrac12 - x_1\bigr)^2\,dx$임을 보여라.
2. 이런 $\beta$ 전체에서 $C'(0)$의 가장 작은 값을 구하고, 그 값을 갖는 $\beta$를 하나 적어라.
3. 2의 답을 말로 설명하라. 재료를 어디에서 어디로 옮긴 것인가?
:::

:::solution
**1.** $u_0$은 $U(x) = \frac12x_1(1 - x_1)$이 주는 원소이다. $U$는 $\overline{\Omega}$에서 연속이고 경계에서 $0$이며 도함수 $\frac12 - x_1$이 유계이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_\Omega U \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_1(J_\Omega U) = J_\Omega(\frac12 - x_1)$이다. $\frac12 - x_1$의 약한 도함수는 $-1$이 주는 원소이므로([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)), [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
&\langle \mathsf{D}_1v, J_\Omega(\tfrac12 - x_1) \rangle \\
&\quad = -\langle v, -J_\Omega1 \rangle = \langle v, J_\Omega1 \rangle
\end{aligned}
$$
이다. 곧 $J_\Omega U$는 $-\operatorname{lap} u = J_\Omega1$의 약한 해이다.

$h = f$이므로 [[derivative-with-respect-to-conductivity|전도율에 대한 미분]]의 (4)에 의해 $C'(0) = -\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}u_0 \rangle$이고, 이것이 적힌 적분이다.

**2.** $y = \frac12 - x_1$로 쓰자. $\int_\Omega \beta = 0$이므로 어떤 실수 $\lambda$를 써도 $C'(0) = -\int_\Omega \beta\,(y^2 - \lambda)$이다. $|\beta| \le 1$이므로
$$
C'(0) \ge -\int_\Omega |y^2 - \lambda|
$$
이고, $y^2 > \lambda$인 곳에서 $\beta = 1$, 다른 곳에서 $\beta = -1$이면 등호가 성립한다. 이 $\beta$가 조건 $\int_\Omega \beta = 0$을 만족하려면 $y^2 > \lambda$인 곳의 길이가 $\frac12$이어야 하므로 $\lambda = \frac{1}{16}$로 잡는다. 곧
$$
\beta(x) = \begin{cases} 1 & (|x_1 - \tfrac12| > \tfrac14) \\ -1 & (|x_1 - \tfrac12| \le \tfrac14) \end{cases}
$$
이다. 이 $\beta$는 상자마다 적분가능하고 조건을 모두 만족한다. 가장 작은 값은
$$
\begin{aligned}
&-2\int_{1/4}^{1/2} y^2\,dy + \int_{-1/4}^{1/4} y^2\,dy \\
&\quad = -\frac{7}{96} + \frac{1}{96} = -\frac{1}{16}
\end{aligned}
$$
이다.

**3.** 가운데 절반에서 재료를 빼어 두 끝의 둘레로 옮겼다. $C'(0)$의 식에서 전도율은 해의 기울기의 제곱 $(\frac12 - x_1)^2$을 곱한 만큼 듣는다. 기울기는 열이 빠져나가는 양 끝에서 가장 크고 가운데에서 $0$이므로, 가운데의 재료는 빼도 컴플라이언스가 거의 늘지 않는다.
:::

:::exercise[컴플라이언스의 이차항]
$a_0$은 힐베르트 공간 $H$ 위의 유계이고 강압적인 쌍선형 형식, $a'$은 유계인 쌍선형 형식, $\ell, J \in \mathscr{L}(H, \mathbb{R})$이라 하자. $a_t = a_0 + ta'$이고, $0$에 가까운 $t$에서 $u_t$는 모든 $v \in H$에서 $a_t(u_t, v) = \ell(v)$인 벡터, $\dot{u}$는 $0$에서의 상태의 도함수, $q$는 $a_0$과 $J$의 수반 상태이다.

1. $t \to 0$일 때
   $$
   \frac{J(u_t) - J(u_0) + t\,a'(u_0, q)}{t^2}
   $$
   가 $-a'(\dot{u}, q)$로 수렴함을 보여라.
2. $a_0$과 $a'$이 대칭이면 $J = \ell$일 때 1의 극한은 $a_0(\dot{u}, \dot{u})$임을 보여라.
3. $a_0$과 $a'$이 대칭이고 $I$가 $0$을 포함하는 열린구간이며 모든 $t \in I$에서 $a_t$가 강압적이라 하자. $t \in I$에서의 값이 $\ell(u_t)$인 함수가 [[convex-function|볼록]]임을 보여라.
4. $H = \mathbb{R}^2$, $a_0(v, w) = 2v_1w_1 - v_1w_2 - v_2w_1 + 2v_2w_2$, $a'(v, w) = v_1w_1$, $\ell(w) = 3w_1$에서 $\ell(u_t)$를 구해 1과 2를 확인하라.
:::

:::solution
$a'$이 유계이므로 모임 $(a_t)$는 $0$에서 고르게 미분가능하고 도함수는 $a'$이다. 하중은 $t$에 관계없으므로 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]]의 (4)에 의해 모든 $v$에서 $a_0(\dot{u}, v) = -a'(u_0, v)$이다.

**1.** [[difference-formula-with-the-perturbed-adjoint|섭동된 수반 상태로 적은 차]]의 (2)를 $a_0$과 $a_t$에 쓰면 $J(u_t) - J(u_0) = -t\,a'(u_t, q)$이다. 따라서 문제의 몫은
$$
-a'\Bigl(\frac{u_t - u_0}{t},\ q\Bigr)
$$
이다. 매개변수를 갖는 약한 문제의 미분의 (4)의 (iii)에 의해 $(u_t - u_0)/t$는 $\dot{u}$로 수렴하고, $a'$은 유계이므로 이 값은 $-a'(\dot{u}, q)$로 수렴한다.

**2.** $a_0$이 대칭이면 $a_0$과 $\ell$의 수반 상태는 $u_0$이다([[adjoint-state|수반 상태]]의 (5)). 그러므로 극한은
$$
-a'(\dot{u}, u_0) = -a'(u_0, \dot{u}) = a_0(\dot{u}, \dot{u})
$$
이다. 첫 등호는 $a'$이 대칭이라는 것이고, 둘째 등호는 $\dot{u}$의 방정식에 $v = \dot{u}$를 넣은 것이다. 이 값은 $0$ 이상이다.

**3.** $t \in I$, $v \in H$에서 $G(t, v) = 2\ell(v) - a_t(v, v)$로 두자. [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (3)을 $a_t$와 $W = H$에 쓰면, 모든 $v$에서 $G(t, v) \le G(t, u_t) = \ell(u_t)$이다. 한편 $v$를 고정하면 $G(t, v)$는 $t$의 일차식이다. $t_1, t_2 \in I$, $0 \le \lambda \le 1$이고 $s = (1 - \lambda)t_1 + \lambda t_2$이면
$$
\begin{aligned}
\ell(u_s) &= G(s, u_s) \\
&= (1 - \lambda)G(t_1, u_s) \\
&\quad + \lambda G(t_2, u_s) \\
&\le (1 - \lambda)\ell(u_{t_1}) + \lambda\ell(u_{t_2})
\end{aligned}
$$
이다. 이것이 볼록이라는 뜻이다.

**4.** $a_0(v, v) = v_1^2 + (v_1 - v_2)^2 + v_2^2$이므로 $a_0$은 강압적이다. $u_t$의 방정식은 $(2 + t)u_1 - u_2 = 3$, $-u_1 + 2u_2 = 0$이고
$$
\ell(u_t) = 3u_1 = \frac{18}{3 + 2t}
$$
이다. $0$에서 이 함수의 값은 $6$, 미분계수는 $-4$이고
$$
\frac{18}{3 + 2t} - 6 + 4t = \frac{8t^2}{3 + 2t}
$$
이므로 $t^2$으로 나눈 극한은 $\frac83$이다.

$u_0 = (2, 1)$이므로 $a'(u_0, u_0) = 4$로 일차항과 맞는다. $\dot{u}$의 방정식은 $2\dot{u}_1 - \dot{u}_2 = -2$, $-\dot{u}_1 + 2\dot{u}_2 = 0$이고 $\dot{u} = (-\frac43, -\frac23)$이다. $a_0(\dot{u}, \dot{u}) = \frac{16}{9} + \frac49 + \frac49 = \frac83$이다.
:::

:::exercise[두 상태의 평균으로 푼 수반 방정식]
$a_0$, $a_1$은 힐베르트 공간 $H$ 위의 유계이고 강압적인 쌍선형 형식, $\ell_0, \ell_1 \in \mathscr{L}(H, \mathbb{R})$이고 $u_0$, $u_1$은 각각의 상태이다. $b$는 유계이고 대칭인 쌍선형 형식, $m \in \mathscr{L}(H, \mathbb{R})$이며 $J(v) = \frac12b(v, v) + m(v)$라 하자. 모든 $v \in H$에서
$$
a_1(v, \bar{q}) = \tfrac12b(u_0 + u_1, v) + m(v)
$$
인 $\bar{q} \in H$를 생각하자.

1. 다음을 보여라. 이차항이 따로 남지 않는다.
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\ = (\ell_1 - \ell_0)(\bar{q}) \\
   &\quad - (a_1 - a_0)(u_0, \bar{q})
   \end{aligned}
   $$
2. $q_1$이 [[difference-formula-with-the-perturbed-adjoint|섭동된 수반 상태로 적은 차]]의 (4)의 벡터이고, $a_1$이 상수 $c_1$로 강압적이며 $|b(v, w)| \le \beta\,\lVert v \rVert\,\lVert w \rVert$이면 $\lVert \bar{q} - q_1 \rVert \le \frac{\beta}{2c_1}\lVert u_1 - u_0 \rVert$임을 보여라.
3. $H = \mathbb{R}$, $a_0(x, y) = 2xy$, $a_1(x, y) = 4xy$, $\ell_0(y) = \ell_1(y) = 8y$, $J(v) = \frac12v^2$에서 $\bar{q}$와 $q_1$을 구하고, 두 공식이 같은 값을 주는지 확인하라.
4. $\bar{q}$를 쓰는 공식이 계산에서 불편한 점은 무엇인가?
:::

:::solution
$\bar{q}$는 $a_1$과, 오른쪽의 범함수의 수반 상태이므로 정확히 하나 있다([[adjoint-state|수반 상태]]의 (1)).

**1.** $b$가 대칭이므로 $b(u_1, u_1) - b(u_0, u_0) = b(u_0 + u_1, u_1 - u_0)$이다. 따라서
$$
\begin{aligned}
&J(u_1) - J(u_0) \\
&\ = \tfrac12b(u_0 + u_1, u_1 - u_0) \\
&\quad + m(u_1 - u_0) \\
&\ = a_1(u_1 - u_0, \bar{q}) \\
&\ = \ell_1(\bar{q}) - a_1(u_0, \bar{q})
\end{aligned}
$$
이다. 여기에서 $\ell_0(\bar{q}) - a_0(u_0, \bar{q}) = 0$을 빼면 구하는 식이다.

**2.** $q_1$은 모든 $v$에서 $a_1(v, q_1) = b(u_0, v) + m(v)$를 만족한다. 두 방정식을 빼면
$$
a_1(v, \bar{q} - q_1) = \tfrac12b(u_1 - u_0, v)
$$
이다. $v = \bar{q} - q_1$을 넣으면
$$
\begin{aligned}
&c_1\lVert \bar{q} - q_1 \rVert^2 \\
&\quad \le \tfrac{\beta}{2}\lVert u_1 - u_0 \rVert\,\lVert \bar{q} - q_1 \rVert
\end{aligned}
$$
이다. $\bar{q} = q_1$이면 결론은 분명하고, 아니면 $\lVert \bar{q} - q_1 \rVert$로 나누면 된다.

**3.** $2u_0 = 8$, $4u_1 = 8$이므로 $u_0 = 4$, $u_1 = 2$이고 $J(u_1) - J(u_0) = 2 - 8 = -6$이다. $4\bar{q} = \frac12(4 + 2) = 3$이므로 $\bar{q} = \frac34$이고, 1의 오른쪽은 $-2 \cdot 4 \cdot \frac34 = -6$이다. $4q_1 = 4$이므로 $q_1 = 1$이고, 섭동된 수반 상태로 적은 차의 (4)의 오른쪽은 $-2 \cdot 4 \cdot 1 + \frac12(2 - 4)^2 = -6$이다. 세 값이 같다.

**4.** $\bar{q}$의 방정식에는 $u_1$이 들어 있다. $u_1$을 이미 알면 $J(u_1)$도 바로 알 수 있으므로, 이 공식은 값을 구하는 데보다 차를 어림하는 데 쓸모가 있다. 2에 의해 $u_1$이 $u_0$에 가까우면 $\bar{q}$를 $q_1$로 바꾸어도 많이 틀리지 않는다.
:::

:::exercise[한 방향만 단단하게 만들기]
$a_0$은 힐베르트 공간 $H$ 위의 유계이고 강압적인 쌍선형 형식이고 대칭이 아니어도 된다. $\ell, m, J \in \mathscr{L}(H, \mathbb{R})$이고 $\kappa \ge 0$이며
$$
a_\kappa(v, w) = a_0(v, w) + \kappa\,m(v)m(w)
$$
라 하자. $u_\kappa$는 모든 $v$에서 $a_\kappa(u_\kappa, v) = \ell(v)$인 벡터, $q_0$은 $a_0$과 $J$의 수반 상태, $g$는 모든 $v$에서 $a_0(g, v) = m(v)$인 벡터이다.

1. $m(g) \ge 0$이고 $m(u_\kappa) = \dfrac{m(u_0)}{1 + \kappa\,m(g)}$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &J(u_\kappa) - J(u_0) \\
   &\quad = -\frac{\kappa\,m(u_0)\,m(q_0)}{1 + \kappa\,m(g)}
   \end{aligned}
   $$
3. 섭동되지 않은 상태와 수반 상태만으로 쓴 일차 어림 $-\kappa\,m(u_0)m(q_0)$과 견주어라. $m(u_0)m(q_0) \ne 0$이면, $\kappa$가 한없이 커질 때 둘은 각각 어떻게 되는가?
4. 문제 "합이 0 이라는 조건을 붙이기"의 3의 자료와 $J(v) = v_3$에서 $J(u_\kappa)$를 구하고, $\kappa$가 한없이 커질 때의 극한을 그 문제의 $u_W$로 확인하라.
:::

:::solution
$\kappa\,m(v)^2 \ge 0$이므로 $a_\kappa$도 $a_0$과 같은 상수로 강압적이고, $u_\kappa$는 정확히 하나 있다.

**1.** $m(g) = a_0(g, g) \ge 0$이다. $u_\kappa$의 방정식은 모든 $v$에서
$$
a_0(u_\kappa, v) = \ell(v) - \kappa\,m(u_\kappa)\,m(v)
$$
이다. 오른쪽은 $a_0(u_0 - \kappa\,m(u_\kappa)g,\ v)$와 같으므로 해의 유일성에 의해
$$
u_\kappa = u_0 - \kappa\,m(u_\kappa)\,g
$$
이다. 양변에 $m$을 쓰면 $(1 + \kappa\,m(g))\,m(u_\kappa) = m(u_0)$이다.

**2.** [[difference-formula-with-the-perturbed-adjoint|섭동된 수반 상태로 적은 차]]의 (2)에서 하중은 그대로이므로
$$
\begin{aligned}
J(u_\kappa) - J(u_0) &= -(a_\kappa - a_0)(u_\kappa, q_0) \\
&= -\kappa\,m(u_\kappa)\,m(q_0)
\end{aligned}
$$
이다. 1을 넣으면 된다.

**3.** 일차 어림은 정확한 값의 $1 + \kappa\,m(g)$배이다. $m(u_0) \ne 0$이면 $m \ne 0$이므로 $g \ne 0$이고 $m(g) > 0$이다. 따라서 $\kappa$가 한없이 커지면 일차 어림의 절댓값은 한없이 커지지만, 정확한 차는 $-m(u_0)m(q_0)/m(g)$로 수렴한다. 형식을 크게 바꿀 때에는 섭동되지 않은 상태로 쓴 어림을 믿을 수 없다.

**4.** $J(v) = v_3$이면 $Kq_0 = (0, 0, 1)$이고 $q_0 = (\frac14, \frac12, \frac34)$이므로 $m(q_0) = \frac32$이다. $m(u_0) = 6$, $m(g) = 5$, $J(u_0) = 1$이므로
$$
\begin{aligned}
J(u_\kappa) &= 1 - \frac{9\kappa}{1 + 5\kappa} \\
&= \frac{1 - 4\kappa}{1 + 5\kappa}
\end{aligned}
$$
이다. $\kappa$가 한없이 커지면 $-\frac45$로 수렴하고, 이것은 $u_W = (\frac65, -\frac25, -\frac45)$의 셋째 성분이다. 조건 $m(v) = 0$을 어기는 데 큰 값을 매기면 조건을 붙인 문제에 가까워진다.
:::
