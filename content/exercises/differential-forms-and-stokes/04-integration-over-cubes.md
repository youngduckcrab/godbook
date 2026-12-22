---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, 7.3 Exercises 의 22(c), trench_real_analysis.tex:36384–36395 — 원점이 중심인 위쪽 반공 위의 z² 의 적분을 묻는다. 문제 '공에서 원뿔 위쪽만 남긴 조각'의 α = 0 은 같은 반공이고, 적분하는 함수가 다르다"
added: 2026-12-22
---

:::exercise[휘어진 2-입방체 위의 두 형식]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 2\}$에서
$$
c(t) = (t_1 + t_2,\ t_1t_2,\ t_2^2)
$$
으로 정한 $\mathbb{R}^3$의 $2$-입방체 $c$를 생각하자.

1. $\int_c x_1\,dx_2 \wedge dx_3$을 구하라.
2. $\int_c x_3\,dx_1 \wedge dx_2$를 구하라.
3. $\int_c (3x_1\,dx_2 \wedge dx_3 + 6x_3\,dx_2 \wedge dx_1)$을 구하라.
:::

:::solution
$\partial_1c(t) = (1, t_2, 0)$, $\partial_2c(t) = (1, t_1, 2t_2)$이다. [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (i)에 쓰는 행렬식은
$$
\begin{gathered}
\det \begin{bmatrix} t_2 & t_1 \\ 0 & 2t_2 \end{bmatrix} = 2t_2^2, \\
\det \begin{bmatrix} 1 & 1 \\ t_2 & t_1 \end{bmatrix} = t_1 - t_2
\end{gathered}
$$
이다. 위의 것이 $dx_2 \wedge dx_3$, 아래의 것이 $dx_1 \wedge dx_2$의 몫이다. $T$ 위의 적분은 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)로 계산한다.

**1.**
$$
\begin{aligned}
&\int_c x_1\,dx_2 \wedge dx_3 \\
&\quad = \int_0^2 \Bigl( \int_0^1 (s + t) \cdot 2t^2\,ds \Bigr)\,dt \\
&\quad = \int_0^2 (t^2 + 2t^3)\,dt \\
&\quad = \frac{8}{3} + 8 = \frac{32}{3}
\end{aligned}
$$
이다.

**2.**
$$
\begin{aligned}
&\int_c x_3\,dx_1 \wedge dx_2 \\
&\quad = \int_0^2 \Bigl( \int_0^1 t^2(s - t)\,ds \Bigr)\,dt \\
&\quad = \int_0^2 \Bigl( \frac{t^2}{2} - t^3 \Bigr)\,dt \\
&\quad = \frac{4}{3} - 4 = -\frac{8}{3}
\end{aligned}
$$
이다. $x_3$은 $c$의 상에서 $0$ 이상이지만 $t_1 < t_2$인 곳에서 행렬식이 음수이므로 적분이 음수가 될 수 있다.

**3.** $dx_2 \wedge dx_1 = -dx_1 \wedge dx_2$이므로 입방체 위의 적분의 (2)에 의해 구하는 값은
$$
3 \cdot \frac{32}{3} - 6 \cdot \Bigl(-\frac{8}{3}\Bigr) = 48
$$
이다.
:::

:::exercise[정육면체를 눌러 만든 사면체]
$T$를 $(0, 0, 0)$과 $(1, 1, 1)$이 정하는 $\mathbb{R}^3$의 닫힌 상자라 하고, $g : \mathbb{R}^3 \to \mathbb{R}^3$을
$$
\begin{aligned}
g(x) = (&x_1(1 - x_2), \\
&x_1x_2(1 - x_3),\ x_1x_2x_3)
\end{aligned}
$$
으로 정하자. 또
$$
\begin{aligned}
\Delta = \{y \in \mathbb{R}^3 : {}&0 \le y_1,\ 0 \le y_2, \\
&0 \le y_3, \\
&y_1 + y_2 + y_3 \le 1\}
\end{aligned}
$$
이라 하자.

1. $g(T) = \Delta$이고 $\det\,[Dg(x)] = x_1^2x_2$임을 보여라.
2. $\Delta$가 조르당 가측임을 보이고 $\operatorname{vol}(\Delta)$를 구하라.
3. 자연수 $m$에 대하여 $\int_\Delta (y_1 + y_2 + y_3)^m\,dy$를 구하고, $\int_\Delta y_3\,dy$를 구하라.
:::

