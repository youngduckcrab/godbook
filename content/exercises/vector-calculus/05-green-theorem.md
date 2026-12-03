---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, Example 7.2.7, trench_real_analysis.tex:33716-33765"
    note: "문제 '꺾이는 점이 있는 마름모'에서 $|x|$가 든 그래프를 $x = 0$에서 나누어 조각마다 적분하는 것은, 출처 Example 7.2.7($0 \\le y \\le 1 + |x|$인 영역을 $x \\le 0$과 $x \\ge 0$의 두 조각으로 나누어 $x + y$를 적분한다)과 같은 방법이다. 출처는 영역 위의 이중적분만 계산하고, 이 문제는 경계 곡선열을 따른 선적분과 맞춰 본다."
added: 2026-12-03
---

:::exercise[두 그래프가 양 끝에서 만나는 영역 위의 $xy\,dx$]
$f, g : [0, 1] \to \mathbb{R}$를 $f(x) = x^3$, $g(x) = 2x - x^2$으로 정하고, $P(x, y) = xy$로 정한 $P : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $(0, 1, \{0, 1\}, f, g)$가 세로 단순 영역의 자료임을 보이고, 그 경계 곡선열 $\Gamma$의 네 곡선 가운데 상수 곡선인 것을 찾아라.
2. $\int_\Gamma P\,dx$를 경계 곡선열 위의 적분 공식으로 구하라.
3. 그 영역을 $K$라 할 때 $-\int_K \partial_2 P$를 반복 적분으로 구해 2의 값과 맞춰 보라.
:::

:::solution
**1.** $f$, $g$는 다항함수라 $[0, 1]$에서 연속미분가능하므로([[continuously-differentiable|연속미분가능한 함수]]의 (3)) [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (1)의 (iii)에 의해 분할 $\{0, 1\}$에 대해 조각마다 연속미분가능하다. $0 \le x \le 1$이면
$$
g(x) - f(x) = x(1 - x)(2 + x) \ge 0
$$
이므로 $f \le g$이다. 따라서 $(0, 1, \{0, 1\}, f, g)$는 세로 단순 영역의 자료이다. $f(0) = g(0) = 0$, $f(1) = g(1) = 1$이므로 세로 변 $\lambda_0 = \sigma_{(0,0),(0,0)}$과 $\lambda_1 = \sigma_{(1,1),(1,1)}$은 상수 곡선이고, $\lambda_0^-$도 상수 곡선이다. 아래 그래프 곡선 $\beta_1$과 위 그래프 곡선을 뒤집은 $\theta_1^-$은 상수 곡선이 아니다. 따라서 상수 곡선인 것은 $\lambda_1$과 $\lambda_0^-$이다.

**2.** $P$는 $\mathbb{R}^2$ 위의 연속함수이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)). 세로 단순 영역과 가로 단순 영역의 (5)의 (i)에 의해
$$
\begin{aligned}
\int_\Gamma P\,dx
&= \int_0^1 x f(x)\,dx \\
&\quad - \int_0^1 x g(x)\,dx \\
&= \int_0^1 x^4\,dx \\
&\quad - \int_0^1 (2x^2 - x^3)\,dx \\
&= \frac{1}{5} - \Bigl(\frac{2}{3} - \frac{1}{4}\Bigr) = -\frac{13}{60}
\end{aligned}
$$
이다. 적분은 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)으로 계산했다.

**3.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (ii)에 의해 $\partial_2 P(x, y) = x$이다. 이 함수는 연속이므로 세로 단순 영역과 가로 단순 영역의 (3)의 (i)에 의해, $f(x) < g(x)$인 $x$에서 $\int_{f(x)}^{g(x)} x\,dy = x(g(x) - f(x))$이고 $f(x) = g(x)$인 $x$에서도 $x(g(x) - f(x)) = 0$이므로
$$
\begin{aligned}
\int_K \partial_2 P &= \int_0^1 x\bigl(g(x) - f(x)\bigr)\,dx \\
&= \frac{5}{12} - \frac{1}{5} = \frac{13}{60}
\end{aligned}
$$
이다. 따라서 $-\int_K \partial_2 P = -\tfrac{13}{60} = \int_\Gamma P\,dx$이고, 이것은 [[green-identity-by-iterated-integration|반복 적분으로 보이는 그린 정리의 한 성분]]의 (1)이 말하는 등식이다.
:::

