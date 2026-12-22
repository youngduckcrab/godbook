---
written_by: Claude
status: reviewed
sources:
  - ref: guichard-calculus-online
    loc: "16.8 Stokes's Theorem, Exercise 16.8.7 (문제 '두 그래디언트의 외적의 유량'의 1번에 나오는, 닫힌 곡선 위에서 f grad g + g grad f 의 선적분이 0 이라는 것)"
added: 2026-12-22
---

:::exercise[포물면 조각의 넓이와 제곱거리의 평균]
$0 \le t_1 \le \sqrt{3}$, $0 \le t_2 \le 2\pi$에서
$$
c(t) = \Bigl(t_1\cos t_2,\ t_1\sin t_2,\ \frac{t_1^2}{2}\Bigr)
$$
으로 정한 $2$-입방체 $c$를 생각하자.

1. $c$의 넓이를 구하라.
2. $\int_c (x_1^2 + x_2^2)\,dA$를 구하고, 이것을 넓이로 나눈 값을 구하라.
:::

:::solution
$\partial_1c(t) = (\cos t_2, \sin t_2, t_1)$이고 $\partial_2c(t) = (-t_1\sin t_2, t_1\cos t_2, 0)$이므로
$$
\begin{aligned}
&\partial_1c(t) \times \partial_2c(t) \\
&\quad = (-t_1^2\cos t_2, -t_1^2\sin t_2, t_1), \\
&\lVert \partial_1c(t) \times \partial_2c(t) \rVert \\
&\quad = t_1\sqrt{1 + t_1^2}
\end{aligned}
$$
이다. 적분은 [[surface-integral-of-a-function|함수의 면적분]]의 (6)으로 계산한다.

1. $\frac{1}{3}(1 + s^2)^{3/2}$의 도함수가 $s\sqrt{1 + s^2}$이므로 넓이는
   $$
   \begin{aligned}
   &2\pi\int_0^{\sqrt{3}} s\sqrt{1 + s^2}\,ds \\
   &\quad = \frac{2\pi}{3}(8 - 1) = \frac{14\pi}{3}
   \end{aligned}
   $$
   이다.
2. $x_1^2 + x_2^2 = t_1^2$이다. $u = \sqrt{1 + s^2}$으로 바꾸면 $s\,ds$는 $u\,du$가 되고 $s^2 = u^2 - 1$이므로
   $$
   \begin{aligned}
   &\int_c (x_1^2 + x_2^2)\,dA \\
   &\quad = 2\pi\int_0^{\sqrt{3}} s^3\sqrt{1 + s^2}\,ds \\
   &\quad = 2\pi\int_1^2 (u^2 - 1)u^2\,du \\
   &\quad = 2\pi\Bigl(\frac{31}{5} - \frac{7}{3}\Bigr) = \frac{116\pi}{15}
   \end{aligned}
   $$
   이다. 넓이로 나누면 $\frac{116}{15} \cdot \frac{3}{14} = \frac{58}{35}$이다.

$x_1^2 + x_2^2$은 이 조각에서 $0$부터 $3$까지의 값을 갖는데 평균은 가운데 값 $\frac{3}{2}$보다 조금 크다. 바깥쪽이 더 가팔라서 넓이가 더 많이 들어가기 때문이다.
:::

:::exercise[구면을 지나는 일차 벡터장의 유량]
$r > 0$이고 $s_{0,r}$은 중심이 $0_{\mathbb{R}^3}$인 구면 입방체이다.

1. $i, j \in \{1, 2, 3\}$일 때 다음을 보여라.
   $$
   \begin{aligned}
   &\int_{s_{0,r}} x_ix_j\,dA \\
   &\ = \begin{cases}
   \dfrac{4\pi r^4}{3} & (i = j), \\[2ex]
   0 & (i \ne j)
   \end{cases}
   \end{aligned}
   $$
