---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[경계에서 0 인지 가려내기]
다음 함수가 주는 원소가 $\mathbf{H}^1_0(\Omega)$에 드는지 판정하라.

1. $\Omega = B(0, 1) \subseteq \mathbb{R}^2$, $w(x) = x_1(1 - \lVert x \rVert^2)$
2. $\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$, $w(x) = x_1(1 - x_1)x_2$
3. $\Omega = \{x \in \mathbb{R}^2 : 1 < \lVert x \rVert < 2\}$, $w(x) = (2 - \lVert x \rVert)\ln\lVert x \rVert$
4. $\Omega = (-1, 0) \cup (0, 1)$, $w(t) = |t|(1 - |t|)$
5. $\Omega = (-1, 0) \cup (0, 1)$, $w(t) = 1 - t^2$
:::

:::solution
드는 것은 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)로, 들지 않는 것은 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)로 가려낸다. 뒤의 것은 다음과 같이 쓴다. $v \in \mathbf{H}^1(\Omega)$가 $\mathsf{D}_jv = 0$이면, 모든 $u \in \mathbf{H}^1_0(\Omega)$에서 $\langle \mathsf{D}_ju, v \rangle = 0$이다.

**1. 든다.** $w$는 다항식이므로 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하며 편도함수가 유계이다. $\partial\Omega$에서는 $\lVert x \rVert = 1$이므로 $w = 0$이다.

**2. 들지 않는다.** $v = J_\Omega1$이면 $\mathsf{D}_2v = 0$이다. 그런데
$$
\begin{aligned}
\langle \mathsf{D}_2(J_\Omega w), v \rangle &= \int_\Omega x_1(1 - x_1)\,dx \\
&= \frac16 \ne 0
\end{aligned}
$$
이다.

**3. 든다.** $w$는 $\overline{\Omega} = \{x : 1 \le \lVert x \rVert \le 2\}$를 포함하는 열린집합 $\mathbb{R}^2 - \{0\}$에서 연속미분가능하므로 $\Omega$에서 편도함수가 유계이다. $\partial\Omega$의 점에서는 $\lVert x \rVert$가 $1$이거나 $2$이고, 각각 $\ln\lVert x \rVert = 0$, $2 - \lVert x \rVert = 0$이므로 $w = 0$이다.

**4. 든다.** $\overline{\Omega} = [-1, 1]$이고 $\partial\Omega = \{-1, 0, 1\}$이다. $w$는 $[-1, 1]$에서 연속이고 세 점에서 모두 $0$이다. $\Omega$에서 $w$는 연속미분가능하고 $|w'(t)| = |1 - 2|t|| \le 1$이다.

**5. 들지 않는다.** $v$를 $(0, 1)$의 지시함수가 주는 원소라 하자. 이 함수는 $\Omega$의 두 조각에서 각각 상수이므로 $v \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}v = 0$이다. 그런데
$$
\begin{aligned}
\langle \mathsf{D}(J_\Omega w), v \rangle &= \int_0^1 (-2t)\,dt \\
&= -1 \ne 0
\end{aligned}
$$
이다. $v = J_\Omega1$로는 이 적분이 $\int_{-1}^1 (-2t)\,dt = 0$이어서 가려낼 수 없다. $0$도 경계의 점이라는 것을 보려면 두 조각을 나누어 시험해야 한다.
:::

:::exercise[경계에서 0 인 원소와 수직인 원소]
$\Omega = (0, 1)$이고 $\mathbf{H}^1(\Omega)$에는 내적 $\langle \cdot, \cdot \rangle_{\mathbf{H}^1}$을 준다. $M$을 $\mathbf{H}^1_0(\Omega)$의 $\mathbf{H}^1(\Omega)$에서의 직교 여공간이라 하자.

1. $M$은 $\cosh$와 $\sinh$가 주는 두 원소의 생성임을 보여라.
2. $u = J_\Omega f$, $f(t) = t$일 때, $u$와 $\mathbf{H}^1_0(\Omega)$의 원소 사이의 $\mathbf{H}^1$의 거리의 최솟값을 구하라.
:::

:::solution
$\mathbf{H}^1(\Omega)$의 원소를 주는 연속함수와 그 부분적분은 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 것이다.