:::exercise[가로 단순 영역 위의 $y^2\,dx$]
$f, g : [0, 2] \to \mathbb{R}$를 $f(y) = y^2 - 2y$, $g(y) = 2 - y$로 정하고, $P(x, y) = y^2$으로 정한 $P : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $(0, 2, \{0, 2\}, f, g)$가 가로 단순 영역의 자료임을 보이고, 그 영역 $K$의 넓이를 구하라.
2. 그 경계 곡선열 $\Gamma$를 따른 $\int_\Gamma P\,dx$를 경계 곡선열 위의 적분 공식으로 구하라.
3. $-\int_K \partial_2 P$를 반복 적분으로 구해 2의 값과 맞춰 보라.
:::

:::solution
**1.** 1번 문제와 같이 $f$, $g$는 분할 $\{0, 2\}$에 대해 조각마다 연속미분가능하고, $0 \le y \le 2$이면
$$
g(y) - f(y) = (2 - y)(1 + y) \ge 0
$$
이다. 따라서 $(0, 2, \{0, 2\}, f, g)$는 가로 단순 영역의 자료이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &= \int_0^2 (2 + y - y^2)\,dy \\
&= 4 + 2 - \frac{8}{3} = \frac{10}{3}
\end{aligned}
$$
이다.

**2.** 세로 단순 영역과 가로 단순 영역의 (6)의 (iii)을 쓴다. $f'(y) = 2y - 2$, $g'(y) = -1$이다. 아래 변 $\mu_0$은 $(f(0), 0) = (0, 0)$에서 $(g(0), 0) = (2, 0)$으로 가고, (6)의 (ii)에 의해
$$
\int_{\mu_0} P\,dx = \int_0^1 0^2 \cdot 2\,ds = 0
$$
이다. $f(2) = g(2) = 0$이므로 (6)의 (ii)의 피적분함수에 $g(2) - f(2) = 0$이 곱해져 $\int_{\mu_2} P\,dx = 0$이다. 따라서
$$
\begin{aligned}
\int_\Gamma P\,dx
&= \int_0^2 y^2 \cdot (-1)\,dy \\
&\quad - \int_0^2 y^2 (2y - 2)\,dy \\
&= -\frac{8}{3} - \Bigl(8 - \frac{16}{3}\Bigr) = -\frac{16}{3}
\end{aligned}
$$
이다.

**3.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (ii)에 의해 $\partial_2 P(x, y) = 2y$이다. 세로 단순 영역과 가로 단순 영역의 (3)의 (ii)에 의해, $f(y) < g(y)$인 $y$에서 $\int_{f(y)}^{g(y)} 2y\,dx = 2y(g(y) - f(y))$이고 $y = 2$에서도 이 식은 $0$이므로
$$
\begin{aligned}
\int_K \partial_2 P &= \int_0^2 2y(2 + y - y^2)\,dy \\
&= 2\Bigl(4 + \frac{8}{3} - 4\Bigr) = \frac{16}{3}
\end{aligned}
$$
이다. 따라서 $-\int_K \partial_2 P = \int_\Gamma P\,dx$이고, 이것은 [[green-identity-by-differentiation-under-the-integral|적분 기호 아래의 미분으로 보이는 그린 정리의 한 성분]]의 (2)가 말하는 등식이다.
:::

:::exercise[영역 위의 $x$와 $y$의 적분을 경계로]
아래에서 $\int_\Gamma \tfrac{1}{2}x^2\,dy$, $\int_\Gamma xy\,dx$, $\int_\Gamma \tfrac{1}{2}y^2\,dx$, $\int_\Gamma xy\,dy$는 각각 $Q(x, y) = \tfrac{1}{2}x^2$, $P(x, y) = xy$, $P(x, y) = \tfrac{1}{2}y^2$, $Q(x, y) = xy$로 정한 함수 $\mathbb{R}^2 \to \mathbb{R}$의 $\int_\Gamma Q\,dy$ 또는 $\int_\Gamma P\,dx$이다.

1. $K$가 세로 단순 영역이거나 가로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이면
   $$
   \begin{aligned}
   \int_K x &= \int_\Gamma \tfrac{1}{2}x^2\,dy = -\int_\Gamma xy\,dx, \\
   \int_K y &= -\int_\Gamma \tfrac{1}{2}y^2\,dx = \int_\Gamma xy\,dy
   \end{aligned}
   $$
   임을 보여라. 여기서 $\int_K x$는 $(x, y)$에서의 값이 $x$인 함수의 $K$ 위의 적분이고, $\int_K y$도 같다.
