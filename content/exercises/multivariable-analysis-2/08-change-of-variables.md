---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, 연습문제 7.3.18, trench_real_analysis.tex:36357–36360 — 문제 '단체를 늘려 구하는 적분'과 같은 발상(좌표를 상수배하는 사상으로 넓이·부피와 적분을 옮긴다). 출처는 타원체의 부피를 묻는다"
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, 연습문제 7.3.13, trench_real_analysis.tex:36284–36315 — 문제 '행렬식의 절댓값을 뺀 식'과 이어지는 상황(좌표의 부호를 바꾸는 사상에서 적분이 어떻게 바뀌는가)을 다룬다"
added: 2026-12-03
---

:::exercise[제곱으로 민 정사각형 위의 적분]
$h(x) = (x_1 + x_2^2,\ x_2)$로 정한 $h : \mathbb{R}^2 \to \mathbb{R}^2$와 $(0, 0)$, $(1, 1)$이 정하는 닫힌 상자 $Q$를 생각하자. 변수 바꾸기 정리를 써서 $\operatorname{vol}(h(Q))$와, $y$에서의 값이 $y_1$인 함수 $h(Q) \to \mathbb{R}$의 적분을 구하여라.
:::

:::solution
**가정의 확인.** $U = \mathbb{R}^2$는 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)의 좌표 함수와 (3), (4)에 의해 두 성분 $x_1 + x_2 \cdot x_2$와 $x_2$는 연속미분가능하고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $h$는 연속미분가능하다. $h(x) = h(x')$이면 둘째 성분에서 $x_2 = x'_2$이고, 첫째 성분에서 $x_1 = x'_1$이므로 $h$는 단사이다.

[[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (ii)에 의해 첫째 성분의 편도함수는 $1$과 $2x_2$, 둘째 성분의 편도함수는 $0$과 $1$이다. [[jacobian-matrix|야코비 행렬]]의 (2)와 [[determinant|행렬식]]의 (4)에 의해
$$
\begin{gathered}
[Dh(x)] = \begin{pmatrix} 1 & 2x_2 \\ 0 & 1 \end{pmatrix}, \\
\det [Dh(x)] = 1
\end{gathered}
$$
이고, [[volume-under-linear-map|선형사상과 부피]]의 (3)의 (iii)에 의해 $Dh(x)$는 가역이다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)과 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 $Q$는 콤팩트이고 조르당 가측이다.

**부피.** [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)와 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\operatorname{vol}(h(Q)) = \int_Q 1\,dx = \operatorname{vol}(Q) = 1$이다.

**적분.** $f(y) = y_1$로 정한 $f : h(Q) \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (5)에 의해 연속이다. 변수 바꾸기 정리의 (1)에 의해
$$
\int_{h(Q)} f = \int_Q (x_1 + x_2^2)\,dx
$$
이다. 상자의 (7)의 (ii)에 의해 $Q = \{\varphi(s, t) : 0 \le s \le 1,\ 0 \le t \le 1\}$이고($\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것), 이것은 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)에서 값이 $0$과 $1$인 상수함수로 만든 $W_0$이다. 그 (5)와 [[antiderivative-and-integral-of-power|거듭제곱의 적분]]의 (3), [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $G_0(s) = \int_0^1 (s + t^2)\,dt = s + \tfrac{1}{3}$이고
$$
\begin{aligned}
\int_{h(Q)} f &= \int_0^1 \Bigl(s + \frac{1}{3}\Bigr)\,ds \\
&= \frac{1}{2} + \frac{1}{3} = \frac{5}{6}
\end{aligned}
$$
이다.
:::

:::exercise[행렬식이 1 이하인 사상의 상]
$U$가 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$이 연속미분가능하며, $S \subseteq U$가 콤팩트이고 조르당 가측이며, $S$의 모든 점 $x$에서 $Dg(x)$가 가역이고 $|\det [Dg(x)]| \le 1$이라 하자. $g$가 단사라고 가정하지 않고 $\operatorname{vol}(g(S)) \le \operatorname{vol}(S)$임을 보여라.
:::

:::solution
[[change-of-variables-inequality|변수 바꾸기 부등식]]의 (1)에 의해 $g(S)$는 조르당 가측이고, $x$에서의 값이 $|\det [Dg(x)]|$인 함수 $S \to \mathbb{R}$는 $S$ 위에서 리만 적분가능하다. 이 함수의 값은 모두 $0$ 이상 $1$ 이하이므로 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)를 $m = 0$, $M = 1$로 쓰면 $\int_S |\det [Dg(x)]|\,dx \le 1 \cdot \operatorname{vol}(S)$이다. 변수 바꾸기 부등식의 (3)과 합치면
$$
\begin{aligned}
\operatorname{vol}(g(S)) &\le \int_S |\det [Dg(x)]|\,dx \\
&\le \operatorname{vol}(S)
\end{aligned}
$$
이다. 변수 바꾸기 부등식은 $g$가 단사이기를 요구하지 않으므로 단사의 가정은 쓰이지 않았다.
:::

:::exercise[행렬식의 범위로 부피의 범위 정하기]
$U$, $g$, $S$가 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1), (2)의 가정을 만족하고(특히 $g$는 단사), 실수 $c$, $C$가 $S$의 모든 점 $x$에서 $c \le |\det [Dg(x)]| \le C$를 만족한다고 하자.
$$
c \operatorname{vol}(S) \le \operatorname{vol}(g(S)) \le C \operatorname{vol}(S)
$$
임을 보여라.
:::