**1.** $w \in M$이라 하자. 모든 $\varphi \in C_c^1(\Omega)$에서 $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$이므로
$$
\langle w, J_\Omega\varphi \rangle + \langle \mathsf{D}w, J_\Omega\varphi' \rangle = 0
$$
이다. 이것은 $\mathsf{D}w$의 약한 도함수가 있고 $\mathsf{D}(\mathsf{D}w) = w$라는 뜻이다. 따라서 $\mathsf{D}w \in \mathbf{H}^1(\Omega)$이다. $w$와 $\mathsf{D}w$를 주는 연속함수를 $h, h_1 : [0, 1] \to \mathbb{R}$라 하자. 구간 위의 소볼레프 공간의 (5)를 $w$와 $\mathsf{D}w$에 각각 쓰면 $h' = h_1$이고 $h_1' = h$이다. 곧 $h'' = h$이다.

$$
\begin{aligned}
\alpha(t) &= h(t)\cosh t - h'(t)\sinh t, \\
\beta(t) &= h'(t)\cosh t - h(t)\sinh t
\end{aligned}
$$
로 두면 $\cosh' = \sinh$, $\sinh' = \cosh$, $h'' = h$이므로 $\alpha' = 0$, $\beta' = 0$이다. 그래서 $\alpha$와 $\beta$는 상수이고, $(\cosh t)^2 - (\sinh t)^2 = 1$이므로
$$
\alpha\cosh t + \beta\sinh t = h(t)
$$
이다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)와 (4)).

거꾸로 $h = \alpha\cosh + \beta\sinh$이면 $h'' = h$이다. $v \in \mathbf{H}^1_0(\Omega)$를 주는 연속함수는 양 끝에서 $0$이므로([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3)), 구간 위의 소볼레프 공간의 (4)를 $v$와 $J_\Omega h'$에 쓰면
$$
\begin{aligned}
\langle v, J_\Omega h \rangle_{\mathbf{H}^1} &= \langle v, J_\Omega h'' \rangle + \langle \mathsf{D}v, J_\Omega h' \rangle \\
&= 0
\end{aligned}
$$
이다. 따라서 $J_\Omega h \in M$이다.

**2.** $\mathbf{H}^1_0(\Omega)$는 닫힌 부분공간이므로 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)와 (3)의 (iv)에 의해 $u = y + z$, $y \in \mathbf{H}^1_0(\Omega)$, $z \in M$으로 꼭 한 가지로 쓰이고 구하는 값은 $\lVert z \rVert_{\mathbf{H}^1}$이다. $z$를 주는 함수를 $h$라 하면 $u - z \in \mathbf{H}^1_0(\Omega)$이므로 $h(0) = 0$, $h(1) = 1$이다. 1에 의해 $h = \alpha\cosh + \beta\sinh$이고, $h(0) = \alpha = 0$, $h(1) = \beta\sinh 1 = 1$이므로
$$
h(t) = \frac{\sinh t}{\sinh 1}
$$
이다. 부분적분에 의해
$$
\begin{aligned}
\lVert z \rVert_{\mathbf{H}^1}^2 &= \langle z, J_\Omega h'' \rangle + \langle \mathsf{D}z, J_\Omega h' \rangle \\
&= h(1)h'(1) - h(0)h'(0) \\
&= \frac{\cosh 1}{\sinh 1}
\end{aligned}
$$
이다. 거리의 최솟값은 $\sqrt{\cosh 1/\sinh 1} = 1.1458\cdots$이다. $\lVert u \rVert_{\mathbf{H}^1} = \sqrt{4/3} = 1.1547\cdots$보다 조금 작을 뿐이다.
:::

:::exercise[한 점의 값을 기울기로 누르기]
$\Omega = (0, 1)$이고 $u \in \mathbf{H}^1_0(\Omega)$를 주는 연속함수를 $f : [0, 1] \to \mathbb{R}$라 하자.