2. 1번 문제의 영역과 경계 곡선열에서 $\int_\Gamma xy\,dy$를 경계 곡선열 위의 적분 공식으로 구하고, $\int_K y$를 반복 적분으로 구해 맞춰 보라.
:::

:::solution
**1.** 네 함수와 그 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 다음과 같다.

- $Q(x, y) = \tfrac{1}{2}x^2$: $\partial_1 Q = x$.
- $P(x, y) = xy$: $\partial_2 P = x$.
- $P(x, y) = \tfrac{1}{2}y^2$: $\partial_2 P = y$.
- $Q(x, y) = xy$: $\partial_1 Q = y$.

네 함수의 두 편도함수는 모두 다항식이라 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)), [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)의 (다)에서 (나)로 가는 방향에 의해 네 함수는 $\mathbb{R}^2$에서 연속미분가능하다. $K \subseteq \mathbb{R}^2$이므로 $U = \mathbb{R}^2$으로 두고 [[green-theorem|그린 정리]]의 (1)을 쓰면
$$
\begin{aligned}
\int_\Gamma \tfrac{1}{2}x^2\,dy &= \int_K x, \\
\int_\Gamma xy\,dx &= -\int_K x, \\
\int_\Gamma \tfrac{1}{2}y^2\,dx &= -\int_K y, \\
\int_\Gamma xy\,dy &= \int_K y
\end{aligned}
$$
이다. 이것을 정리하면 주어진 등식이다.

**2.** 1번 문제의 자료 $(0, 1, \{0, 1\}, f, g)$에서 $f(x) = x^3$, $g(x) = 2x - x^2$이고 두 세로 변 $\lambda_0$, $\lambda_1$은 상수 곡선이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (5)의 (ii)에서 피적분함수에 $g(x) - f(x) = 0$이 곱해지므로 $\int_{\lambda_0} Q\,dy = \int_{\lambda_1} Q\,dy = 0$이다. $f'(x) = 3x^2$, $g'(x) = 2 - 2x$이므로 (5)의 (iii)에 의해
$$
\begin{aligned}
\int_\Gamma xy\,dy
&= \int_0^1 x \cdot x^3 \cdot 3x^2\,dx \\
&\quad - \int_0^1 x(2x - x^2) \\
&\qquad\qquad \cdot (2 - 2x)\,dx \\
&= \frac{3}{7} - \int_0^1 (4x^2 - 6x^3 \\
&\qquad\qquad + 2x^4)\,dx \\
&= \frac{3}{7} - \frac{7}{30} = \frac{41}{210}
\end{aligned}
$$
이다. 한편 (3)의 (i)에 의해
$$
\begin{aligned}
\int_K y &= \int_0^1 \frac{1}{2}\bigl(g(x)^2 - f(x)^2\bigr)\,dx \\
&= \frac{1}{2}\Bigl(\frac{4}{3} - 1 + \frac{1}{5} - \frac{1}{7}\Bigr) = \frac{41}{210}
\end{aligned}
$$
이다. 여기서 $f(x) < g(x)$인 $x$에서 $\int_{f(x)}^{g(x)} y\,dy = \tfrac{1}{2}(g(x)^2 - f(x)^2)$이고, $f(x) = g(x)$인 $x$($x = 0, 1$)에서도 이 식은 $0$이다. 두 값이 같으므로 1의 마지막 등식과 맞는다.
:::

:::exercise[두 포물선 사이의 렌즈에서 그린 정리로]
$f, g : [-1, 1] \to \mathbb{R}$를 $f(x) = x^2 - 1$, $g(x) = 1 - x^2$으로 정하고, $(-1, 1, \{-1, 1\}, f, g)$의 세로 단순 영역을 $K$, 경계 곡선열을 $\Gamma$라 하자. $P(x, y) = x - y^3$, $Q(x, y) = x^3 + y$로 정한 $P, Q : \mathbb{R}^2 \to \mathbb{R}$에 대하여

1. 그린 정리로 $\int_\Gamma P\,dx + Q\,dy$를 구하라.
2. $\int_\Gamma P\,dx$와 $\int_\Gamma Q\,dy$를 경계 곡선열 위의 적분 공식으로 따로 구해 1의 값과 맞춰 보라.
:::