:::solution
**1.** $y = g(x)$이면
$$
\begin{gathered}
y_1 + y_2 + y_3 = x_1, \\
y_2 + y_3 = x_1x_2, \\
y_3 = x_1x_2x_3
\end{gathered}
$$
이다. 이것을 세 합의 식이라 부르자. $x \in T$이면 $g(x)$의 세 값은 $0$ 이상이고 합은 $x_1 \le 1$이므로 $g(x) \in \Delta$이다. 거꾸로 $y \in \Delta$라 하고 $x_1 = y_1 + y_2 + y_3$으로 두자. $x_1 = 0$이면 $y = 0 = g(0)$이다. $x_1 > 0$이고 $y_2 + y_3 = 0$이면 $y = (x_1, 0, 0) = g((x_1, 0, 0))$이다. $x_1 > 0$이고 $y_2 + y_3 > 0$이면
$$
x_2 = \frac{y_2 + y_3}{x_1}, \quad x_3 = \frac{y_3}{y_2 + y_3}
$$
이 모두 $0$ 이상 $1$ 이하이고 $g(x) = y$이다. 따라서 $g(T) = \Delta$이다.

행렬식은
$$
\begin{bmatrix}
1 - x_2 & -x_1 & 0 \\
x_2(1 - x_3) & x_1(1 - x_3) & -x_1x_2 \\
x_2x_3 & x_1x_3 & x_1x_2
\end{bmatrix}
$$
의 것이다. 셋째 행을 둘째 행에 더하고 그 둘째 행을 첫째 행에 더해도 행렬식은 그대로이고, 그러면
$$
\begin{bmatrix}
1 & 0 & 0 \\
x_2 & x_1 & 0 \\
x_2x_3 & x_1x_3 & x_1x_2
\end{bmatrix}
$$
가 되므로 $\det\,[Dg(x)] = x_1 \cdot x_1x_2 = x_1^2x_2$이다.