1. 모든 $c \in (0, 1)$에서 $f(c)^2 \le c(1 - c)\lVert \mathsf{D}u \rVert^2$임을 보여라.
2. $c \in (0, 1)$마다, 1의 등호가 성립하는 $0$이 아닌 $u$를 구하라.
3. 1을 적분하여 $\lVert u \rVert^2 \le \frac16\lVert \mathsf{D}u \rVert^2$을 얻어라. 이 상수는 가장 좋은 상수인가?
:::

:::solution
**1.** [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3)에 의해 $f(0) = f(1) = 0$이다. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)에 의해
$$
\begin{aligned}
f(c) &= \langle \mathsf{D}u, J_\Omega\chi_{(0, c)} \rangle, \\
0 &= f(1) - f(0) = \langle \mathsf{D}u, J_\Omega1 \rangle
\end{aligned}
$$
이므로, $q_c = \chi_{(0, c)} - c$로 두면 $f(c) = \langle \mathsf{D}u, J_\Omega q_c \rangle$이다.
$$
\begin{aligned}
\int_0^1 q_c^2 &= c(1 - c)^2 + (1 - c)c^2 \\
&= c(1 - c)
\end{aligned}
$$
이므로 코시–슈바르츠 부등식에서 1이 나온다.

**2.** $\mathsf{D}u = J_\Omega q_c$이면 등호가 성립한다. 그런 $u$는
$$
w_c(t) =
\begin{cases}
(1 - c)t & (0 \le t \le c) \\
c(1 - t) & (c \le t \le 1)
\end{cases}
$$
가 준다. $w_c$는 연속이고 두 식이 $t = c$에서 $c(1 - c)$로 같으며, $c$를 뺀 곳에서 도함수가 $1 - c$와 $-c$, 곧 $q_c$이다. $w_c(0) = w_c(1) = 0$이므로 경계에서 0 인 연속함수의 (2)의 (ii)에 의해 $J_\Omega w_c \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}(J_\Omega w_c) = J_\Omega q_c$이다. 실제로 $w_c(c)^2 = c^2(1 - c)^2 = c(1 - c)\lVert J_\Omega q_c \rVert^2$이다.

**3.** $\lVert u \rVert^2 = \int_0^1 f(c)^2\,dc$이므로 1에 의해
$$
\begin{aligned}
\lVert u \rVert^2 &\le \lVert \mathsf{D}u \rVert^2\int_0^1 c(1 - c)\,dc \\
&= \frac16\lVert \mathsf{D}u \rVert^2
\end{aligned}
$$
이다. 가장 좋은 상수가 아니다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)은 상수 $\frac{1}{\pi^2} = 0.1013\cdots$을 주고, 이것은 $\frac16 = 0.1666\cdots$보다 작다. 1의 등호를 주는 함수가 $c$마다 달라서, 적분하면 한 함수로는 등호에 닿을 수 없다.
:::

:::exercise[좌표축을 돌려 상수를 좋게 하기]
$\Omega = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_2 > 0,\ x_1 + x_2 < 1\}$이라 하자.

1. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (2)를 $\Omega$에 바로 써서, 모든 $u \in \mathbf{H}^1_0(\Omega)$에서 $\kappa\lVert u \rVert^2 \le \lVert \mathsf{D}u \rVert^2$인 양수 $\kappa$를 하나 구하라.
2. 좌표축을 $45$도 돌린 뒤 같은 부등식을 써서 $\kappa = \frac{5\pi^2}{2}$로 할 수 있음을 보여라.
3. $w(x) = x_1x_2(1 - x_1 - x_2)$라 하자. $J_\Omega w \in \mathbf{H}^1_0(\Omega)$임을 보이고, $\kappa$를 $56$보다 크게 잡을 수 없음을 보여라.
:::

:::solution
**1.** $\Omega$의 점에서 $0 < x_1 < 1$이고 $0 < x_2 < 1$이므로 $\ell_1 = \ell_2 = 1$로 쓰면 $\kappa = 2\pi^2$이다.