:::solution
**1.** 1번 문제와 같이 $(-1, 1, \{-1, 1\}, f, g)$는 세로 단순 영역의 자료이다. $g(x) - f(x) = 2(1 - x^2) \ge 0$이기 때문이다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해
$$
\begin{gathered}
\partial_1 P = 1, \quad \partial_2 P = -3y^2, \\
\partial_1 Q = 3x^2, \quad \partial_2 Q = 1
\end{gathered}
$$
이고, 3번 문제의 1과 같이 $P$, $Q$는 $\mathbb{R}^2$에서 연속미분가능하다. [[green-theorem|그린 정리]]의 (1)에 의해
$$
\int_\Gamma P\,dx + Q\,dy = \int_K (3x^2 + 3y^2)
$$
이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (3)의 (i)로 반복 적분하면, $-1 < x < 1$에서
$$
\begin{aligned}
&\int_{f(x)}^{g(x)} (3x^2 + 3y^2)\,dy \\
&\quad = 3x^2\bigl(g(x) - f(x)\bigr) \\
&\qquad + g(x)^3 - f(x)^3 \\
&\quad = 6x^2(1 - x^2) + 2(1 - x^2)^3
\end{aligned}
$$
이고 $x = \pm 1$에서도 이 식은 $0$이다. 따라서
$$
\begin{aligned}
&\int_K (3x^2 + 3y^2) \\
&\quad = \int_{-1}^{1} (6x^2 - 6x^4)\,dx \\
&\qquad + 2\int_{-1}^{1} (1 - x^2)^3\,dx \\
&\quad = \frac{8}{5} + 2 \cdot \frac{32}{35} = \frac{24}{7}
\end{aligned}
$$
이다. 둘째 적분은 $(1 - x^2)^3 = 1 - 3x^2 + 3x^4 - x^6$을 항마다 적분해 $2 - 2 + \tfrac{6}{5} - \tfrac{2}{7} = \tfrac{32}{35}$로 얻었다.

**2.** 세로 단순 영역과 가로 단순 영역의 (5)의 (i)에 의해
$$
\begin{aligned}
\int_\Gamma P\,dx
&= \int_{-1}^{1} \bigl(x - f(x)^3\bigr)\,dx \\
&\quad - \int_{-1}^{1} \bigl(x - g(x)^3\bigr)\,dx \\
&= \int_{-1}^{1} 2(1 - x^2)^3\,dx = \frac{64}{35}
\end{aligned}
$$
이다. $f(\pm 1) = g(\pm 1) = 0$이므로 두 세로 변은 상수 곡선이고, (5)의 (ii)에서 피적분함수에 $0$이 곱해져 그 위의 $Q\,dy$의 적분은 $0$이다. $f'(x) = 2x$, $g'(x) = -2x$이므로 (5)의 (iii)에 의해
$$
\begin{aligned}
\int_\Gamma Q\,dy
&= \int_{-1}^{1} (x^3 + x^2 - 1) \cdot 2x\,dx \\
&\quad - \int_{-1}^{1} (x^3 + 1 - x^2) \\
&\qquad\qquad \cdot (-2x)\,dx \\
&= \int_{-1}^{1} 4x^4\,dx = \frac{8}{5}
\end{aligned}
$$
이다. 둘을 더하면 $\tfrac{64}{35} + \tfrac{8}{5} = \tfrac{24}{7}$이어서 1의 값과 같다. 두 값은 각각 $\int_K 3y^2$와 $\int_K 3x^2$이다.
:::

:::exercise[꺾이는 점이 있는 마름모]
$-1 \le x \le 1$이고 $|x| - 1 \le y \le 1 - |x|$인 $(x, y)$ 전체의 집합을 $K$라 하고, $P(x, y) = -x^2 y$, $Q(x, y) = xy^2$으로 정한 $P, Q : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $f(x) = |x| - 1$, $g(x) = 1 - |x|$와 분할 $T = \{-1, 0, 1\}$로 $(-1, 1, T, f, g)$가 세로 단순 영역의 자료이고 그 영역이 $K$임을 보여라.
2. 그 경계 곡선열 $\Gamma$를 따른 $\int_\Gamma P\,dx + Q\,dy$를 그린 정리로 구하라.
3. $\int_\Gamma Q\,dy$를 경계 곡선열 위의 적분 공식으로 직접 구해, $\int_K \partial_1 Q$와 같음을 확인하라.
:::

