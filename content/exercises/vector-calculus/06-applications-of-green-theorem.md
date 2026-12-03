---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, 10.6.1소절 Exercises, 연습문제 10.6.4 (p.133)"
    note: "문제 '넓이를 주는 일차 함수 쌍'의 특별한 경우인 세 적분 $\\int_\\Gamma x\\,dy$, $-\\int_\\Gamma y\\,dx$, $\\tfrac{1}{2}\\int_\\Gamma -y\\,dx + x\\,dy$는 출처 연습문제 10.6.4(원판의 경계를 따른 $-y\\,dx$, $x\\,dy$, $\\tfrac{-y}{2}dx + \\tfrac{x}{2}dy$의 적분을 구하라)의 세 적분과 같은 것이다. 출처의 영역은 원판이다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, 10.6.1소절 Exercises, 연습문제 10.6.5 (p.133)"
    note: "문제 '세 꼭짓점으로 정한 삼각형의 넓이'에서 꼭짓점의 좌표로 넓이 $\\tfrac{1}{2}\\lvert D \\rvert$를 구하는 것은, 출처 연습문제 10.6.5(그린 정리로 꼭짓점이 $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$인 삼각형의 넓이가 $\\tfrac{1}{2}\\lvert x_1y_2 + x_2y_3 + x_3y_1 - y_1x_2 - y_2x_3 - y_3x_1 \\rvert$임을 보여라)의 공식을 구체적인 삼각형에 쓰는 것이다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.5 (p.131)"
    note: "문제 '회오리 벡터장에 기울기를 더한 벡터장'에서 직사각형 둘레를 따른 적분이 원점이 안에 있는지에 따라 $0$이 아닌 값과 $0$으로 갈리는 것은, 출처 Example 10.6.5(원점을 안쪽에 품는 직사각형을 도는 회오리 벡터장의 적분이 $2\\pi$이고, 원점을 품지 않으면 $0$이어서 'this integral can detect whether the origin is inside')와 같은 현상이다. 출처는 회오리 벡터장만 다루고 작은 원과 비교한다. 문제 '직사각형 틀 위의 다항식 벡터장'에서 바깥 직사각형과 안쪽 직사각형 사이의 영역을 네 조각으로 잘라 그린 정리를 쓰는 것도 이 예에서 직사각형과 원 사이의 영역을 네 조각으로 자르는 것과 같은 방법이다."
added: 2026-12-03
---

:::exercise[가로 단순 영역의 넓이를 세 적분으로]
$f, g : [-1, 1] \to \mathbb{R}$를 $f(y) = y^4 - 1$, $g(y) = 1 - y^2$으로 정하자.

1. $(-1, 1, \{-1, 1\}, f, g)$가 가로 단순 영역의 자료임을 보이고, 그 영역 $K$의 넓이를 반복 적분으로 구하라.
2. 경계 곡선열 $\Gamma$에서 $\int_\Gamma x\,dy$와 $\int_\Gamma y\,dx$를 경계 곡선열 위의 적분 공식으로 구하고, 선적분으로 구하는 넓이의 세 꼴과 맞춰 보라.
:::

:::solution
**1.** $f$, $g$는 다항함수라 $[-1, 1]$에서 연속미분가능하므로([[continuously-differentiable|연속미분가능한 함수]]의 (3)) [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (1)의 (iii)에 의해 분할 $\{-1, 1\}$에 대해 조각마다 연속미분가능하다. $-1 \le y \le 1$이면
$$
g(y) - f(y) = (1 - y^2)(2 + y^2) \ge 0
$$
이므로 $(-1, 1, \{-1, 1\}, f, g)$는 가로 단순 영역의 자료이다. (2)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &= \int_{-1}^{1} (2 - y^2 - y^4)\,dy \\
&= 4 - \frac{2}{3} - \frac{2}{5} = \frac{44}{15}
\end{aligned}
$$
이다. 적분은 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)으로 계산했다.