**2.** $Q$를 열이 $\frac{1}{\sqrt2}(1, 1)$, $\frac{1}{\sqrt2}(-1, 1)$인 직교행렬이라 하고 $\Omega'' = \{y \in \mathbb{R}^2 : Qy \in \Omega\}$, $T : \Omega'' \to \Omega$, $T(y) = Qy$라 하자. $x = Qy$이면
$$
y_1 = \frac{x_1 + x_2}{\sqrt2}, \quad y_2 = \frac{x_2 - x_1}{\sqrt2}
$$
이다. $\Omega$에서 $0 < x_1 + x_2 < 1$이고 $-1 < x_2 - x_1 < 1$이므로, $\Omega''$의 점에서 $y_1$은 너비 $\frac{1}{\sqrt2}$인 구간에, $y_2$는 너비 $\sqrt2$인 구간에 든다.

$u \in \mathbf{H}^1_0(\Omega)$라 하자. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (4)에 의해 $T^*u \in \mathbf{H}^1_0(\Omega'')$이고, [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (i)과 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (3)에 의해 $\lVert \mathsf{D}(T^*u) \rVert = \lVert \mathsf{D}u \rVert$이고 $\lVert T^*u \rVert = \lVert u \rVert$이다. $\Omega''$에서 푸앵카레–프리드릭스 부등식의 (2)를 쓰면
$$
\begin{aligned}
\lVert \mathsf{D}u \rVert^2 &\ge \pi^2\Bigl(2 + \frac12\Bigr)\lVert u \rVert^2 \\
&= \frac{5\pi^2}{2}\lVert u \rVert^2
\end{aligned}
$$
이다.

**3.** $w$는 다항식이고, $\partial\Omega$의 점에서는 $x_1$, $x_2$, $1 - x_1 - x_2$ 가운데 하나가 $0$이므로 $w = 0$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$이다.

적분은 삼각형을 한 좌표로 잘라 계산한다([[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)). $x_1 = t$이면 $x_2$는 $0$에서 $1 - t$까지 움직이고 $\int_0^L s^2(L - s)^2\,ds = \frac{L^5}{30}$이므로
$$
\begin{aligned}
\lVert J_\Omega w \rVert^2 &= \frac{1}{30}\int_0^1 t^2(1 - t)^5\,dt \\
&= \frac{1}{30} \cdot \frac{1}{168} = \frac{1}{5040}
\end{aligned}
$$
이다. 또 $\partial_1w(x) = x_2(1 - x_2 - 2x_1)$이고 $\int_0^L (L - 2s)^2\,ds = \frac{L^3}{3}$이므로, $x_2 = t$로 자르면
$$
\begin{aligned}
\lVert \mathsf{D}_1(J_\Omega w) \rVert^2 &= \frac13\int_0^1 t^2(1 - t)^3\,dt \\
&= \frac13 \cdot \frac{1}{60} = \frac{1}{180}
\end{aligned}
$$
이다. $w$는 두 좌표를 맞바꾸어도 같으므로 $\lVert \mathsf{D}_2(J_\Omega w) \rVert^2$도 같은 값이고, $\lVert \mathsf{D}(J_\Omega w) \rVert^2 = \frac{1}{90}$이다. $\kappa\lVert J_\Omega w \rVert^2 \le \lVert \mathsf{D}(J_\Omega w) \rVert^2$이려면 $\kappa \le \frac{5040}{90} = 56$이어야 한다.

2의 상수는 $24.67\cdots$이므로 가장 좋은 상수는 $24.67\cdots$ 이상 $56$ 이하이다.
:::

:::exercise[일부에서 0 인 원소의 부등식]
$Q \subseteq \mathbb{R}^n$을 모든 변의 길이가 $\ell$ 이하인 비퇴화 닫힌 상자의 내부라 하고, $V \subseteq Q$가 조르당 가측인 열린집합이며 $\operatorname{vol}(V) = \theta\operatorname{vol}(Q)$, $0 < \theta \le 1$이라 하자.

1. $u \in \mathbf{H}^1(Q)$가 $\operatorname{res}_Vu = 0$이면
   $$
   \lVert u \rVert^2 \le \frac{\ell^2}{\theta\pi^2}\lVert \mathsf{D}u \rVert^2
   $$
   임을 보여라.
2. $n \ge 2$라 하자. 공집합이 아닌 모든 $V$와, $\operatorname{res}_Vu = 0$인 모든 $u \in \mathbf{H}^1(Q)$에서 $\lVert u \rVert \le C\lVert \mathsf{D}u \rVert$인, $V$에 따르지 않는 실수 $C$는 없음을 보여라.
3. $n = 1$이면 그런 $C$가 있음을 보여라.
:::

:::solution
**1.** $\partial V$는 부피가 $0$이고([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)) 닫힌집합이므로 $\partial V \cap Q$는 $Q$에서 뺄 수 있는 집합이다. [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (4)의 (ii)에 의해 $\mathsf{M}_{\chi_V}u = \operatorname{ext}_Q(\operatorname{res}_Vu) = 0$이다. 그러므로
$$
\begin{aligned}
\langle u, J_Q1 \rangle &= \langle \mathsf{M}_{1 - \chi_V}u, J_Q1 \rangle \\
&= \langle u, J_Q(1 - \chi_V) \rangle
\end{aligned}
$$
이고, $\int_Q (1 - \chi_V)^2 = (1 - \theta)\operatorname{vol}(Q)$이므로 평균 $\overline{u}$에 대하여
$$
\begin{aligned}
\operatorname{vol}(Q)\,\overline{u}^2 &= \frac{\langle u, J_Q1 \rangle^2}{\operatorname{vol}(Q)} \\
&\le (1 - \theta)\lVert u \rVert^2
\end{aligned}
$$
이다. 한편 $\lVert u - \overline{u}J_Q1 \rVert^2 = \lVert u \rVert^2 - \operatorname{vol}(Q)\,\overline{u}^2$이므로 이 값은 $\theta\lVert u \rVert^2$ 이상이다. [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (1)에 의해
$$
\begin{aligned}
\theta\lVert u \rVert^2 &\le \lVert u - \overline{u}J_Q1 \rVert^2 \\
&\le \frac{\ell^2}{\pi^2}\lVert \mathsf{D}u \rVert^2
\end{aligned}
$$
이다.

**2.** $p \in Q$를 고르고 $0 < \delta < 1$을 $C(p, \delta) \subseteq Q$이게 잡자. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (1)의 $u_\delta$를 $\Omega = Q$에서 쓰고 $u = J_Q1 - u_\delta$, $V = B(p, \delta^2)$이라 하자. $\chi_\delta(x - p)$는 $V$에서 $1$이므로 $\operatorname{res}_Vu = 0$이다. 공은 조르당 가측이다. 같은 (1)에 의해 $\delta \to 0$일 때
$$
\begin{gathered}
\lVert \mathsf{D}u \rVert^2 = E_n(\delta) \to 0, \\
\lVert u \rVert \ge \sqrt{\operatorname{vol}(Q)} - \lVert u_\delta \rVert \to \sqrt{\operatorname{vol}(Q)}
\end{gathered}
$$
이다. 부등식을 만족하는 $C$가 있다면 극한에서 $\sqrt{\operatorname{vol}(Q)} \le 0$이 되어 모순이다. 이때 $\theta$도 $0$으로 가므로 1과 어긋나지 않는다.

**3.** $Q = (a, b)$라 하고 $u$를 주는 연속함수를 $f : [a, b] \to \mathbb{R}$라 하자. $V$는 공집합이 아니고 $\operatorname{res}_Vu = 0$이므로 $f$는 $V$의 점 $t_0$에서 $0$이다([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)). [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)에 의해 모든 $t$에서 $|f(t)| = |f(t) - f(t_0)| \le (b - a)^{1/2}\lVert \mathsf{D}u \rVert$이고, 제곱하여 적분하면 $\lVert u \rVert \le (b - a)\lVert \mathsf{D}u \rVert$이다. $C = b - a$는 $V$에 따르지 않는다.
:::

:::exercise[두 영역의 공통부분]
$\Omega \subseteq \mathbb{R}^n$이 유계 열린집합이고 $\Omega_1, \Omega_2 \subseteq \Omega$가 열린집합이라 하자. $E = \Omega_1 \cap \Omega_2$로 쓴다.

1. $0 \le \varphi \in C_c^1(\Omega_1)$, $0 \le \psi \in C_c^1(\Omega_2)$이고, 둘을 $0$으로 늘인 $\Omega$ 위의 함수를 $\widetilde\varphi$, $\widetilde\psi$라 하자. $\min(\widetilde\varphi, \widetilde\psi)$가 주는 원소는 $\operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$에 듦을 보여라.
2. 다음을 증명하라.
   $$
   \begin{aligned}
   &\operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega_1)) \cap \operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega_2)) \\
   &\quad = \operatorname{ext}_\Omega(\mathbf{H}^1_0(E))
   \end{aligned}
   $$