:::solution
**1.** $[-1, 0]$에서 $f(x) = -x - 1$, $g(x) = x + 1$이고 $[0, 1]$에서 $f(x) = x - 1$, $g(x) = 1 - x$이다. 제한한 함수는 모두 일차 다항함수라 연속미분가능하므로 $f$, $g$는 $T$에 대해 조각마다 연속미분가능하다. $g(x) - f(x) = 2(1 - |x|) \ge 0$이므로 $f \le g$이다. 따라서 $(-1, 1, T, f, g)$는 세로 단순 영역의 자료이고, 그 영역은 정의에 의해 $K$이다.

**2.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 $\partial_2 P = -x^2$, $\partial_1 Q = y^2$이고, 3번 문제의 1과 같이 $P$, $Q$는 연속미분가능하다. [[green-theorem|그린 정리]]의 (1)에 의해 $\int_\Gamma P\,dx + Q\,dy = \int_K (x^2 + y^2)$이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (3)의 (i)로 반복 적분하면, $f(x) < g(x)$인 $x$에서
$$
\begin{aligned}
\int_{f(x)}^{g(x)} (x^2 + y^2)\,dy
&= 2x^2(1 - |x|) \\
&\quad + \tfrac{2}{3}(1 - |x|)^3
\end{aligned}
$$
이고 $x = \pm 1$에서도 이 식은 $0$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)로 $[-1, 0]$과 $[0, 1]$에서 따로 적분하면 두 조각의 값이 같아서
$$
\begin{aligned}
\int_K (x^2 + y^2)
&= 2\int_0^1 \bigl(2x^2 - 2x^3 \\
&\qquad + \tfrac{2}{3}(1 - x)^3\bigr)\,dx \\
&= 2\Bigl(\frac{1}{6} + \frac{1}{6}\Bigr) = \frac{2}{3}
\end{aligned}
$$
이다. 여기서 $\int_0^1 (1 - x)^3\,dx = \tfrac{1}{4}$은 $(1 - x)^3$을 전개해 항마다 적분해 얻었다. 따라서 $\int_\Gamma P\,dx + Q\,dy = \tfrac{2}{3}$이다.

**3.** $f(\pm 1) = g(\pm 1) = 0$이므로 두 세로 변은 상수 곡선이고 그 위의 $Q\,dy$의 적분은 $0$이다(세로 단순 영역과 가로 단순 영역의 (5)의 (ii)). $g = -f$이므로 $Q(x, g(x)) = x g(x)^2 = x f(x)^2 = Q(x, f(x))$이고, 두 조각에서 $g_i' = -f_i'$이다. (5)의 (iii)에 의해
$$
\int_\Gamma Q\,dy = 2\sum_{i=1}^{2} \int_{a_{i-1}}^{a_i} x f(x)^2 f_i'(x)\,dx
$$
이다. 둘째 조각에서 $f_2'(x) = 1$이므로
$$
2\int_0^1 x(x - 1)^2\,dx = 2 \cdot \frac{1}{12} = \frac{1}{6}
$$
이다. 첫째 조각에서 $f_1'(x) = -1$이고 $x(x + 1)^2 = x^3 + 2x^2 + x$이므로
$$
\begin{aligned}
&2\int_{-1}^{0} x(x + 1)^2 \cdot (-1)\,dx \\
&\quad = -2\Bigl(0 - \Bigl(\frac{1}{4} - \frac{2}{3} + \frac{1}{2}\Bigr)\Bigr) \\
&\quad = -2 \cdot \Bigl(-\frac{1}{12}\Bigr) = \frac{1}{6}
\end{aligned}
$$
이다. 따라서 $\int_\Gamma Q\,dy = \tfrac{1}{3}$이다. 한편 2의 계산에서 $\int_K \partial_1 Q = \int_K y^2$은 $\tfrac{2}{3}(1 - |x|)^3$의 적분, 곧 $2 \cdot \tfrac{2}{3} \cdot \tfrac{1}{4} = \tfrac{1}{3}$이므로 두 값은 같다. 이것은 [[green-identity-by-differentiation-under-the-integral|적분 기호 아래의 미분으로 보이는 그린 정리의 한 성분]]의 (1)이 말하는 등식이다.
:::