**2.** 세로 단순 영역과 가로 단순 영역의 (6)의 (i)에 의해
$$
\begin{aligned}
\int_\Gamma x\,dy &= \int_{-1}^{1} g(y)\,dy - \int_{-1}^{1} f(y)\,dy \\
&= \frac{44}{15}
\end{aligned}
$$
이다. $f(\pm 1) = g(\pm 1) = 0$이므로 (6)의 (ii)에서 피적분함수에 $0$이 곱해져 $\int_{\mu_{-1}} y\,dx = \int_{\mu_1} y\,dx = 0$이다. $f'(y) = 4y^3$, $g'(y) = -2y$이므로 (6)의 (iii)에 의해
$$
\begin{aligned}
\int_\Gamma y\,dx
&= \int_{-1}^{1} y \cdot (-2y)\,dy \\
&\quad - \int_{-1}^{1} y \cdot 4y^3\,dy \\
&= -\frac{4}{3} - \frac{8}{5} = -\frac{44}{15}
\end{aligned}
$$
이다. 따라서 $\int_\Gamma x\,dy = -\int_\Gamma y\,dx = \operatorname{vol}(K)$이고,
$$
\begin{aligned}
\frac{1}{2}\int_\Gamma -y\,dx + x\,dy
&= \frac{1}{2}\Bigl(\frac{44}{15} + \frac{44}{15}\Bigr) \\
&= \frac{44}{15}
\end{aligned}
$$
이다. 이것은 [[area-as-line-integral|선적분으로 구하는 넓이]]의 (3)이 말하는 세 등식이다.
:::

:::exercise[꺾은선 둘레로 구하는 육각형의 넓이]
$T$를 점이 $0, 1, 3$인 $[0, 3]$의 분할이라 하고, $f, g : [0, 3] \to \mathbb{R}$가 $[0, 1]$과 $[1, 3]$에서 각각 일차함수이며
$$
\begin{gathered}
f(0) = 0, \quad f(1) = -1, \quad f(3) = 0, \\
g(0) = 1, \quad g(1) = 2, \quad g(3) = 1
\end{gathered}
$$
이라 하자.

1. 선적분으로 쓰는 꺾은선의 넓이 공식으로 $(0, 3, T, f, g)$의 세로 단순 영역 $K$의 넓이를 구하라.
2. 같은 넓이를 $\int_0^3 (g - f)$로 구해 맞춰 보라.
3. 1에서 쓴 꼭짓점을 거꾸로 따라가는 꺾은선 $\Pi^-$에서 $\tfrac{1}{2}\int_{\Pi^-} -y\,dx + x\,dy$는 무엇인가?
:::

:::solution
**1.** $f$와 $g$는 $f(x) = -x$, $g(x) = 1 + x$ ($0 \le x \le 1$)이고 $f(x) = \tfrac{1}{2}(x - 3)$, $g(x) = \tfrac{1}{2}(5 - x)$ ($1 \le x \le 3$)이다. $[0, 1]$에서 $g - f = 1 + 2x \ge 0$, $[1, 3]$에서 $g - f = 4 - x \ge 0$이다. 따라서 [[area-between-polygonal-graphs|꺾은선으로 둘러싸인 넓이]]의 (3)에 의해 $(0, 3, T, f, g)$는 세로 단순 영역의 자료이다. (3)의 꼭짓점은 $m = 2$이고
$$
\begin{gathered}
v_0 = (0, 0),\ v_1 = (1, -1), \\
v_2 = (3, 0),\ v_3 = (3, 1), \\
v_4 = (1, 2),\ v_5 = (0, 1),\ v_6 = v_0
\end{gathered}
$$
이다. $x_{i-1}y_i - x_iy_{i-1}$을 $i = 1, \dots, 6$에서 차례로 구하면 $0$, $3$, $3$, $5$, $1$, $0$이고 그 합은 $12$이다. (3)의 (ii)에 의해 $\operatorname{vol}(K) = \tfrac{1}{2} \cdot 12 = 6$이다.