:::

:::solution
$i = 1, 2$에서 $M_i = \operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega_i))$, $M = \operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$로 쓴다. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 셋 모두 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이다.

**1.** $\varphi$가 콤팩트 집합 $K_1 \subseteq \Omega_1$ 밖에서, $\psi$가 콤팩트 집합 $K_2 \subseteq \Omega_2$ 밖에서 $0$이라 하자. $K = K_1 \cap K_2$는 $E$에 포함되는 콤팩트 집합이다. $x \in \Omega - K$이면 $\widetilde\varphi(x)$와 $\widetilde\psi(x)$ 가운데 하나는 $0$이고 다른 하나는 $0$ 이상이므로 $\min(\widetilde\varphi, \widetilde\psi)(x) = 0$이다. 이 함수가 주는 원소를 $z$라 하면 $\operatorname{res}_{\Omega - K}z = 0$이다. $z$는 $J_\Omega\widetilde\varphi$와 $J_\Omega\widetilde\psi$의 최소이므로 [[positive-part-in-h1|양의 부분과 절댓값]]의 (4)에 의해 $\mathbf{H}^1(\Omega)$의 원소이다. 영 연장과 공 위에서 0 인 원소의 (1)의 (ii)에 의해 $\operatorname{res}_Ez \in \mathbf{H}^1_0(E)$이고 $z = \operatorname{ext}_\Omega(\operatorname{res}_Ez) \in M$이다.

