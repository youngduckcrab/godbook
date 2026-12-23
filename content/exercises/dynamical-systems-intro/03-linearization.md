---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "8.2.5소절 Exercises, Exercise 8.2.1 (p.362), 8.2.101 (p.363) — 문제 '$x_1x_2 = 2$와 $x_1 = 2x_2$가 만나는 두 평형점'과 같은 종류(평형점을 찾고 종류와 안정성 가리기)"
  - ref: lebl-diffyqs
    loc: "8.1.3소절 Exercises, Exercise 8.1.103 (p.356) — 문제 '$x_1x_2x_3$이 섞인 세 변수의 방정식'과 같은 종류(식이 셋인 방정식의 평형점과 선형화 구하기)"
  - ref: teschl-ode-dynamical-systems
    loc: "6.5절 Stability of fixed points, Problem 6.15 (p.200) — 문제 '한 변수에서 다가가는 빠르기와 도함수'와 거꾸로 된 물음($f'(x_0) < 0$이면 고정점이 지수적으로 안정이라는 것)"
added: 2026-12-23
---

:::exercise[$x_1x_2 = 2$와 $x_1 = 2x_2$가 만나는 두 평형점]
$x \in \mathbb{R}^2$에서 $f(x) = (x_1x_2 - 2,\ x_1 - 2x_2)$라 하자. $x' = f(x)$의 평형점을 모두 구하고, 각각 안장형, 마디형, 나선형 가운데 어느 것인지와 안정, 점근 안정, 불안정 가운데 어느 것인지를 정하여라.
:::

:::solution
$f$의 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다.

$f(x) = 0$이면 $x_1 = 2x_2$이고 $2x_2^2 = 2$이므로 $x_2 = 1$이거나 $x_2 = -1$이다. 평형점은 $p = (2, 1)$과 $q = (-2, -1)$이다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해
$$
[Df(x)] = \begin{pmatrix} x_2 & x_1 \\ 1 & -2 \end{pmatrix}
$$
이다.

$p$에서 행렬식은 $-2 - 2 = -4 < 0$이다. 따라서 $p$는 안장형이고, [[planar-equilibrium-types|평면의 평형점의 종류]]의 (2)의 (ii)에 의해 불안정이다.

$q$에서 대각합은 $-1 - 2 = -3$, 행렬식은 $2 + 2 = 4$이다. $(-3)^2 = 9 < 16 = 4 \cdot 4$이고 대각합이 $0$이 아니므로 $q$는 나선형이다. 대각합이 음수이고 행렬식이 양수이므로 같은 항목의 (2)의 (i)에 의해 $q$는 점근 안정이고, 따라서 안정이다.
:::

:::exercise[대각합이 $-2$이고 행렬식이 $5$인 행렬의 지수]
$A = \begin{pmatrix} -3 & 2 \\ -4 & 1 \end{pmatrix}$라 하자.

1. 모든 실수 $t$에서 $\alpha = \cos 2t$, $\beta = \sin 2t$라 하면
   $$
   \begin{aligned}
   &\exp(tA) = \exp(-t) \\
   &\quad \cdot \begin{pmatrix} \alpha - \beta & \beta \\ -2\beta & \alpha + \beta \end{pmatrix}
   \end{aligned}
   $$
   임을 보여라.
2. 모든 $x \in \mathbb{R}^2$와 실수 $t$에서 $x' = Ax$의 해가 $\varphi_x(t + \pi) = \exp(-\pi)\varphi_x(t)$를 만족함을 보이고, 이 방정식에 주기해가 없음을 보여라.
3. $(1, 0)$에서 출발한 해의 첫째 성분이 $0$이 되는 시각을 모두 구하여라.
:::

:::solution
**1.** $\operatorname{tr} A = -2$이고 $\det A = -3 + 8 = 5$이므로 $\operatorname{disc} A = 4 - 20 = -16 < 0$이다. [[planar-linear-systems-normal-forms|평면 선형 연립 방정식의 세 표준 꼴]]의 (4)에서 $a = -1$, $b = 2$이고
$$
B = A + I_2 = \begin{pmatrix} -2 & 2 \\ -4 & 2 \end{pmatrix}
$$
이다. $v = (0, 1)$로 잡으면 $2^{-1}Bv = (1, 1)$이므로
$$
\begin{aligned}
S &= \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}, \\
S^{-1} &= \begin{pmatrix} -1 & 1 \\ 1 & 0 \end{pmatrix}
\end{aligned}
$$
이므로
$$
\begin{aligned}
&S\begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}S^{-1} \\
&\quad = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} -\alpha - \beta & \alpha \\ \alpha - \beta & \beta \end{pmatrix} \\
&\quad = \begin{pmatrix} \alpha - \beta & \beta \\ -2\beta & \alpha + \beta \end{pmatrix}
\end{aligned}
$$
이고, 여기에 $\exp(-t)$를 곱한 것이 $\exp(tA)$이다.