**2.** [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)와 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &= \int_0^1 (1 + 2x)\,dx \\
&\quad + \int_1^3 (4 - x)\,dx \\
&= 2 + 4 = 6
\end{aligned}
$$
이다. 1의 값과 같다.

**3.** 1의 꺾은선을 $\Pi$라 하면 [[chain-of-curves|곡선열]]의 (5)의 (ii)에 의해 $\Pi^-$는 $v_6, v_5, \dots, v_0$을 차례로 잇는 꺾은선이다. [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해
$$
\begin{aligned}
&\frac{1}{2}\int_{\Pi^-} -y\,dx + x\,dy \\
&\quad = -\frac{1}{2}\int_\Pi -y\,dx + x\,dy = -6
\end{aligned}
$$
이다. [[area-between-polygonal-graphs|꺾은선으로 둘러싸인 넓이]]의 (2)의 합으로 계산해도 각 항의 부호가 바뀌어 합이 $-12$가 된다. 넓이를 얻으려면 꼭짓점을 (3)의 차례로 따라가야 한다.
:::

:::exercise[넓이를 주는 일차 함수 쌍]
실수 $\alpha$, $\beta$에 대하여 $P(x, y) = -\alpha y$, $Q(x, y) = \beta x$로 정한 $P, Q : \mathbb{R}^2 \to \mathbb{R}$를 생각하고, $\int_\Gamma -\alpha y\,dx + \beta x\,dy$는 이 $P$, $Q$의 $\int_\Gamma P\,dx + Q\,dy$를 뜻한다고 하자.

1. $K$가 세로 단순 영역이거나 가로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이면
   $$
   \begin{aligned}
   &\int_\Gamma -\alpha y\,dx + \beta x\,dy \\
   &\quad = (\alpha + \beta)\operatorname{vol}(K)
   \end{aligned}
   $$
   임을 보여라.
2. 1의 왼쪽이 모든 단순 영역에서 넓이가 되는 $(\alpha, \beta)$를 모두 구하라. 선적분으로 구하는 넓이의 세 꼴은 어느 $(\alpha, \beta)$인가?
:::

:::solution
**1.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해
$$
\begin{gathered}
\partial_1 P = 0, \quad \partial_2 P = -\alpha, \\
\partial_1 Q = \beta, \quad \partial_2 Q = 0
\end{gathered}
$$
이고, 이 편도함수는 상수함수라 연속이다. [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)의 (다)에서 (나)로 가는 방향에 의해 $P$, $Q$는 $\mathbb{R}^2$에서 연속미분가능하다. $K \subseteq \mathbb{R}^2$이므로 [[green-theorem|그린 정리]]의 (1)에 의해
$$
\int_\Gamma -\alpha y\,dx + \beta x\,dy = \int_K (\beta + \alpha)
$$
이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해 $K$는 조르당 가측이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 오른쪽은 $(\alpha + \beta)\operatorname{vol}(K)$이다.

**2.** 1에 의해 왼쪽이 넓이인 것은 $(\alpha + \beta)\operatorname{vol}(K) = \operatorname{vol}(K)$일 때이다. $\alpha + \beta = 1$이면 모든 단순 영역에서 그렇다. 거꾸로 모든 단순 영역에서 그렇다면, 넓이가 $1$인 닫힌 상자 $\{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1\}$(세로 단순 영역과 가로 단순 영역의 (8)과 (2)에 의해 세로 단순 영역이고 넓이가 $\int_0^1 1 = 1$이다)에서 $\alpha + \beta = 1$이 나온다. 따라서 구하는 것은 $\alpha + \beta = 1$인 $(\alpha, \beta)$ 전체이다.

[[area-as-line-integral|선적분으로 구하는 넓이]]의 (3)의 세 꼴 $\int_\Gamma x\,dy$, $-\int_\Gamma y\,dx$, $\tfrac{1}{2}\int_\Gamma -y\,dx + x\,dy$는 차례로 $(\alpha, \beta) = (0, 1)$, $(1, 0)$, $(\tfrac{1}{2}, \tfrac{1}{2})$이다. $-\int_\Gamma y\,dx$는 [[properties-of-line-integrals|선적분의 성질]]의 (1)에 의해 $P(x, y) = -y$, $Q = 0$인 $\int_\Gamma P\,dx + Q\,dy$이고, 셋째 꼴도 같은 (1)로 $(\tfrac{1}{2}, \tfrac{1}{2})$의 것이 된다.
:::

:::exercise[세 꼭짓점으로 정한 삼각형의 넓이]
$p = (-1, 2)$, $q = (2, -1)$, $r = (4, 3)$이라 하자.

1. 꼭짓점이 $p$, $q$, $r$인 삼각형 $S$의 넓이를 꼭짓점의 좌표로 구하라.
2. $S$를 세로 단순 영역으로 나타내는 자료 $(p_1, r_1, T, f, g)$를 꺾은선으로 둘러싸인 넓이의 (4)의 (iii)대로 구하고, 그 자료로 넓이를 다시 구해 맞춰 보라.
:::

:::solution
**1.** [[area-between-polygonal-graphs|꺾은선으로 둘러싸인 넓이]]의 (4)의 (i)에 의해
$$
\begin{aligned}
D &= (q_1 - p_1)(r_2 - p_2) \\
&\quad - (r_1 - p_1)(q_2 - p_2) \\
&= 3 \cdot 1 - 5 \cdot (-3) = 18
\end{aligned}
$$
이고, (4)의 (iv)에 의해 $\operatorname{vol}(S) = \tfrac{1}{2}\lvert D \rvert = 9$이다.

**2.** $p_1 = -1 \le q_1 = 2 \le r_1 = 4$이고 $p_1 < r_1$이므로 (4)의 (iii)을 쓸 수 있다. $[-1, 4]$ 위에서
$$
h(x) = 2 + \frac{x + 1}{5} = \frac{x + 11}{5}
$$
이고 $h(q_1) = \tfrac{13}{5}$이므로 $\delta = -1 - \tfrac{13}{5} = -\tfrac{18}{5} < 0$이다. 따라서 $g = h$, $f = h + \delta w$이고, $p_1 < q_1 < r_1$이므로 $T = \{-1, 2, 4\}$이다. $w$의 식을 넣으면 $f(x)$는 $-1 \le x \le 2$에서 아래 첫째 식, $2 \le x \le 4$에서 둘째 식이다.
$$
\begin{aligned}
&\frac{x + 11}{5} - \frac{18}{5} \cdot \frac{x + 1}{3} = 1 - x, \\
&\frac{x + 11}{5} - \frac{18}{5} \cdot \frac{4 - x}{2} = 2x - 5
\end{aligned}
$$
이다. (4)의 (iii)이 말하는 대로 $\delta(r_1 - p_1) = -18 = -D$이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)와 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{vol}(S)
&= \int_{-1}^{2} \Bigl(\frac{x + 11}{5} - 1 + x\Bigr)\,dx \\
&\quad + \int_{2}^{4} \Bigl(\frac{x + 11}{5} - 2x \\
&\qquad\qquad + 5\Bigr)\,dx \\
&= \frac{27}{5} + \frac{18}{5} = 9
\end{aligned}
$$
이고, 1의 값과 같다. 첫째 적분의 피적분함수는 $\tfrac{6}{5}(x + 1)$, 둘째는 $\tfrac{9}{5}(4 - x)$이다.
:::