:::exercise[$f \le g$를 빼고 만든 곡선열]
$f, g : [0, 1] \to \mathbb{R}$를 $f(x) = x$, $g(x) = 0$으로 정하자. $f \le g$가 아니므로 $(0, 1, \{0, 1\}, f, g)$는 세로 단순 영역의 자료가 아니다. 그래도 경계 곡선열의 정의와 같은 식으로, $f$의 그래프 곡선 $\beta$, $g$의 그래프 곡선 $\theta$와 $\lambda_x = \sigma_{(x, f(x)),\,(x, g(x))}$로
$$
\Gamma = (\beta,\ \lambda_1,\ \theta^-,\ \lambda_0^-)
$$
를 만들고, 같은 식으로 $0 \le x \le 1$이고 $f(x) \le y \le g(x)$인 $(x, y)$ 전체의 집합 $K$를 만든다. $Q(x, y) = x$, $P = 0$으로 정한 $P, Q : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $\Gamma$가 $(0, 0)$에서 $(0, 0)$으로 가는 닫힌 곡선열이고 $K = \{(0, 0)\}$임을 보여라.
2. $\int_\Gamma P\,dx + Q\,dy$와 $\int_K (\partial_1 Q - \partial_2 P)$를 구해, 그린 정리의 등식이 성립하지 않음을 보여라. 그린 정리의 가정 가운데 무엇이 깨졌는가?
:::

:::solution
**1.** $\beta$는 $(0, 0)$에서 $(1, 1)$로, $\lambda_1 = \sigma_{(1,1),(1,0)}$은 $(1, 1)$에서 $(1, 0)$으로, $\theta^-$는 $(1, 0)$에서 $(0, 0)$으로 간다([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 뒤집은 곡선). $\lambda_0 = \sigma_{(0,0),(0,0)}$이므로 $\lambda_0^-$은 $(0, 0)$에 머무는 상수 곡선이다. 앞 곡선의 끝점이 다음 곡선의 시작점이므로 $\Gamma$는 [[chain-of-curves|곡선열]]이고, 시작점과 끝점이 모두 $(0, 0)$이라 닫힌 곡선열이다. $(x, y) \in K$이면 $x \le y \le 0$이고 $0 \le x$이므로 $x = 0$, $y = 0$이다. 거꾸로 $(0, 0)$은 $0 \le 0 \le 0$을 만족하므로 $K = \{(0, 0)\}$이다.

**2.** [[vector-field-and-line-integral|벡터장의 선적분]]의 (4)의 (i)에 의해 $\int_\beta Q\,dy = \int_0^1 x \cdot 1\,dx = \tfrac{1}{2}$이다. (2)에 의해
$$
\int_{\lambda_1} Q\,dy = \int_0^1 1 \cdot (-1)\,dt = -1
$$
이다. $\theta^-$의 둘째 성분은 값이 $0$인 상수함수이므로 (3)의 (ii)와 [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\theta^-} Q\,dy = 0$이고, $\lambda_0^-$은 상수 곡선이므로 선적분의 성질의 (6)에 의해 그 위의 적분은 $0$이다. $P = 0$이므로 선적분의 성질의 (4)의 (ii)를 차례로 써서
$$
\begin{aligned}
\int_\Gamma P\,dx + Q\,dy &= \frac{1}{2} - 1 + 0 + 0 \\
&= -\frac{1}{2}
\end{aligned}
$$
이다. 한편 $\partial_1 Q - \partial_2 P$는 값이 $1$인 상수함수이고, $K$는 점 하나라 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iii)에 의해 부피가 $0$이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (3)에 의해 $\int_K (\partial_1 Q - \partial_2 P) = 0$이다. $-\tfrac{1}{2} \ne 0$이므로 등식이 성립하지 않는다.

$P$, $Q$는 $\mathbb{R}^2$에서 연속미분가능하고 $K \subseteq \mathbb{R}^2$이므로, 깨진 가정은 "$K$가 세로 단순 영역의 자료가 정하는 집합이고 $\Gamma$가 그 자료의 경계 곡선열이다"뿐이다. [[green-theorem|그린 정리]]의 (1)은 자료의 조건 $f \le g$ 아래에서만 말한다. 이 예에서 경계 곡선열 쪽의 값 $-\tfrac{1}{2}$은 $\int_0^1 (g - f)$와 같고 음수이다. 넓이가 음수일 수 없으므로, 이 값은 $K$의 넓이와 맞을 수 없다.
:::