**2.** [[flow-examples|흐름의 예]]의 (3)에 의해 $\varphi_x(t) = \exp(tA)x$이다. $\cos(2t + 2\pi) = \cos 2t$, $\sin(2t + 2\pi) = \sin 2t$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)) 1의 식에서 $\exp((t + \pi)A) = \exp(-\pi)\exp(tA)$이고 등식이 나온다. $\varphi_x$가 주기해이고 $T$가 그 주기라 하자. [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (2)의 (i)에 의해 모든 자연수 $m$에서 $\varphi_x(mT) = x$이고, $x$는 평형점이 아니므로 $x \ne 0$이다. 그런데 [[planar-equilibrium-types|평면의 평형점의 종류]]의 (2)의 (i)에 의해 $0$은 점근 안정이고, [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (iii)에 의해 $\varphi_x(t)$는 $0$으로 수렴하므로 모순이다.

**3.** 1에 의해 첫째 성분은 $\exp(-t)(\cos 2t - \sin 2t)$이고, $\exp(-t) \ne 0$이다. $\cos 2t = \sin 2t$이면 두 값의 제곱의 합이 $1$이므로 $\cos 2t \ne 0$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos 4t = (\cos 2t)^2 - (\sin 2t)^2 = 0$이고, 삼각함수의 주기성의 (5)에 의해 $4t = \pi/2 + \pi m$인 정수 $m$이 있다. 곧 $2t = \pi/4 + \pi m/2$이다.

$m$이 짝수이면 $2t$는 $\pi/4$에 $\pi$의 정수배를 더한 것이다. $\cos(\pi/4)$와 $\sin(\pi/4)$은 제곱이 같고 $2\sin(\pi/4)\cos(\pi/4) = \sin(\pi/2) = 1 > 0$이므로 서로 같고, $\pi$를 더하면 둘 다 부호가 바뀌므로 $\cos 2t = \sin 2t$이다. $m$이 홀수이면 $2t$는 $\pi/4 + \pi/2$에 $\pi$의 정수배를 더한 것이고, $\cos(y + \pi/2) = -\sin y$, $\sin(y + \pi/2) = \cos y$에 의해 $\cos 2t = -\sin 2t \ne 0$이 되어 답이 아니다. 따라서 구하는 시각은 정수 $j$에 대한 $\dfrac{\pi}{8} + \dfrac{\pi j}{2}$ 전체이다.
:::

:::exercise[매개변수가 하나 든 $2 \times 2$ 행렬]
실수 $\mu$에 대하여 $A_\mu = \begin{pmatrix} \mu & -1 \\ 1 & -1 \end{pmatrix}$라 하고, 방정식 $x' = A_\mu x$의 평형점 $0$을 생각한다.

1. $0$이 안장형, 마디형, 나선형, 중심형인 $\mu$의 범위를 각각 구하여라.
2. $0$이 점근 안정인 $\mu$, 안정이지만 점근 안정이 아닌 $\mu$, 불안정인 $\mu$를 모두 구하여라.
:::

:::solution
**1.** $\operatorname{tr} A_\mu = \mu - 1$이고 $\det A_\mu = -\mu + 1 = 1 - \mu$이므로
$$
\begin{aligned}
&(\operatorname{tr} A_\mu)^2 - 4\det A_\mu \\
&\quad = (\mu - 1)^2 + 4(\mu - 1) \\
&\quad = (\mu - 1)(\mu + 3)
\end{aligned}
$$
이다. [[planar-equilibrium-types|평면의 평형점의 종류]]의 정의에 넣는다.

- $1 < \mu$이면 $\det A_\mu < 0$이므로 안장형이다.
- $\mu \le -3$이면 $0 < \det A_\mu$이고 $(\mu - 1)(\mu + 3) \ge 0$이므로 마디형이다.
- $-3 < \mu < 1$이면 $(\mu - 1)(\mu + 3) < 0$이고 $\operatorname{tr} A_\mu \ne 0$이므로 나선형이다.
- 중심형이려면 $\operatorname{tr} A_\mu = 0$이고 $0 < \det A_\mu$이어야 하는데, $\operatorname{tr} A_\mu = 0$이면 $\mu = 1$이고 $\det A_\mu = 0$이다. 따라서 중심형인 $\mu$는 없다.

$\mu = 1$이면 네 종류 가운데 어느 것도 아니다.

**2.** $\mu < 1$이면 $\operatorname{tr} A_\mu < 0 < \det A_\mu$이므로 평면의 평형점의 종류의 (2)의 (i)에 의해 점근 안정이다. $1 < \mu$이면 같은 (2)의 (ii)에 의해 불안정이다.

$\mu = 1$이면 $\operatorname{tr} A_1 = \det A_1 = 0$이므로 그 (2)로는 정해지지 않는다. $\psi(t) = (1 + t, t)$라 하면 $\psi_1(t) - \psi_2(t) = 1$이고 $\psi'(t) = (1, 1)$이므로 $\psi$는 $\mathbb{R}$ 위에서 $x' = A_1x$의 해이며 $\psi(0) = (1, 0)$이다. $\lVert \psi(t) \rVert \ge t$이므로 $0 \le t$에서 유계가 아니다. [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (ii)에 의해 $0$은 불안정이다.

따라서 점근 안정인 것은 $\mu < 1$일 때, 불안정인 것은 $1 \le \mu$일 때이고, 안정이지만 점근 안정이 아닌 $\mu$는 없다.
:::

:::exercise[야코비 행렬이 가역인 평형점 가까이의 평형점]
$U$가 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하며, $p \in U$가 $x' = f(x)$의 평형점이고 $f$가 $p$에서 전미분가능하다고 하자.

1. $[Df(p)]$가 [[invertible-matrix|가역]]이면 양수 $r$이 있어, $\lVert x - p \rVert \le r$인 $x \in U$ 가운데 평형점은 $p$뿐임을 보여라.
2. $\mathbb{R}^2$ 위의 $f(x) = (x_1x_2, -x_2)$로 "$[Df(p)]$가 가역"이라는 가정을 뺄 수 없음을 보여라.
3. $[Df(p)]$가 가역이 아니어도 1의 결론이 성립하는 예를 들어라.
:::

:::solution
**1.** $A = [Df(p)]$라 하고 $K = \lVert T_{A^{-1}} \rVert_{\mathrm{op}}$라 하자. $A^{-1}$은 영행렬이 아니므로 [[operator-norm|선형사상의 연산자 노름]]의 (3)에 의해 $0 < K$이고, 그 (2)에 의해 모든 $y \in \mathbb{R}^n$에서
$$
\lVert y \rVert = \lVert A^{-1}(Ay) \rVert \le K\lVert Ay \rVert
$$
이다. [[linearization-at-an-equilibrium|평형점에서의 선형화]]의 (1)의 (iii)을 $\eta = 1/(2K)$에 써서 양수 $r$을 얻는다. $\lVert y \rVert \le r$이면 $p + y \in U$이고 나머지 $q$에 대하여 $\lVert q(y) \rVert \le \lVert y \rVert/(2K)$이다. $f(p + y) = Ay + q(y)$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (4)에 의해
$$
\begin{aligned}
\lVert f(p + y) \rVert &\ge \lVert Ay \rVert - \lVert q(y) \rVert \\
&\ge \frac{\lVert y \rVert}{K} - \frac{\lVert y \rVert}{2K} \\
&= \frac{\lVert y \rVert}{2K}
\end{aligned}
$$
이다. $y \ne 0$이면 오른쪽이 양수이므로 $p + y$는 평형점이 아니다.

**2.** $f(x) = 0$인 것은 정확히 $x_2 = 0$일 때이므로 실수 $a$에 대한 $(a, 0)$이 모두 평형점이고, $0$ 가까이에 $0$이 아닌 평형점이 얼마든지 있다. $\partial_1 f_1(x) = x_2$, $\partial_2 f_1(x) = x_1$이므로
$$
[Df(0)] = \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}
$$
이고 이 행렬은 가역이 아니다.

**3.** $f(x) = (x_1^2, x_2)$이면 $f(x) = 0$인 것은 정확히 $x = 0$일 때이므로 아무 양수 $r$에서나 1의 결론이 성립한다. $[Df(0)]$의 첫째 행은 $0$, $0$이므로 가역이 아니다. 가역이라는 조건은 충분하지만 필요하지는 않다.
:::

:::exercise[한 변수에서 다가가는 빠르기와 도함수]
구간 $J$와 $g : J \to \mathbb{R}$가 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 가정을 만족하고, $c \in J$, $g(c) = 0$이며 $g$가 $c$에서 미분가능하다고 하자. 양수 $\delta$, $C$, $\kappa$가 있어, $|y_0 - c| < \delta$인 모든 $y_0 \in J$에서 $0 \le t$인 모든 실수 $t$가 $I_{y_0}$에 들고 그 모든 $t$에서
$$
\begin{aligned}
&|u_{y_0}(t) - c| \\
&\quad \le C\exp(-\kappa t)|y_0 - c|
\end{aligned}
$$
라고 하자.

1. $g'(c) \le -\kappa$임을 보여라.
2. $J = \mathbb{R}$, $g(y) = -2y + y^2$, $c = 0$이면, 위와 같은 $\delta$, $C$가 있는 양수 $\kappa$는 모두 $2$ 이하임을 보이고, $\kappa = 2$일 때 그런 $\delta$, $C$를 찾아라.
:::

:::solution
**1.** $-\kappa < g'(c)$라 하고 $-\kappa < b < g'(c)$인 실수 $b$를 잡자. $g(c) = 0$이므로 $s \ne 0$일 때 차분몫은 $g(c + s)/s$이고, $J$에는 최댓값이 없으므로 양수 $r$이 있어 $0 < s < r$이면 $c + s \in J$이고 $b < g(c + s)/s$, 곧 $bs < g(c + s)$이다.

$0 < w_0 < \delta$이고 $w_0 < r$이며 $Cw_0 < r$인 $w_0$을 잡고 $y_0 = c + w_0$이라 하자. $0 \le t$에서 $w(t) = u_{y_0}(t) - c$라 하면, [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (1)의 (ii)에 의해 $0 < w(t)$이고 가정에 의해 $w(t) \le Cw_0 < r$이다. 따라서 $w'(t) = g(c + w(t)) > bw(t)$이다. $t$에서의 값이 $\exp(-bt)w(t)$인 함수의 도함수는 $\exp(-bt)(w'(t) - bw(t)) > 0$이므로 이 함수는 순증가이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)), $w(t) \ge \exp(bt)w_0$이다. 가정과 합치면 $0 \le t$인 모든 $t$에서
$$
\exp(bt)w_0 \le C\exp(-\kappa t)w_0
$$
곧 $\exp((b + \kappa)t) \le C$이다. $0 < b + \kappa$이므로 [[exponential-function|지수함수]]의 (4)에 어긋난다. 따라서 $g'(c) \le -\kappa$이다.