:::exercise[직사각형 틀 위의 다항식 벡터장]
$G(x, y) = (-y^3, x^3)$으로 정한 $G : \mathbb{R}^2 \to \mathbb{R}^2$와
$$
\begin{aligned}
E &= \{(x, y) : -3 \le x \le 3, \\
&\qquad\quad -2 \le y \le 2\}, \\
E' &= \{(x, y) : -1 \le x \le 1, \\
&\qquad\quad -1 \le y \le 1\}
\end{aligned}
$$
을 생각한다. 둘레 꺾은선 $\Pi_B$와 직사각형 틀은 [[rectangular-frame|직사각형 틀]]의 것이다.

1. $a < b$, $c < d$이고 $B = \{(x, y) : a \le x \le b,\ c \le y \le d\}$이면
   $$
   \begin{aligned}
   \int_{\Pi_B} G &= (b - a)(d^3 - c^3) \\
   &\quad + (d - c)(b^3 - a^3)
   \end{aligned}
   $$
   임을 보이고, $\int_{\Pi_E} G$와 $\int_{\Pi_{E'}} G$를 구하라.
2. $E$와 $E'$이 정하는 직사각형 틀의 네 조각 $K_1, \dots, K_4$에서 $\int_{K_i} (\partial_1 G_2 - \partial_2 G_1)$을 각각 구해, 직사각형 틀의 (4)와 맞춰 보라.
:::

:::solution
**1.** $\Pi_B$는 네 선분 곡선 $\sigma_{(a,c),(b,c)}$, $\sigma_{(b,c),(b,d)}$, $\sigma_{(b,d),(a,d)}$, $\sigma_{(a,d),(a,c)}$의 곡선열이다([[rectangular-frame|직사각형 틀]]). [[vector-field-and-line-integral|벡터장의 선적분]]의 (2)에 의해, 예를 들어 아래 변에서
$$
\begin{aligned}
\int_{\sigma_{(a,c),(b,c)}} G &= \int_0^1 (-c^3)(b - a)\,dt \\
&= -(b - a)c^3
\end{aligned}
$$
이다. 같은 식으로 오른쪽 변은 $(d - c)b^3$, 위 변은 $(-d^3)(a - b) = (b - a)d^3$, 왼쪽 변은 $a^3(c - d) = -(d - c)a^3$이다. [[properties-of-line-integrals|선적분의 성질]]의 (4)로 더하면 주어진 식이다. 따라서
$$
\begin{aligned}
\int_{\Pi_E} G &= 6 \cdot 16 + 4 \cdot 54 = 312, \\
\int_{\Pi_{E'}} G &= 2 \cdot 2 + 2 \cdot 2 = 8
\end{aligned}
$$
이다.

**2.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 $\partial_1 G_2 - \partial_2 G_1 = 3x^2 + 3y^2$이고, [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $G$는 연속미분가능하다. 직사각형 틀의 정의에서 $a = -3$, $a' = -1$, $b' = 1$, $b = 3$, $c = -2$, $c' = -1$, $d' = 1$, $d = 2$이므로
$$
\begin{aligned}
K_1 &= \{(x, y) : -3 \le x \le -1, \\
&\qquad\quad -2 \le y \le 2\}, \\
K_2 &= \{(x, y) : 1 \le x \le 3, \\
&\qquad\quad -2 \le y \le 2\}, \\
K_3 &= \{(x, y) : -1 \le x \le 1, \\
&\qquad\quad -2 \le y \le -1\}, \\
K_4 &= \{(x, y) : -1 \le x \le 1, \\
&\qquad\quad 1 \le y \le 2\}
\end{aligned}
$$
이다. 1의 $B$ 꼴의 집합은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)에 의해 세로 단순 영역이고, (3)의 (i)로 반복 적분하면
$$
\begin{aligned}
&\int_B (3x^2 + 3y^2) \\
&\quad = (b^3 - a^3)(d - c) \\
&\qquad + (b - a)(d^3 - c^3)
\end{aligned}
$$
이다. $s_i = \int_{K_i} (3x^2 + 3y^2)$로 쓰고 이것을 네 조각에 넣으면
$$
\begin{gathered}
s_1 = 26 \cdot 4 + 2 \cdot 16 = 136, \\
s_2 = 136, \\
s_3 = 2 \cdot 1 + 2 \cdot 7 = 16, \\
s_4 = 16
\end{gathered}
$$
이고 합은 $304$이다. 1에 의해 $\int_{\Pi_E} G - \int_{\Pi_{E'}} G = 312 - 8 = 304$이므로, 직사각형 틀의 (4)의 등식과 맞는다. 이 경우 $G$는 $\mathbb{R}^2$ 전체에서 연속미분가능하므로, 1의 식이 $\int_B (3x^2 + 3y^2)$와 같다는 것은 [[green-theorem|그린 정리]]의 (3)과 세로 단순 영역과 가로 단순 영역의 (8)로도 알 수 있다.
:::

:::exercise[회오리 벡터장에 기울기를 더한 벡터장]
[[vortex-vector-field|회오리 벡터장]] $F$와 원점을 뺀 평면 $U_0$에 대하여, $(x, y) \in U_0$에서
$$
G(x, y) = F(x, y) + (3x^2y^2,\ 2x^3y)
$$
로 정한 $G : U_0 \to \mathbb{R}^2$를 생각한다. 둘레 꺾은선 $\Pi_R$는 [[rectangular-frame|직사각형 틀]]의 것이고, $\kappa$는 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 것이다.

1. $G$가 $U_0$ 위의 연속미분가능한 벡터장이고 회전이 없음을 보여라.
2. $a < b$, $c < d$이고 $R = \{(x, y) : a \le x \le b,\ c \le y \le d\}$라 하자. $(0, 0) \notin R$이면 $\int_{\Pi_R} G = 0$이고, $a < 0 < b$이고 $c < 0 < d$이면 $\int_{\Pi_R} G = 4\kappa$임을 보여라.
3. $G$에는 $U_0$에서 퍼텐셜이 있는가?
:::

:::solution
$H(x, y) = (3x^2y^2, 2x^3y)$로 정한 $H : \mathbb{R}^2 \to \mathbb{R}^2$와 $h(x, y) = x^3y^2$으로 정한 $h : \mathbb{R}^2 \to \mathbb{R}$를 쓴다.

**1.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 $\partial_1 h = 3x^2y^2 = H_1$, $\partial_2 h = 2x^3y = H_2$이고, $H$의 네 편도함수 $6xy^2$, $6x^2y$, $6x^2y$, $2x^3$은 다항식이라 연속이다. [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $H$는 $\mathbb{R}^2$ 위의 연속미분가능한 벡터장이고, $\partial_2 H_1 = 6x^2y = \partial_1 H_2$이므로 (2)의 (iii)에 의해 회전이 없다. (4)의 (i)에 의해 $H|_{U_0}$도 회전이 없는 연속미분가능한 벡터장이다. [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 (1)에 의해 $F$는 $U_0$ 위의 연속미분가능한 벡터장이고 회전이 없다. $G = F + H|_{U_0}$이므로 회전이 없는 벡터장의 (6)에 의해 $G$는 회전이 없는 벡터장이다. 성분마다 연속미분가능한 함수의 합이므로 (1)에 의해 $G$는 연속미분가능하다.

**2.** [[vortex-field-around-rectangles|직사각형을 도는 회오리 벡터장]]의 (1), (2)에 의해, 두 경우 모두 $\Pi_R$는 $U_0$ 안의 곡선열이다. $h$는 $H$의 퍼텐셜이므로([[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)), $\Pi_R$가 $(a, c)$에서 $(a, c)$로 가는 닫힌 곡선열이라는 것([[rectangular-frame|직사각형 틀]])과 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (4)에 의해 $\int_{\Pi_R} H = 0$이다. [[properties-of-line-integrals|선적분의 성질]]의 (1)과 (2)의 (iii)에 의해
$$
\int_{\Pi_R} G = \int_{\Pi_R} F + \int_{\Pi_R} H = \int_{\Pi_R} F
$$
이다. 직사각형을 도는 회오리 벡터장의 (1)에 의해 $(0, 0) \notin R$이면 이 값은 $0$이고, (2)에 의해 $a < 0 < b$, $c < 0 < d$이면 $4\kappa$이다.

**3.** 없다. $-1 \le x \le 1$이고 $-1 \le y \le 1$인 $(x, y)$ 전체의 집합을 $R$로 두면 2에 의해 $\Pi_R$는 $U_0$ 안의 닫힌 곡선열이고 $\int_{\Pi_R} G = 4\kappa$이며, 직사각형을 도는 회오리 벡터장의 (2)에 의해 이 값은 $4$ 이상이라 $0$이 아니다. 선적분의 기본정리의 (6)의 (ii)에 의해 $G$에는 $U_0$에서 퍼텐셜이 없다. 1에 의해 $G$는 회전이 없으므로, $G$는 회전이 없지만 $U_0$에서 퍼텐셜이 없는 벡터장이다.
:::

:::exercise[겹치는 두 삼각형과 넓이 공식]
$K_1$을 꼭짓점이 $(0, 0)$, $(2, 0)$, $(0, 2)$인 삼각형, $K_2$를 꼭짓점이 $(0, 0)$, $(2, 0)$, $(2, 2)$인 삼각형이라 하자. $K_1$은 자료 $(0, 2, \{0, 2\}, 0, 2 - x)$의, $K_2$는 자료 $(0, 2, \{0, 2\}, 0, x)$의 세로 단순 영역이고, 그 경계 곡선열을 $\Gamma_1$, $\Gamma_2$라 하자. 여기서 $0$은 값이 $0$인 상수함수, $2 - x$와 $x$는 그 식으로 정한 함수이다.

1. $\tfrac{1}{2}\sum_{i=1}^{2} \int_{\Gamma_i} -y\,dx + x\,dy$를 구하라.
2. $K = K_1 \cup K_2$의 넓이를 구하라.
3. 1의 값과 2의 값이 다른 까닭을 선적분으로 구하는 넓이의 가정으로 설명하라.
:::

:::solution
**1.** [[area-as-line-integral|선적분으로 구하는 넓이]]의 (3)에 의해 $\tfrac{1}{2}\int_{\Gamma_i} -y\,dx + x\,dy = \operatorname{vol}(K_i)$이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해 $\operatorname{vol}(K_1) = \int_0^2 (2 - x)\,dx = 2$, $\operatorname{vol}(K_2) = \int_0^2 x\,dx = 2$이므로 구하는 값은 $4$이다.

**2.** $0 \le x \le 2$이면 $(x, y) \in K$인 것은 $0 \le y \le 2 - x$이거나 $0 \le y \le x$일 때, 곧 $0 \le y \le u(x)$일 때이다. 여기서 $u(x)$는 $2 - x$와 $x$ 가운데 작지 않은 쪽이므로, $0 \le x \le 1$이면 $u(x) = 2 - x$, $1 \le x \le 2$이면 $u(x) = x$이다. $u$는 분할 $\{0, 1, 2\}$에 대해 조각마다 연속미분가능하고 $0 \le u$이므로, $K$는 자료 $(0, 2, \{0, 1, 2\}, 0, u)$의 세로 단순 영역이다. 같은 (2)와 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &= \int_0^1 (2 - x)\,dx + \int_1^2 x\,dx \\
&= \frac{3}{2} + \frac{3}{2} = 3
\end{aligned}
$$
이다.

**3.** 선적분으로 구하는 넓이의 (2)는 $K_1 \cap K_2$가 부피가 $0$인 집합이라는 가정 아래에서 $\operatorname{vol}(K_1 \cup K_2)$가 $\tfrac{1}{2}\sum_i \int_{\Gamma_i} -y\,dx + x\,dy$와 같다는 것을 준다. 만일 $K_1 \cap K_2$가 부피가 $0$이라면 이 값은 1에 의해 $4$이어야 하지만 2에 의해 $3$이므로, $K_1 \cap K_2$는 부피가 $0$인 집합이 아니다. 실제로 $K_1 \cap K_2$는 꼭짓점이 $(0, 0)$, $(2, 0)$, $(1, 1)$인 삼각형이고, 1의 합은 이 겹친 부분을 두 번 센다. 겹치지 않게 하려면 $K$를 2의 자료 하나로 다루면 되고, 그때 $\tfrac{1}{2}\int_\Gamma -y\,dx + x\,dy = 3$이다.
:::