:::solution
변수 바꾸기 정리의 (2)에 의해 $\operatorname{vol}(g(S)) = \int_S |\det [Dg(x)]|\,dx$이고, (1)에 의해 이 적분의 피적분함수는 $S$ 위에서 리만 적분가능하다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)를 $m = c$, $M = C$로 쓰면
$$
\begin{aligned}
c \operatorname{vol}(S) &\le \int_S |\det [Dg(x)]|\,dx \\
&\le C \operatorname{vol}(S)
\end{aligned}
$$
이다. 위 등식과 합치면 구하는 부등식이다.

오른쪽 부등식은 [[change-of-variables-inequality|변수 바꾸기 부등식]]의 (3)만으로도 나오고 단사가 필요 없다. 왼쪽 부등식에는 변수 바꾸기 정리의 등식, 곧 단사의 가정이 쓰였다.
:::

:::exercise[단체를 늘려 구하는 적분]
$s > 0$이고 $g(x) = sx$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}^2$를 생각하자. $\Delta_2 = \{x \in \mathbb{R}^2 : 0 \le x_1,\ 0 \le x_2,\ x_1 + x_2 \le 1\}$, $\Delta_2(s) = \{sx : x \in \Delta_2\}$로 두자.

1. $\Delta_2(s)$ 위의 모든 연속함수 $f$에서 $\int_{\Delta_2(s)} f = s^2 \int_{\Delta_2} f(sx)\,dx$임을 보여라.
2. $y$에서의 값이 $y_1 + y_2$인 함수의 $\Delta_2(s)$ 위의 적분을 구하여라.
:::

:::solution
**$\Delta_2$.** $\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $x \in \Delta_2$이면 $0 \le x_1 \le 1$이고 $0 \le x_2 \le 1 - x_1$이며, 거꾸로 이 두 조건은 $x \in \Delta_2$를 준다. 따라서 $\Delta_2$는 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)(아래에서 "영역 (5)")에서 $a = 0$, $b = 1$, $g_0(u) = 0$, $h_0(u) = 1 - u$로 만든 $W_0$이다. $g_0$, $h_0$은 [[continuous-function|연속함수]]의 (4)와 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속이고 $[0, 1]$에서 $g_0 \le h_0$이다. 영역 (5)에 의해 $\Delta_2$는 콤팩트이고 조르당 가측이다.

**1.** $g$는 선형사상 $s\,i_{\mathbb{R}^2}$이므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)에 의해 연속미분가능하고 모든 $x$에서 $Dg(x) = s\,i_{\mathbb{R}^2}$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (4), (5)에 의해 $[Dg(x)] = sI_2$이고 [[determinant|행렬식]]의 (4)에 의해 $\det [Dg(x)] = s \cdot s - 0 \cdot 0 = s^2 > 0$이다. [[volume-under-linear-map|선형사상과 부피]]의 (3)의 (iii)에 의해 $Dg(x)$는 가역이다. $sx = sx'$이면 $s \ne 0$이므로 $x = x'$이고 $g$는 단사이다. $U = \mathbb{R}^2$는 열린집합이고 $g(\Delta_2) = \Delta_2(s)$이다. [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1)에 의해 연속인 $f : \Delta_2(s) \to \mathbb{R}$는 $\Delta_2(s)$ 위에서 리만 적분가능하고
$$
\int_{\Delta_2(s)} f = \int_{\Delta_2} f(sx)\,s^2\,dx
$$
이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)에 의해 오른쪽은 $s^2 \int_{\Delta_2} f(sx)\,dx$이다.