**2.** $g'(0) = -2$이므로 1에 의해 $-2 \le -\kappa$, 곧 $\kappa \le 2$이다.

$\kappa = 2$일 때 $\delta = 1$, $C = 2$로 둔다. $|y_0| < 1$이고 $u = u_{y_0}$이라 하자. $y_0 = 0$이면 $u$는 값이 $0$인 상수함수이다. $y_0 \ne 0$이라 하자. $g(y) = y(y - 2)$이므로 $-1 < y < 0$이면 $0 < g(y)$이고 $0 < y < 1$이면 $g(y) < 0$이다. 자율 방정식의 해의 단조성과 극한의 (5)를 $r = 1$에 쓰면 $0 \le t$인 모든 $t$가 $I_{y_0}$에 들고 $|u(t)| \le |y_0| < 1$이며, 그 항목의 (1)의 (ii)에 의해 $u(t) \ne 0$이다. $k(t) = u(t)/(2 - u(t))$라 하면 $2 - u(t) > 1$이고
$$
\begin{aligned}
k'(t) &= \frac{2u'(t)}{(2 - u(t))^2} \\
&= \frac{2u(t)(u(t) - 2)}{(2 - u(t))^2} \\
&= -2k(t)
\end{aligned}
$$
이다. $\exp(2t)k(t)$의 도함수는 $0$이므로 $k(t) = \exp(-2t)k(0)$이다. $|u(t)| = |k(t)|(2 - u(t))$이므로
$$
\begin{aligned}
|u(t)| &= \exp(-2t)\,|y_0| \cdot \frac{2 - u(t)}{2 - y_0}
\end{aligned}
$$
이다. $0 < y_0 < 1$이면 $0 < u(t) \le y_0$이므로 마지막 몫은 $2/(2 - y_0)$보다 작고, $1 < 2 - y_0$이므로 $2$보다 작다. $-1 < y_0 < 0$이면 $y_0 \le u(t)$이므로 마지막 몫은 $1$ 이하이다. 어느 경우나 $|u(t)| \le 2\exp(-2t)|y_0|$이다.
:::