2. $M$이 성분이 $m_{i,j}$인 $3 \times 3$ 실행렬이고 $F(x) = Mx$이면, $F$가 $s_{0,r}$을 지나는 유량이
   $$
   \frac{4\pi r^3}{3}\,(m_{1,1} + m_{2,2} + m_{3,3})
   $$
   임을 보여라.
3. $a$, $b$, $c$가 실수이고 $F(x) = (ax_1 + 5x_2, bx_2 - x_3, cx_3 + 7x_1)$일 때 유량이 $0$이 되는 조건을 구하라.
:::

:::solution
1. [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (3)의 (i)과 [[surface-integral-of-a-function|함수의 면적분]]의 (6)에 의해 구하는 적분은 $r^4$에
   $$
   \int_{-\pi/2}^{\pi/2}\!\int_0^{2\pi} y_iy_j\cos u\,dv\,du
   $$
   를 곱한 것이다. 여기서 $y = (\cos u\cos v, \cos u\sin v, \sin u)$이다. $i \ne j$이면 $v$에 대한 적분에 $\int_0^{2\pi} \cos v\sin v\,dv$, $\int_0^{2\pi} \cos v\,dv$, $\int_0^{2\pi} \sin v\,dv$ 가운데 하나가 곱해져 있어 $0$이다. $i = j = 3$이면
   $$
   2\pi\int_{-\pi/2}^{\pi/2} (\sin u)^2\cos u\,du = \frac{4\pi}{3}
   $$
   이다. $i = j = 1$이면 $\int_0^{2\pi} (\cos v)^2\,dv = \pi$이므로
   $$
   \begin{aligned}
   &\pi\int_{-\pi/2}^{\pi/2} (\cos u)^3\,du \\
   &\ = \pi\int_{-\pi/2}^{\pi/2} \bigl(1 - (\sin u)^2\bigr) \\
   &\qquad\qquad \cdot \cos u\,du \\
   &\ = \pi\Bigl(2 - \frac{2}{3}\Bigr) = \frac{4\pi}{3}
   \end{aligned}
   $$
   이고, $i = j = 2$이면 $\cos v$가 $\sin v$로 바뀔 뿐이라 같은 값이다.
2. [[flux-through-a-surface|벡터장의 유량]]의 (6)의 (i)에 의해 유량은 $\frac{1}{r}\int_{s_{0,r}} \langle Mx, x \rangle\,dA$이고, $\langle Mx, x \rangle$는 아홉 항 $m_{i,j}x_ix_j$의 합이다. "함수의 면적분"의 (2)와 1번에 의해 $i = j$인 세 항만 남고, 그 값은
   $$
   \frac{1}{r} \cdot \frac{4\pi r^4}{3}\,(m_{1,1} + m_{2,2} + m_{3,3})
   $$
   이다.
3. 대각성분은 $a$, $b$, $c$이므로 $a + b + c = 0$이다. $5$, $-1$, $7$은 유량에 영향을 주지 않는다.

$F$의 발산은 상수 $m_{1,1} + m_{2,2} + m_{3,3}$이고 $\frac{4\pi r^3}{3}$은 공의 부피이다. 유량이 이 둘의 곱이 되었다.
:::

:::exercise[삼각형에서 확인하는 고전적 스토크스 정리]
$0 \le t_1, t_2 \le 1$에서
$$
c(t) = (1 - t_1,\ t_1(1 - t_2),\ t_1t_2)
$$
이고 $F(x) = (x_2^2, x_3^2, x_1^2)$이라 하자.

1. $c$의 상이 세 꼭짓점이 $e_1$, $e_2$, $e_3$인 삼각형임을 보이고, $c$의 네 변이 무엇인지 말하라.
2. $\operatorname{curl} F$가 $c$를 지나는 유량을 정의에서 계산하라.
3. 네 변의 선적분을 계산하여 [[classical-stokes-theorem|고전적 스토크스 정리]]의 (2)를 확인하라.
:::

:::solution
1. $c(t)$의 세 좌표는 $0$ 이상이고 합이 $1$이므로 상은 삼각형에 포함된다. 거꾸로 $x$가 삼각형의 점이고 $x_1 \ne 1$이면 $t_1 = 1 - x_1$, $t_2 = \frac{x_3}{1 - x_1}$에서 $c(t) = x$이고, $x_1 = 1$이면 $t_1 = 0$에서 $c(t) = e_1$이다. 네 변은
   $$
   \begin{aligned}
   \alpha_1(t) &= (1 - t, t, 0), \\
   \alpha_2(t) &= (0, 1 - t, t), \\
   \alpha_3(t) &= (1 - t, 0, t), \\
   \alpha_4(t) &= (1, 0, 0)
   \end{aligned}
   $$
   이다. 차례로 $e_1$에서 $e_2$, $e_2$에서 $e_3$, $e_1$에서 $e_3$으로 가는 선분과 한 점 $e_1$이다.
2. $\operatorname{curl} F(x) = (-2x_3, -2x_1, -2x_2)$이다. $\partial_1c(t) = (-1, 1 - t_2, t_2)$이고 $\partial_2c(t) = (0, -t_1, t_1)$이므로 $\partial_1c(t) \times \partial_2c(t) = (t_1, t_1, t_1)$이다. 삼각형에서는 $x_1 + x_2 + x_3 = 1$이므로 [[flux-through-a-surface|벡터장의 유량]]의 (1)의 피적분함수는 $-2t_1$이고, 유량은
   $$
   \int_0^1\!\int_0^1 (-2t_1)\,dt_1\,dt_2 = -1
   $$
   이다.
3. $\int_{\alpha_1} F = \int_0^1 (-t^2 + 0)\,dt = -\frac{1}{3}$이다. $\alpha_1'(t) = (-1, 1, 0)$이고 $F(\alpha_1(t)) = (t^2, 0, (1 - t)^2)$이기 때문이다. 같은 방법으로
   $$
   \begin{aligned}
   &\int_{\alpha_2} F = \int_0^1 (-t^2)\,dt = -\frac{1}{3}, \\
   &\int_{\alpha_3} F = \int_0^1 (1 - t)^2\,dt = \frac{1}{3}
   \end{aligned}
   $$
   이고 $\alpha_4$의 몫은 $0$이다. $\alpha_3$과 $\alpha_4$에는 빼기가 붙으므로 합은
   $$
   -\frac{1}{3} - \frac{1}{3} - \frac{1}{3} - 0 = -1
   $$
   이다. 2번과 같다.
:::

:::exercise[두 그래디언트의 외적의 유량]
$U$는 $\mathbb{R}^3$의 열린집합, $f : U \to \mathbb{R}$는 연속미분가능한 함수, $g : U \to \mathbb{R}$는 두 번 연속미분가능한 함수이다. $c$는 상이 $U$에 포함되는 두 번 연속미분가능한 $2$-입방체이고 $\Gamma$는 그 네 변의 곡선열이다. $G = \operatorname{grad} f \times \operatorname{grad} g$로 쓰자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \int_c {\operatorname{fl}_G} &= \int_\Gamma f\operatorname{grad} g \\
   &= -\int_\Gamma g\operatorname{grad} f
   \end{aligned}
   $$
2. $U$가 구면 $\{x \in \mathbb{R}^3 : \lVert x - p \rVert = r\}$를 포함하면 $G$가 구면 입방체 $s_{p,r}$를 지나는 유량이 $0$임을 보여라.
3. $0 \le t_1 \le 1$, $0 \le t_2 \le 2\pi$에서 $c(t) = (t_1\cos t_2, t_1\sin t_2, 1 - t_1^2)$일 때, 벡터장 $(0, 0, 3x_1^2)$이 $c$를 지나는 유량을 선적분으로 구하라.
:::

:::solution
1. $f\operatorname{grad} g$는 연속미분가능한 벡터장이고, [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (7)의 (iii)과 (6)의 (i)에 의해
   $$
   \begin{aligned}
   &\operatorname{curl}(f\operatorname{grad} g) \\
   &\ = f\operatorname{curl}(\operatorname{grad} g) \\
   &\qquad + \operatorname{grad} f \times \operatorname{grad} g \\
   &\ = G
   \end{aligned}
   $$
   이다. [[classical-stokes-theorem|고전적 스토크스 정리]]의 (2)를 $f\operatorname{grad} g$에 쓰면 첫째 등식이다.

   $f\operatorname{grad} g + g\operatorname{grad} f = \operatorname{grad}(fg)$이므로 둘째 등식은 $\int_\Gamma \operatorname{grad}(fg) = 0$이라는 말이다. [[boundary-of-a-cube|입방체의 경계]]의 (5)와 [[stokes-theorem|스토크스 정리]]의 (2), [[boundary-of-a-boundary|경계의 경계]]의 (3)에 의해
   $$
   \begin{aligned}
   \int_\Gamma \operatorname{grad}(fg) &= \int_{\partial c} d(fg) \\
   &= \int_{\partial(\partial c)} fg = 0
   \end{aligned}
   $$
   이다.
2. $G = \operatorname{curl}(f\operatorname{grad} g)$이므로 고전적 스토크스 정리의 (3)이다. $U$가 구면의 안쪽을 포함할 필요는 없다.
3. $f(x) = x_1^3$, $g(x) = x_2$로 두면 $G = (3x_1^2, 0, 0) \times (0, 1, 0) = (0, 0, 3x_1^2)$이다. $c$의 두 변 $\alpha_1(t) = c((t, 0))$과 $\alpha_3(t) = c((t, 2\pi))$는 같은 곡선이라 $\Gamma$에서 지워지고, $\alpha_4$는 값이 $(0, 0, 1)$인 상수 곡선이다. 남는 것은 $\alpha_2(t) = (\cos t, \sin t, 0)$이므로 유량은
   $$
   \begin{aligned}
   &\int_{\alpha_2} f\operatorname{grad} g \\
   &\ = \int_0^{2\pi} (\cos t)^3\cos t\,dt \\
   &\ = \frac{3\pi}{4}
   \end{aligned}
   $$
   이다. $(\cos t)^4 = \frac{3}{8} + \frac{1}{2}\cos 2t + \frac{1}{8}\cos 4t$를 썼다.

3번의 답에는 포물면의 높이 $1 - t_1^2$이 쓰이지 않았다. 테두리가 같은 원이면 어떤 곡면이어도 같은 값이다.
:::

:::exercise[원판과 구면 모자를 지나는 역제곱 벡터장]
$x \ne 0_{\mathbb{R}^3}$에서 $E(x) = \lVert x \rVert^{-3}x$라 하자. $h$, $R$은 양수이고 $\rho = \sqrt{h^2 + R^2}$이다. $0 \le t_1 \le R$, $0 \le t_2 \le 2\pi$에서 $c(t) = (t_1\cos t_2, t_1\sin t_2, h)$로 정한 원판을 생각하자. $\sin\alpha = h/\rho$인 $0 < \alpha < \pi/2$를 잡고, 구면 입방체 $s_{0,\rho}$를 위도 $t_2$가 $\alpha \le t_2 \le \pi/2$인 점으로 제한한 것을 $k$, $-\pi/2 \le t_2 \le \alpha$인 점으로 제한한 것을 $l$이라 하자.

1. $E$가 $c$, $k$, $l$을 지나는 유량을 각각 구하라.
2. $\partial c$, $\partial k$, $-\partial l$의 적분이 모두 같음을 보여라.
3. 1번에서 $c$와 $k$의 유량이 같은 까닭을, 계산하지 않고 $E$의 벡터 퍼텐셜로 설명하라. $c$와 $-l$의 유량이 다르다는 것은 무엇을 말해 주는가?
:::

:::solution
1. 원판에서는 $\partial_1c(t) \times \partial_2c(t) = (0, 0, t_1)$이고 $\lVert c(t) \rVert = \sqrt{t_1^2 + h^2}$이므로 [[flux-through-a-surface|벡터장의 유량]]의 (1)에 의해
   $$
   \begin{aligned}
   \int_c {\operatorname{fl}_E} &= 2\pi\int_0^R \frac{hs}{(s^2 + h^2)^{3/2}}\,ds \\
   &= 2\pi h\Bigl(\frac{1}{h} - \frac{1}{\rho}\Bigr) \\
   &= 2\pi\Bigl(1 - \frac{h}{\rho}\Bigr)
   \end{aligned}
   $$
   이다. $-(s^2 + h^2)^{-1/2}$의 도함수가 $s\,(s^2 + h^2)^{-3/2}$이기 때문이다.

   구면 조각에서는 $N(x) = \rho^{-1}x$가 "벡터장의 유량"의 (2)의 (ii)의 가정을 만족한다([[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (2)). 구면 위에서 $\langle E(x), N(x) \rangle = \rho^{-3} \cdot \rho^{-1} \cdot \rho^2 = \rho^{-2}$으로 일정하므로 유량은 넓이를 $\rho^2$으로 나눈 것이고, "구면과 원환면의 넓이"의 (4)의 (ii)에 의해
   $$
   \begin{aligned}
   \int_k {\operatorname{fl}_E} &= 2\pi(1 - \sin\alpha) \\
   &= 2\pi\Bigl(1 - \frac{h}{\rho}\Bigr), \\
   \int_l {\operatorname{fl}_E} &= 2\pi(\sin\alpha + 1) \\
   &= 2\pi\Bigl(1 + \frac{h}{\rho}\Bigr)
   \end{aligned}
   $$
   이다.
2. $\rho\cos\alpha = R$이고 $\rho\sin\alpha = h$이다. $0 \le t \le 2\pi$에서 $te_1$에서의 값이 $(R\cos t, R\sin t, h)$인 $1$-입방체를 $q$라 하자. [[boundary-of-a-cube|입방체의 경계]]의 (6)을 쓴다. $c_2^+ = c_2^-$이고 $c_1^-$는 상수 입방체이며 $c_1^+ = q$의 계수는 $1$이므로, $\partial c$와 $q$의 적분이 같다. $k_1^+ = k_1^-$이고 $k_2^+$는 북극의 상수 입방체이며 $k_2^- = q$의 계수는 $1$이므로, $\partial k$와 $q$의 적분이 같다. $l_1^+ = l_1^-$이고 $l_2^-$는 남극의 상수 입방체이며 $l_2^+ = q$의 계수는 $-1$이므로, $\partial l$과 $-q$의 적분이 같다.
3. $V = \{x \in \mathbb{R}^3 : x_3 > 0\}$은 볼록인 열린집합이므로 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)에 의해 별 모양이고, 원점을 품지 않는다. [[no-vector-potential-from-flux|유량이 0 이 아니면 벡터 퍼텐셜이 없다]]의 (3)의 (iv)에 의해 $V$ 위의 연속미분가능한 벡터장 $G$가 있어 $\operatorname{curl} G = E|_V$이다. $c$와 $k$의 상은 $V$에 포함되고 두 경계의 적분이 같으므로 [[classical-stokes-theorem|고전적 스토크스 정리]]의 (4)를 $G$에 쓰면 두 유량이 같다.

   $-l$을 지나는 유량은 $-2\pi\bigl(1 + \frac{h}{\rho}\bigr)$로 음수이고 $c$의 유량은 양수이다. $c$와 $-l$은 원점을 뺀 $\mathbb{R}^3$ 안에 있고 경계의 적분이 같으므로, $E$가 원점을 뺀 $\mathbb{R}^3$ 전체에서 벡터 퍼텐셜을 가진다면 같은 정리의 (4)와 어긋난다. 곧 그런 벡터 퍼텐셜은 없다.
:::

:::exercise[컬이 일차식일 때의 순환]
[[curl-as-circulation-density|컬은 단위 넓이당 순환]]의 기호 $\zeta_r$, $\nu = u \times w$를 쓴다. $F$는 $\mathbb{R}^3$ 위의 연속미분가능한 벡터장이다.

1. $q \in \mathbb{R}^3$과 선형사상 $L : \mathbb{R}^3 \to \mathbb{R}^3$이 있어 모든 $x$에서 $\operatorname{curl} F(x) = q + Lx$이면, 모든 $p$, $u$, $w$와 모든 $r > 0$에서
   $$
   \frac{1}{\pi r^2}\int_{\zeta_r} F = \langle \operatorname{curl} F(p), \nu \rangle
   $$
   임을 보여라.
2. $F(x) = (0, x_1^3, 0)$일 때
   $$
   \begin{aligned}
   &\frac{1}{\pi r^2}\int_{\zeta_r} F \\
   &\ = 3p_1^2\,\nu_3 + \frac{3r^2}{4}(u_1^2 + w_1^2)\,\nu_3
   \end{aligned}
   $$
   임을 보여라. 1번의 등식이 이 $F$에서도 모든 $p$, $u$, $w$, $r$에서 성립하는가?
:::

:::solution
$\partial_1d_r(t) = \cos t_2\,u + \sin t_2\,w$이고 $\partial_2d_r(t) = t_1(-\sin t_2\,u + \cos t_2\,w)$이므로 두 벡터의 외적은 $t_1\bigl((\cos t_2)^2 + (\sin t_2)^2\bigr)\,u \times w = t_1\nu$이고 노름은 $t_1$이다. "컬은 단위 넓이당 순환"의 (1)에 의해
$$
\begin{aligned}
&\int_{\zeta_r} F \\
&\ = \int_0^r\!\int_0^{2\pi} \langle \operatorname{curl} F(d_r(t)), \nu \rangle \\
&\qquad\qquad \cdot t_1\,dt_2\,dt_1
\end{aligned}
$$
이다.

1. $d_r(t) = p + t_1(\cos t_2\,u + \sin t_2\,w)$이므로
   $$
   \begin{aligned}
   &\langle \operatorname{curl} F(d_r(t)), \nu \rangle \\
   &\ = \langle \operatorname{curl} F(p), \nu \rangle \\
   &\qquad + t_1\cos t_2\,\langle Lu, \nu \rangle \\
   &\qquad + t_1\sin t_2\,\langle Lw, \nu \rangle
   \end{aligned}
   $$
   이다. $t_2$에 대하여 $[0, 2\pi]$에서 적분하면 뒤의 두 항은 $0$이 되고, 남는 것은 $\langle \operatorname{curl} F(p), \nu \rangle \cdot 2\pi\int_0^r t_1\,dt_1 = \pi r^2\,\langle \operatorname{curl} F(p), \nu \rangle$이다.
2. $\operatorname{curl} F(x) = (0, 0, 3x_1^2)$이므로 피적분함수는
   $$
   \begin{aligned}
   &3\nu_3\bigl(p_1 + t_1(u_1\cos t_2 \\
   &\qquad\qquad + w_1\sin t_2)\bigr)^2\,t_1
   \end{aligned}
   $$
   이다. 제곱을 펼쳐 $t_2$에 대하여 적분하면 $\cos t_2$, $\sin t_2$, $\cos t_2\sin t_2$가 든 항은 $0$이 되고 $(\cos t_2)^2$과 $(\sin t_2)^2$은 각각 $\pi$를 내므로
   $$
   \begin{aligned}
   &\int_{\zeta_r} F \\
   &\ = 3\nu_3\int_0^r \bigl(2\pi p_1^2\,t_1 \\
   &\qquad\qquad + \pi(u_1^2 + w_1^2)\,t_1^3\bigr)\,dt_1 \\
   &\ = 3\nu_3\Bigl(\pi r^2p_1^2 \\
   &\qquad\qquad + \frac{\pi r^4}{4}(u_1^2 + w_1^2)\Bigr)
   \end{aligned}
   $$
   이다. $\pi r^2$으로 나누면 구하는 식이다. 첫 항이 $\langle \operatorname{curl} F(p), \nu \rangle$이다. $u = e_1$, $w = e_2$이면 $\nu_3 = 1$이고 둘째 항이 $\frac{3r^2}{4} > 0$이므로 1번의 등식은 성립하지 않는다. $r$이 작아지면 둘째 항이 $0$으로 가는 것은 "컬은 단위 넓이당 순환"의 (3)과 맞는다.
:::

:::exercise[넓이와 유량에 관한 틀린 주장 셋]
다음 주장은 모두 거짓이다. 각각 반례를 들어라.

1. 두 번 연속미분가능한 두 $2$-입방체의 경계의 적분이 같으면 두 입방체의 넓이가 같다.
2. $\mathbb{R}^3$ 위의 연속미분가능한 벡터장 $F$와 두 번 연속미분가능한 $2$-입방체 $c$에서 $\int_{\partial c} {\operatorname{wk}_F} = 0$이면, $c$의 정의역의 모든 점 $t$에서 $\operatorname{curl} F(c(t))$는 $\partial_1c(t) \times \partial_2c(t)$와 수직이다.
3. $\lambda > 0$이고 $\psi(x) = \lambda x$이면, $\mathbb{R}^3$ 위의 모든 벡터장 $F$와 모든 $2$-입방체 $c$에서 $F$가 $\psi \circ c$를 지나는 유량은 $c$를 지나는 유량의 $\lambda^2$배이다.
:::

:::solution
1. $r > 0$이라 하자. $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$의 수평 원판 $c(t) = (t_1\cos t_2, t_1\sin t_2, 0)$과, 구면 입방체 $s_{0,r}$을 $0 \le t_2 \le \pi/2$로 제한한 반구 $k$를 잡는다. $te_1$에서의 값이 $(r\cos t, r\sin t, 0)$인 $1$-입방체를 $q$라 하자($0 \le t \le 2\pi$). $\partial c$에서는 $c_2^+ = c_2^-$가 지워지고 $c_1^-$가 상수 입방체이며 $c_1^+ = q$의 계수가 $1$이다. $\partial k$에서는 $k_1^+ = k_1^-$가 지워지고 $k_2^+$가 상수 입방체이며 $k_2^- = q$의 계수가 $1$이다. [[boundary-of-a-cube|입방체의 경계]]의 (6)에 의해 $\partial c$와 $\partial k$는 모두 $q$와 적분이 같다. 그런데 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (6)의 (ii)와 (4)의 (ii)에 의해 넓이는 각각 $\pi r^2$과 $2\pi r^2$이다.
2. $F(x) = \bigl(0, \frac{x_1^2}{2}, 0\bigr)$이면 $\operatorname{curl} F(x) = (0, 0, x_1)$이다. $-1 \le t_1, t_2 \le 1$에서 $c(t) = (t_1, t_2, 0)$이라 하면 외적은 $(0, 0, 1)$이고, [[classical-stokes-theorem|고전적 스토크스 정리]]의 (1)에 의해
   $$
   \int_{\partial c} {\operatorname{wk}_F} = \int_{-1}^1\!\int_{-1}^1 t_1\,dt_1\,dt_2 = 0
   $$
   이다. 그러나 $\operatorname{curl} F(c(t))$와 외적의 내적은 $t_1$이고, $t_1 \ne 0$이면 $0$이 아니다.
3. $F(x) = x$, $c = s_{0,1}$로 둔다. $\psi \circ c = s_{0,\lambda}$이다. [[flux-through-a-surface|벡터장의 유량]]의 (6)의 (i)에 의해 반지름이 $r$인 구면 입방체를 지나는 $F$의 유량은 $\frac{1}{r} \cdot r^2 \cdot 4\pi r^2 = 4\pi r^3$이다. 따라서 $\psi \circ c$의 유량은 $c$의 유량의 $\lambda^3$배이고, $\lambda \ne 1$이면 $\lambda^2$배가 아니다. $\lambda^2$배가 되는 것은 넓이이다([[surface-integral-of-a-function|함수의 면적분]]의 (8)의 (ii)). 유량에서는 $F$를 재는 자리도 $c(t)$에서 $\lambda c(t)$로 옮겨 간다.
:::