**2.** $g$의 성분은 좌표의 다항식이므로 $g$는 연속미분가능하다. $\operatorname{Int} T$에서는 $x_1$과 $x_1x_2$가 양수이므로 1의 세 합의 식에 의해 $g(x)$가 $x_1$, $x_2$, $x_3$을 차례로 정한다. 곧 $g$는 $\operatorname{Int} T$에서 단사이고, 거기서 $\det\,[Dg(x)] > 0$이라 $Dg(x)$는 가역이다. $x_1 = 0$인 면은 한 점으로 가고 $x_2 = 0$인 면은 선분으로 가지만, [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (ii)는 이것을 허락한다. 그것에 의해 $\Delta = g(T)$는 조르당 가측이고
$$
\begin{aligned}
\operatorname{vol}(\Delta) &= \int_T x_1^2x_2\,dx \\
&= \frac{1}{3} \cdot \frac{1}{2} \cdot 1 = \frac{1}{6}
\end{aligned}
$$
이다.

**3.** 1의 세 합의 식에 의해 $g(x)$에서 $y_1 + y_2 + y_3$의 값은 $x_1$이고 $y_3$의 값은 $x_1x_2x_3$이다. 같은 (ii)에 의해
$$
\begin{aligned}
&\int_\Delta (y_1 + y_2 + y_3)^m\,dy \\
&\quad = \int_T x_1^{m+2}x_2\,dx = \frac{1}{2(m + 3)}
\end{aligned}
$$
이고
$$
\begin{aligned}
\int_\Delta y_3\,dy &= \int_T x_1^3x_2^2x_3\,dx \\
&= \frac{1}{4} \cdot \frac{1}{3} \cdot \frac{1}{2} = \frac{1}{24}
\end{aligned}
$$
이다. 좌표를 맞바꾸어도 $\Delta$는 그대로이므로 $y_1$, $y_2$, $y_3$의 적분은 모두 같아야 하고, 실제로 $3 \cdot \frac{1}{24} = \frac{1}{8}$은 $m = 1$일 때의 값이다.
:::

:::exercise[좌표를 맞바꾸어도 그대로인 입방체]
$T \subseteq \mathbb{R}^k$이 비퇴화 닫힌 상자이고 $c : T \to \mathbb{R}^n$이 $k$-입방체라 하자.

1. $\varphi : T \to \mathbb{R}^k$이 [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (2)의 가정을 $\varepsilon = -1$로 만족하고 $c \circ \varphi = c$이면, $c$의 상을 포함하는 열린집합 위의 모든 연속인 $k$-형식 $\omega$에서 $\int_c \omega = 0$임을 보여라.
2. $0 \le t_1 \le 1$, $0 \le t_2 \le 1$에서 $c(t) = (t_1 + t_2,\ t_1t_2,\ t_1^2 + t_2^2)$이라 하자. $\mathbb{R}^3$ 위의 모든 연속인 $2$-형식 $\omega$에서 $\int_c \omega = 0$임을 보여라.
3. 2의 $c$는 퇴화한 입방체인가?
:::

:::solution
**1.** 입방체의 매개변수 바꾸기의 (2)에 의해 $\int_{c \circ \varphi} \omega = -\int_c \omega$이다. $c \circ \varphi = c$이므로 왼쪽은 $\int_c \omega$이다. 따라서 $2\int_c \omega = 0$이고 $\int_c \omega = 0$이다.

**2.** $T$는 두 변의 범위가 같은 정사각형이므로 두 좌표를 맞바꾸는 사상 $\tau(s) = (s_2, s_1)$은 $\tau(T) = T$를 만족한다. 입방체의 매개변수 바꾸기의 (4)의 (iv)에 의해 $\varphi = \tau|_T$는 (2)의 가정을 $\varepsilon = -1$로 만족한다. $c$의 세 성분은 $t_1$과 $t_2$를 맞바꾸어도 그대로이므로 $c \circ \varphi = c$이다. 1에 의해 모든 $\omega$에서 적분이 $0$이다.

**3.** 아니다. $\partial_1c(t) = (1, t_2, 2t_1)$, $\partial_2c(t) = (1, t_1, 2t_2)$이다. $t_1 \ne t_2$이면 첫째와 둘째 값으로 만든 행렬식이
$$
\det \begin{bmatrix} 1 & 1 \\ t_2 & t_1 \end{bmatrix} = t_1 - t_2 \ne 0
$$
이므로 두 벡터는 일차독립이다. 이를테면 $\bigl(\frac{1}{2}, \frac{1}{4}\bigr)$은 이런 $\operatorname{Int} T$의 점이다. [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (4)의 (i)의 퇴화는 $\operatorname{Int} T$의 모든 점에서 일차종속일 것을 요구하므로 $c$는 퇴화한 입방체가 아니다. 적분이 $0$인 까닭은 대각선 $t_1 = t_2$의 양쪽이 같은 상을 반대 부호로 지나 서로 지우기 때문이다.
:::

:::exercise[뒤집은 정사각형과 돌린 정사각형의 사슬]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$이고 $c : T \to \mathbb{R}^n$이 $2$-입방체라 하자. $s \in T$에서
$$
\begin{gathered}
\varphi(s) = (1 - s_1, s_2), \\
\rho(s) = (s_2, 1 - s_1)
\end{gathered}
$$
이라 하자.

1. 사슬 $2(c \circ \varphi) + 3c - (c \circ \rho)$와 빈 사슬의 적분이 같음을 보여라.
2. $n = 2$이고 $c(t) = t$일 때, $\omega = x_1\,dx_1 \wedge dx_2$의 $c$, $c \circ \varphi$, $c \circ \rho$ 위의 적분을 바로 계산해 1을 확인하라.
:::

:::solution
**1.** $\varphi$는 첫째 좌표를 뒤집는 사상이므로 [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (4)의 (iii)과 (2)에 의해 $c \circ \varphi$와 $-c$의 적분이 같다.

$\rho$는 아핀 사상이고 $\rho(T) = T$이며, $\rho(s)$가 $s_2$와 $s_1$을 정하므로 단사이다. 그 행렬식은
$$
\det \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} = 1
$$
이다. 같은 (2)에 의해 $c \circ \rho$와 $c$의 적분이 같다.

[[chain-of-cubes|입방체 사슬]]의 (3)의 (ii)에 의해 주어진 사슬은
$$
2(-c) + 3c - c
$$
와 적분이 같다. 이 사슬에서 $c$의 계수의 합은 $-2 + 3 - 1 = 0$이고 다른 입방체는 나오지 않으므로, 입방체 사슬의 (4)의 (i)에 의해 모든 연속인 $2$-형식의 적분이 $0$이다. 곧 빈 사슬과 적분이 같다.

**2.** [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (ii)를 쓴다. $c$, $c \circ \varphi$, $c \circ \rho$의 첫째 값은 차례로 $s_1$, $1 - s_1$, $s_2$이고 행렬식은 $1$, $-1$, $1$이므로
$$
\begin{gathered}
\int_c \omega = \int_T s_1\,ds = \frac{1}{2}, \\
\int_{c \circ \varphi} \omega = \int_T -(1 - s_1)\,ds = -\frac{1}{2}, \\
\int_{c \circ \rho} \omega = \int_T s_2\,ds = \frac{1}{2}
\end{gathered}
$$
이다. $2 \cdot \bigl(-\frac{1}{2}\bigr) + 3 \cdot \frac{1}{2} - \frac{1}{2} = 0$이다.
:::

:::exercise[공에서 원뿔 위쪽만 남긴 조각]
$r > 0$, $0 \le \alpha < \pi/2$이고
$$
\begin{aligned}
D_\alpha = \{x \in \mathbb{R}^3 : {}&\lVert x \rVert \le r, \\
&\lVert x \rVert \sin\alpha \le x_3\}
\end{aligned}
$$
라 하자.

1. $D_\alpha$는 조르당 가측이고 $\operatorname{vol}(D_\alpha) = \frac{2}{3}\pi r^3(1 - \sin\alpha)$임을 보여라.
2. $\int_{D_\alpha} x_3\,dx$를 구하라.
3. $D_\alpha$에서 $x_3$의 평균 $\operatorname{vol}(D_\alpha)^{-1}\int_{D_\alpha} x_3\,dx$를 구하고, $\alpha = 0$일 때의 값을 적어라.
:::

:::solution
$b$를 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 $b_{0,r}$이라 하고 $T$를 그 정의역, $T_\alpha = \{t \in T : \alpha \le t_3\}$라 하자. $\alpha < \pi/2$이므로 $T_\alpha$는 비퇴화 닫힌 상자이다.

**1.** 먼저 $b(T_\alpha) = D_\alpha$이다. 같은 항목의 (3)에 의해 $\lVert x \rVert \le r$인 점은 모두 $x = b(t)$($t \in T$)의 꼴이고, 이때 $\lVert x \rVert = t_1$, $x_3 = t_1\sin t_3$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $\sin y = \cos(\pi/2 - y)$이고 [[inverse-cosine|아크코사인]]의 (1)의 (i)에 의해 $\cos$는 $[0, \pi]$에서 순감소이므로, $\sin$은 $[-\pi/2, \pi/2]$에서 순증가한다. 따라서 $t_1 > 0$이면 $t_1\sin\alpha \le t_1\sin t_3$인 것은 정확히 $\alpha \le t_3$일 때이다. $t_1 = 0$이면 $x = 0$이고, $0$은 $D_\alpha$의 원소이면서 $b((0, 0, \alpha))$이다.

$b$를 정하는 식은 $\mathbb{R}^3$ 전체에서 연속미분가능한 사상을 정한다. 같은 항목에 의해 $b$는 $\operatorname{Int} T$에서 단사이고 $\det\,[Db(t)] = t_1^2\cos t_3$은 거기서 양수이다. $\operatorname{Int} T_\alpha \subseteq \operatorname{Int} T$이므로 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (ii)를 $T_\alpha$에 쓸 수 있다. $D_\alpha$는 조르당 가측이고
$$
\begin{aligned}
\operatorname{vol}(D_\alpha) &= \int_{T_\alpha} t_1^2\cos t_3\,dt \\
&= \frac{r^3}{3} \cdot 2\pi \cdot (1 - \sin\alpha)
\end{aligned}
$$
이다.

**2.** 같은 (ii)에 의해
$$
\begin{aligned}
&\int_{D_\alpha} x_3\,dx \\
&\quad = \int_{T_\alpha} t_1^3\sin t_3\cos t_3\,dt \\
&\quad = \frac{r^4}{4} \cdot 2\pi \cdot \frac{1 - (\sin\alpha)^2}{2} \\
&\quad = \frac{\pi r^4}{4}\,(\cos\alpha)^2
\end{aligned}
$$
이다. $\sin y\cos y$가 $\frac{1}{2}(\sin y)^2$의 도함수라는 것을 썼다.

**3.** $(\cos\alpha)^2 = (1 - \sin\alpha)(1 + \sin\alpha)$이므로 평균은
$$
\frac{3r}{8}\,(1 + \sin\alpha)
$$
이다. $\alpha = 0$이면 $D_0$은 위쪽 반공이고 평균은 $\frac{3}{8}r$이다. $\alpha$가 $\pi/2$에 가까워지면 평균은 $\frac{3}{4}r$에 가까워진다.
:::

:::exercise[속이 찬 원환면에서 축까지의 거리의 제곱]
$0 < r < R$이고
$$
\begin{aligned}
V = \Bigl\{x \in \mathbb{R}^3 : {}&\Bigl(\sqrt{x_1^2 + x_2^2} - R\Bigr)^2 \\
&+ x_3^2 \le r^2\Bigr\}
\end{aligned}
$$
라 하자.

1. $\int_V (x_1^2 + x_2^2)\,dx$를 구하라.
2. $V$에서 $x_1^2 + x_2^2$의 평균이 $R^2$보다 큼을 보여라.
:::

:::solution
**1.** [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (4)에 의해 $V$는 $v = v_{R,r}$의 상이고 $\det\,[Dv(t)] = t_1(R + t_1\cos t_3)$이다. $v(t)$에서 $x_1^2 + x_2^2 = (R + t_1\cos t_3)^2$이므로 같은 항목의 (5)에 의해
$$
\begin{aligned}
&\int_V (x_1^2 + x_2^2)\,dx \\
&\quad = \int_T t_1(R + t_1\cos t_3)^3\,dt
\end{aligned}
$$
이다. $t_1 = \rho$로 두고 $t_3$으로 먼저 적분한다. $[0, 2\pi]$에서 $\cos$와 $\cos^3$의 적분은 $0$이고 $\cos^2$의 적분은 $\pi$이므로
$$
\begin{aligned}
&\int_0^{2\pi} (R + \rho\cos\theta)^3\,d\theta \\
&\quad = 2\pi R^3 + 3\pi R\rho^2
\end{aligned}
$$
이다. $t_2$에 대한 적분은 $2\pi$를 곱하는 것이므로
$$
\begin{aligned}
&\int_V (x_1^2 + x_2^2)\,dx \\
&= 2\pi\int_0^r (2\pi R^3\rho + 3\pi R\rho^3)\,d\rho \\
&= 2\pi\Bigl(\pi R^3r^2 + \frac{3}{4}\pi Rr^4\Bigr) \\
&= 2\pi^2Rr^2\Bigl(R^2 + \frac{3}{4}r^2\Bigr)
\end{aligned}
$$
이다.

**2.** 같은 항목의 (4)에 의해 $\operatorname{vol}(V) = 2\pi^2Rr^2$이다. 따라서 평균은 $R^2 + \frac{3}{4}r^2$이고 $r > 0$이므로 $R^2$보다 크다.
:::

:::exercise[사슬과 적분에 관한 틀린 주장 셋]
다음 주장은 모두 틀렸다. 저마다 반례를 하나씩 들어라. 모두 $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$에서 정의된 $2$-입방체로 찾을 수 있다.

1. $c$, $c' : T \to \mathbb{R}^n$이 $2$-입방체이고 $d(t) = c(t) + c'(t)$이면, 입방체 $d$와 사슬 $c + c'$의 적분이 같다.
2. 적분이 같은 두 사슬은 상도 같다.
3. $\mathbb{R}^3$ 위의 연속인 $2$-형식 $\omega$의 계수함수가 모두 $0$ 이상이면, $\mathbb{R}^3$의 모든 $2$-입방체 $c$에서 $\int_c \omega \ge 0$이다.
:::

:::solution
**1.** $n = 2$이고 $c(t) = c'(t) = t$라 하자. $d(t) = 2t$이고 행렬식은 $4$이므로 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (ii)에 의해 $\int_d dx_1 \wedge dx_2 = 4$이다. 한편
$$
\begin{aligned}
&\int_{c + c'} dx_1 \wedge dx_2 \\
&\quad = \int_c dx_1 \wedge dx_2 + \int_{c'} dx_1 \wedge dx_2 \\
&\quad = 1 + 1 = 2
\end{aligned}
$$
이다. 사슬의 $+$는 값을 더하라는 뜻이 아니다.

**2.** $c$를 $c(t) = t$인 $\mathbb{R}^2$의 $2$-입방체, $e$를 값이 늘 $(5, 5)$인 상수 입방체라 하자. $e$는 입방체 위의 적분의 (4)의 (iii)에 의해 퇴화한 입방체이므로 [[chain-of-cubes|입방체 사슬]]의 (4)의 (ii)에 의해 $c + e$와 $c$의 적분이 같다. 그러나 $c + e$의 상은 $T \cup \{(5, 5)\}$이고 $c$의 상은 $T$이다.

**3.** $\omega = dx_1 \wedge dx_2 + dx_2 \wedge dx_3$이고 $c(t) = (t_1, t_2, 2t_1)$이라 하자. $\omega$의 계수함수는 $1$, $0$, $1$이다. $\partial_1c(t) = (1, 0, 2)$, $\partial_2c(t) = (0, 1, 0)$이므로 두 행렬식은
$$
\begin{gathered}
\det \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = 1, \\
\det \begin{bmatrix} 0 & 1 \\ 2 & 0 \end{bmatrix} = -2
\end{gathered}
$$
이고, 입방체 위의 적분의 (7)의 (i)에 의해 $\int_c \omega = 1 - 2 = -1$이다. 적분의 부호는 계수함수만이 아니라 $c$의 행렬식의 부호에도 달려 있다.
:::