:::exercise[매개변수가 든 $y' = y(\mu - \exp(y))$]
실수 $\mu$에 대하여 $\mathbb{R}$에서 $g(y) = y(\mu - \exp(y))$라 하고 $y' = g(y)$를 생각한다.

1. 평형점을 모두 구하고, 평형점마다 점근 안정인지 불안정인지를 정하여라.
2. $\mu = 1$일 때, $0 < y_0$이면 $u_{y_0}$이 $\infty$에서 $0$으로 수렴하고 $y_0 < 0$이면 $u^+_{y_0}$이 $\omega_{y_0}$에서 $-\infty$로 발산함을 보여라. $u^+_{y_0}$과 $\omega_{y_0}$은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 것이다.
:::

:::solution
"단조 (n)"은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 번호이다. $g$는 연속미분가능하므로 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 (v)에 의해 그 (4)를 $J = \mathbb{R}$에 쓸 수 있고, 평형점은 $g(c) = 0$인 $c$이다.

**1.** $g(c) = 0$인 것은 정확히 $c = 0$이거나 $\exp(c) = \mu$일 때이다. [[exponential-function|지수함수]]의 (1)에 의해 뒤의 것은 $0 < \mu$일 때만 있고 그때 $c = \ln \mu$이다. $\ln \mu = 0$인 것은 정확히 $\mu = 1$일 때이다. 따라서 $\mu \le 0$이거나 $\mu = 1$이면 평형점은 $0$뿐이고, $0 < \mu$이고 $\mu \ne 1$이면 $0$과 $\ln \mu$ 둘이다.
$$
g'(y) = \mu - \exp(y) - y\exp(y)
$$
이므로 $g'(0) = \mu - 1$이고, $0 < \mu$이면 $g'(\ln \mu) = -\mu\ln \mu$이다. [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (3)과 [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (4)를 쓴다.

- $\mu < 1$이면 $g'(0) < 0$이므로 $0$은 점근 안정이다. $0 < \mu < 1$이면 $\ln \mu < 0$이므로 $g'(\ln \mu) > 0$이고 $\ln \mu$는 불안정이다.
- $1 < \mu$이면 $g'(0) > 0$이므로 $0$은 불안정이고, $g'(\ln \mu) < 0$이므로 $\ln \mu$는 점근 안정이다.
- $\mu = 1$이면 $g'(0) = 0$이라 위의 두 판정을 쓸 수 없다. $y < 0$이면 $\exp(y) < 1$이므로 $g(y) = y(1 - \exp(y)) < 0$이다. 단조 (6)의 (ii)에 의해 $0$은 불안정이다.

$\mu$가 $1$을 지날 때 두 평형점이 만났다가 지나치면서 안정성을 맞바꾼다.

**2.** $\mu = 1$이면 $0 < y$일 때 $1 < \exp(y)$이므로 $g(y) < 0$이고, 1에서 본 것처럼 $y < 0$일 때도 $g(y) < 0$이다. $0 < y_0$이면 $y_0$보다 작은 근은 $0$뿐이므로 단조 (4)의 (i)에 의해 $u_{y_0}$은 $0$으로 수렴한다. $y_0 < 0$이면 $y_0$보다 작은 근이 없고 $\mathbb{R}$은 아래로 유계가 아니므로 단조 (4)의 (ii)에 의해 $u^+_{y_0}$은 $\omega_{y_0}$에서 $-\infty$로 발산한다.
:::

:::exercise[$x_1x_2x_3$이 섞인 세 변수의 방정식]
$x \in \mathbb{R}^3$에서
$$
\begin{aligned}
f(x) = (&-x_1 + x_2x_3, \\
&-x_2 + x_3x_1, \\
&-x_3 + x_1x_2)
\end{aligned}
$$
라 하자.

1. $x' = f(x)$의 평형점은 $0$과 $a = (1, 1, 1)$, $b = (1, -1, -1)$, $c = (-1, 1, -1)$, $d = (-1, -1, 1)$의 다섯임을 보여라.
2. $0$은 점근 안정이고 $a$, $b$, $c$, $d$는 불안정임을 보여라.
3. $p$가 $a$, $b$, $c$, $d$ 가운데 하나이고 $s$가 실수라 하자. $0 \le s < 1$이면 $sp$에서 출발한 해는 $0$으로 수렴하고, $1 < s$이면 $sp$의 앞쪽 궤도는 유계가 아님을 보여라.
:::

:::solution
$f$의 성분은 좌표 함수의 다항식이므로 $f$는 연속미분가능하고([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)) [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다([[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)).

**1.** $f(x) = 0$이라 하고 $m = x_1x_2x_3$이라 하자. 세 식 $x_1 = x_2x_3$, $x_2 = x_3x_1$, $x_3 = x_1x_2$에 차례로 $x_1$, $x_2$, $x_3$을 곱하면 $x_1^2 = x_2^2 = x_3^2 = m$이다. 세 값을 곱하면 $m^2 = m^3$이므로 $m = 0$이거나 $m = 1$이다. $m = 0$이면 $x = 0$이다. $m = 1$이면 세 성분은 모두 $1$이나 $-1$이고 곱이 $1$이므로 $-1$의 개수는 $0$이나 $2$이다. 이것이 $a$, $b$, $c$, $d$이다. 거꾸로 이 점들에서는 성분마다 $x_1^2 = 1 = x_1x_2x_3$에서 $x_1 = x_2x_3$이 나오고 나머지도 같으므로 $f$의 값이 $0$이다.

**2.** [[jacobian-matrix|야코비 행렬]]의 (2)에 의해
$$
[Df(x)] = \begin{pmatrix} -1 & x_3 & x_2 \\ x_3 & -1 & x_1 \\ x_2 & x_1 & -1 \end{pmatrix}
$$
이다. $[Df(0)] = -I_3$이고 그 특성다항식의 복소수 근은 $-1$뿐이므로 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)에 의해 $0$은 점근 안정이다.

$p$가 $a$, $b$, $c$, $d$ 가운데 하나이고 그 성분이 $p_1$, $p_2$, $p_3$이면, $[Df(p)]p$의 첫째 성분은 $-p_1 + p_3p_2 + p_2p_3$이고 $p_2p_3 = p_1$이므로 이 값은 $p_1$이다. 나머지 성분도 같다. 따라서 $[Df(p)]p = p$이고 $p \ne 0$이므로 $1$은 $[Df(p)]$의 고윳값이다. [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (4)에 의해 $1$은 그 특성다항식의 복소수 근이고, [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $p$는 불안정이다.

**3.** 1에서 본 $p_2p_3 = p_1$ 꼴의 등식에 의해 모든 실수 $\sigma$에서 $f(\sigma p) = (-\sigma + \sigma^2)p$이다. $g(y) = -y + y^2 = y(y - 1)$이라 하고 $y' = g(y)$, $y(0) = s$의 최대 해를 $u_s : I_s \to \mathbb{R}$라 하자. $t$에서의 값이 $u_s(t)p$인 곡선은 $x' = f(x)$의 해이고 $t = 0$에서 $sp$이므로 [[maximal-solution|최대 해]]의 (2)에 의해 $I_s \subseteq I_{sp}$이고 $I_s$에서 $\varphi_{sp}(t) = u_s(t)p$이다.

$s = 0$이면 $sp = 0$은 평형점이다. $0 < s < 1$이면 $g(s) < 0$이고 $s$보다 작은 $g$의 근은 $0$뿐이므로 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (4)의 (i)에 의해 $0 \le t$인 모든 $t$가 $I_s$에 들고 $u_s$는 $0$으로 수렴한다. 따라서 $\varphi_{sp}(t)$는 $0$으로 수렴한다.

$1 < s$이면 $0 < g(s)$이고 $s$보다 큰 근이 없으므로 같은 항목의 (3)의 (iii)에 의해 $u_s$는 $0$ 이상인 시각에서 위로 유계가 아니다. $\lVert u_s(t)p \rVert = \sqrt{3}\,|u_s(t)|$이므로 $sp$의 앞쪽 궤도는 유계가 아니다.
:::