**2.** $w \in \mathbf{H}^1_0(E)$이면 영 연장의 (1)의 (i)을 $E \subseteq \Omega_i$에 써서 $\operatorname{ext}_{\Omega_i}w \in \mathbf{H}^1_0(\Omega_i)$이고, $\operatorname{ext}_\Omega w = \operatorname{ext}_\Omega(\operatorname{ext}_{\Omega_i}w) \in M_i$이다([[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (5)). 따라서 $M \subseteq M_1 \cap M_2$이다.

거꾸로 $u \in M_1 \cap M_2$이고 $u = \operatorname{ext}_\Omega w_i$, $w_i \in \mathbf{H}^1_0(\Omega_i)$라 하자. [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (1)의 (iii)에 의해 $u^+ = \operatorname{ext}_\Omega(w_i^+)$이고 양의 부분과 절댓값의 (1)에 의해 $w_i^+ \in \mathbf{H}^1_0(\Omega_i)$이므로 $u^+ \in M_1 \cap M_2$이다. $u^-$도 같다. $u = u^+ - u^-$이고 $M$은 부분공간이므로, $u \ge 0$이고 $w_i \ge 0$일 때만 증명하면 된다.

$\varepsilon > 0$이라 하자. 양의 부분과 절댓값의 (3)에 의해 $0 \le \varphi \in C_c^1(\Omega_1)$과 $0 \le \psi \in C_c^1(\Omega_2)$가 있어 $w_1$과 $J_{\Omega_1}\varphi$, $w_2$와 $J_{\Omega_2}\psi$의 $\mathbf{H}^1$의 거리가 각각 $\varepsilon$보다 작다. $a = J_\Omega\widetilde\varphi$, $b = J_\Omega\widetilde\psi$라 하자. 영 연장은 $\mathbf{H}^1$의 노름을 지키므로
$$
\begin{gathered}
\lVert u - a \rVert_{\mathbf{H}^1} < \varepsilon, \quad \lVert u - b \rVert_{\mathbf{H}^1} < \varepsilon, \\
\lVert a - b \rVert_{\mathbf{H}^1} < 2\varepsilon
\end{gathered}
$$
이다. $z = \min(a, b) = a - (a - b)^+$는 1에 의해 $M$의 원소이다. $\lVert (a - b)^+ \rVert \le \lVert a - b \rVert$이고 양의 부분과 절댓값의 (1)에 의해 $\lVert \mathsf{D}(a - b)^+ \rVert \le \lVert \mathsf{D}(a - b) \rVert$이므로
$$
\begin{aligned}
&\lVert u - z \rVert_{\mathbf{H}^1} \\
&\ \le \lVert u - a \rVert_{\mathbf{H}^1} + \lVert (a - b)^+ \rVert_{\mathbf{H}^1} \\
&\ < 3\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이고 $M$은 닫힌집합이므로 $u \in M$이다.
:::

:::exercise[평면에서 점을 뺄 때와 선을 뺄 때]
$Q = \{x \in \mathbb{R}^2 : -1 < x_1 < 1,\ -1 < x_2 < 1\}$이고 $L = \{x \in Q : x_1 = 0\}$이라 하자.

1. $w(x) = (1 - x_1^2)(1 - x_2^2)$이면 $J_Qw \in \mathbf{H}^1_0(Q)$이지만 $J_Qw \notin \operatorname{ext}_Q(\mathbf{H}^1_0(Q - L))$임을 보여라.
2. $J_Q(x_1w) \in \operatorname{ext}_Q(\mathbf{H}^1_0(Q - L))$임을 보여라.
3. $Q$에서 유한집합 $S$를 뺐을 때와 비교하라.
:::

:::solution
**1.** $w$는 다항식이고 $\partial Q$에서 $0$이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_Qw \in \mathbf{H}^1_0(Q)$이다.

$Q - L$에서 $x_1 > 0$이면 $s(x) = 1$, $x_1 < 0$이면 $s(x) = -1$이라 하자. $s$는 $Q - L$에서 연속미분가능하고 편도함수가 $0$이므로 $J_{Q-L}s \in \mathbf{H}^1(Q - L)$이고 $\mathsf{D}_1(J_{Q-L}s) = 0$이다. $v \in \mathbf{H}^1_0(Q - L)$이고 $J_Qw = \operatorname{ext}_Qv$라 하자. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $\mathsf{D}_1(J_Qw) = \operatorname{ext}_Q(\mathsf{D}_1v)$이다. $L$은 $Q$에서 뺄 수 있는 집합이므로 $s$는 $\mathbf{L}^2(Q)$의 원소 $J_Qs$도 주고, 그 제한은 $J_{Q-L}s$이다. 따라서
$$
\begin{aligned}
&\langle \mathsf{D}_1(J_Qw), J_Qs \rangle \\
&\quad = \langle \mathsf{D}_1v, J_{Q-L}s \rangle \\
&\quad = -\langle v, \mathsf{D}_1(J_{Q-L}s) \rangle = 0
\end{aligned}
$$
이다. 둘째 등호는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)이다. 그런데 직접 계산하면
$$
\begin{aligned}
&\int_{Q - L} -2x_1s(x)(1 - x_2^2)\,dx \\
&\ = -2\int_{-1}^1 |x_1|\,dx_1 \\
&\qquad \cdot \int_{-1}^1 (1 - x_2^2)\,dx_2 \\
&\ = -2 \cdot 1 \cdot \frac43 = -\frac83
\end{aligned}
$$
이므로 모순이다.

**2.** $Q - L$의 폐포는 $\overline{Q}$이고, 경계는 $\partial Q$와, $x_1 = 0$인 $\overline{Q}$의 점 전체의 합집합이다. $x_1w$는 다항식이고 이 경계의 모든 점에서 $0$이므로, $Q - L$에서 경계에서 0 인 연속함수의 (2)의 (i)을 쓰면 $J_{Q-L}(x_1w) \in \mathbf{H}^1_0(Q - L)$이다. $L$은 뺄 수 있는 집합이므로 그 영 연장은 $J_Q(x_1w)$이다([[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)).

**3.** $S \subseteq Q$가 유한집합이면 [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $\operatorname{ext}_Q(\mathbf{H}^1_0(Q - S)) = \mathbf{H}^1_0(Q)$이다. 점과 선은 둘 다 부피가 $0$이어서 $\mathbf{L}^2(Q)$에서는 차이가 없지만, 평면에서 점은 경계에서 $0$이라는 조건에 보이지 않고 선은 보인다.
:::