**2.** $F(x) = x_1 + x_2$로 정한 $F : \Delta_2 \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i), (2), (5)에 의해 연속이다. $0 \le u < 1$이면 $g_0(u) < h_0(u)$이고, [[antiderivative-and-integral-of-power|거듭제곱의 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\begin{aligned}
G_0(u) &= \int_0^{1 - u} (u + t)\,dt \\
&= u(1 - u) + \frac{(1 - u)^2}{2} \\
&= \frac{1 - u^2}{2}
\end{aligned}
$$
이다. $u = 1$이면 $G_0(1) = 0 = (1 - 1^2)/2$이다. 영역 (5)에 의해
$$
\begin{aligned}
\int_{\Delta_2} F &= \int_0^1 \frac{1 - u^2}{2}\,du \\
&= \frac{1}{2}\Bigl(1 - \frac{1}{3}\Bigr) = \frac{1}{3}
\end{aligned}
$$
이다. $f(y) = y_1 + y_2$로 정한 $f : \Delta_2(s) \to \mathbb{R}$는 같은 까닭으로 연속이고, $x \in \Delta_2$에서 $f(sx) = s(x_1 + x_2) = sF(x)$이다. 1과 조르당 가측 집합 위의 적분의 성질의 (1)에 의해
$$
\int_{\Delta_2(s)} f = s^2 \cdot s \int_{\Delta_2} F = \frac{s^3}{3}
$$
이다.
:::

:::exercise[행렬식의 절댓값을 뺀 식]
$g(x) = (x_2,\ x_1 + x_2^2)$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}^2$와 $(0, 0)$, $(1, 1)$이 정하는 닫힌 상자 $Q$를 생각하자. $g$는 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1), (2)의 가정을 만족함을 보이고,
$$
\operatorname{vol}(g(Q)) \ne \int_Q \det [Dg(x)]\,dx
$$
임을 보여라. 곧 변수 바꾸기 정리에서 $|\det [Dg(x)]|$를 $\det [Dg(x)]$로 바꿀 수 없다.
:::

:::solution
$\tau = \tau_{1,2}$는 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 좌표 맞바꾸기이고, 문제 1의 $h$에 대하여 모든 $x$에서 $g(x) = \tau(h(x))$이다.

**가정.** 문제 1에서와 같이 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $g$는 $\mathbb{R}^2$에서 연속미분가능하다. $g(x) = g(x')$이면 첫째 성분에서 $x_2 = x'_2$이고 둘째 성분에서 $x_1 = x'_1$이므로 $g$는 단사이다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (ii), [[jacobian-matrix|야코비 행렬]]의 (2)와 [[determinant|행렬식]]의 (4)에 의해
$$
\begin{gathered}
[Dg(x)] = \begin{pmatrix} 0 & 1 \\ 1 & 2x_2 \end{pmatrix}, \\
\det [Dg(x)] = 0 \cdot 2x_2 - 1 \cdot 1 = -1
\end{gathered}
$$
이고, [[volume-under-linear-map|선형사상과 부피]]의 (3)의 (iii)에 의해 $Dg(x)$는 가역이다. $Q$는 문제 1에서와 같이 콤팩트이고 조르당 가측이다.

**두 값.** 변수 바꾸기 정리의 (2)와 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\operatorname{vol}(g(Q)) = \int_Q |-1|\,dx = \operatorname{vol}(Q) = 1$이다. 같은 (4)에 의해 $\int_Q \det [Dg(x)]\,dx = (-1)\operatorname{vol}(Q) = -1$이다. $1 \ne -1$이다.

$g(Q) = \tau(h(Q))$이므로 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (4)의 (i)과 문제 1에서도 $\operatorname{vol}(g(Q)) = \operatorname{vol}(h(Q)) = 1$을 얻는다. 같은 방법으로 $y$에서의 값이 $y_1$인 함수의 $g(Q)$ 위의 적분은 변수 바꾸기 정리의 (1)에 의해 $\int_Q x_2 \cdot 1\,dx$이고, 이것은 문제 1에서와 같이 두 그래프 사이의 영역의 (5)와 [[antiderivative-and-integral-of-power|거듭제곱의 적분]]의 (3)으로 $\int_0^1 \tfrac{1}{2}\,ds = \tfrac{1}{2}$이며, 절댓값을 뺀 식은 $-\tfrac{1}{2}$을 준다.

한 변수의 치환적분에는 절댓값이 없는데, 변수 바꾸기 정리의 (3)의 (iii)이 말하듯 거기서는 순감소인 $u$에서 방향 있는 적분 $\int_{u(a)}^{u(b)}$의 위아래 끝이 바뀌어 부호를 맞춘다. $\int_S$에는 방향이 없으므로 절댓값이 필요하다.
:::
