---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, Proposition 9.3.4 와 그 증명 (pp.85–86)"
    note: "문제 '닫힌 꺾은선만으로 하는 판정'에서 두 꺾은선 Λ, Λ′ 의 값이 같음을 Λ 와 Λ′ 을 뒤집은 것을 이은 닫힌 꺾은선으로 보이는 단계는, 출처 Proposition 9.3.4 의 증명이 같은 두 점을 잇는 두 경로 α, β 에서 α 와 거꾸로 간 β 를 이은 닫힌 경로의 적분 0 으로 ∫_α ω = ∫_β ω 를 얻는 것과 같은 발상이다. 출처의 가정은 모든 조각마다 매끄러운 닫힌 경로에서 적분이 0 인 것이다."
added: 2026-12-03
---

:::exercise[매개변수가 든 ℝ³ 의 벡터장]
실수 $a$, $b$에 대하여 $\mathbb{R}^3$ 위의 사상 $F$를
$$
\begin{aligned}
F(x) = \bigl(&2x_1 x_2 + x_3,\ x_1^2 + a x_3, \\
&x_1 + b x_2\bigr)
\end{aligned}
$$
로 정한다.

1. $F$가 $\mathbb{R}^3$ 위의 연속미분가능한 벡터장이고, $F$가 회전이 없는 것은 정확히 $a = b$일 때임을 보여라.
2. $a = b = 3$일 때 $F$의 퍼텐셜을 하나 구하고, $(1, 0, 0)$에서 $(0, 1, 2)$로 가는 $\mathbb{R}^3$ 안의 모든 곡선열을 따른 $F$의 선적분을 구하라.
3. $a \ne b$이면 $\mathbb{R}^3$의 공집합이 아닌 어느 열린집합 $V$에서도 $F|_V$에 퍼텐셜이 없음을 보여라.
:::

:::solution
**1.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (i), (ii)에 의해 성분 $F_1$, $F_2$, $F_3$의 편도함수는 모든 $x$에서 있고
$$
\begin{gathered}
\partial_1 F_1 = 2x_2,\ \partial_2 F_1 = 2x_1,\ \partial_3 F_1 = 1, \\
\partial_1 F_2 = 2x_1,\ \partial_2 F_2 = 0,\ \partial_3 F_2 = a, \\
\partial_1 F_3 = 1,\ \partial_2 F_3 = b,\ \partial_3 F_3 = 0
\end{gathered}
$$
이다(값은 $x$에서의 값이다). 이 함수들은 좌표 함수의 상수배이거나 상수함수여서 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)의 (i)). [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $F$는 연속미분가능한 벡터장이다.

같은 항목의 (2)의 (iv)에 의해 $F$가 회전이 없는 것은 정확히 모든 $x$에서 $2x_1 = 2x_1$, $1 = 1$, $a = b$일 때, 곧 $a = b$일 때이다.

**2.** $g(x) = x_1^2 x_2 + x_1 x_3 + 3x_2 x_3$으로 두면 같은 규칙으로
$$
\begin{gathered}
\partial_1 g(x) = 2x_1 x_2 + x_3, \\
\partial_2 g(x) = x_1^2 + 3x_3, \\
\partial_3 g(x) = x_1 + 3x_2
\end{gathered}
$$
이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)에 의해 $g$는 $a = b = 3$인 $F$의 퍼텐셜이다. [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)에 의해 $(1, 0, 0)$에서 $(0, 1, 2)$로 가는 모든 곡선열을 따른 선적분은
$$
g(0, 1, 2) - g(1, 0, 0) = 6 - 0 = 6
$$
이다.

**3.** $a \ne b$이면 모든 $x$에서 $\partial_3 F_2(x) = a \ne b = \partial_2 F_3(x)$이다. $V$의 점 $x$를 하나 잡으면 [[curl-free-vector-field|회전이 없는 벡터장]]의 (5)에 의해 $x \in V$인 열린집합 $V$에서 $F|_V$는 퍼텐셜을 갖지 않는다.
:::

:::exercise[좌표의 곱이 0 이 아닌 점들]
$U = \{x \in \mathbb{R}^2 : x_1 x_2 \ne 0\}$, $Q = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_2 > 0\}$이라 하고 $p = (1, 1)$로 둔다.

1. $U$와 $Q$가 $\mathbb{R}^2$의 열린집합이고 $Q$가 볼록임을 보여라.
2. $U$에서 $p$를 포함하는 연결 성분이 $Q$임을 보여라.
3. $U$는 꺾은선 연결도 아니고 연결 부분집합도 아님을 보여라.
:::

:::solution
**1.** $x \in U$라 하고 $r$을 $|x_1|$, $|x_2|$ 가운데 작은 쪽이라 하면 $0 < r$이다. $y \in B(x, r)$이면 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $k = 1, 2$에서 $|y_k - x_k| \le \lVert y - x \rVert < r \le |x_k|$이므로 $y_k \ne 0$이고 $y_k$와 $x_k$의 부호가 같다. 그래서 $B(x, r) \subseteq U$이고, $x \in Q$이면 $B(x, r) \subseteq Q$이다. [[open-set-in-metric-space]]의 정의에 의해 $U$와 $Q$는 열린집합이다.

$x$, $y \in Q$이고 $0 \le t \le 1$이면 $k = 1, 2$에서 $(1 - t)x_k \ge 0$, $ty_k \ge 0$이고 $1 - t$와 $t$ 가운데 하나는 양수이므로 $(1 - t)x_k + ty_k > 0$이다. 따라서 $Q$는 [[convex-set|볼록집합]]이다.

**2.** [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (4)의 $A_p$를 쓴다. 같은 항목의 (6)에 의해 $A_p$가 $U$에서 $p$를 포함하는 연결 성분이므로 $A_p = Q$를 보이면 된다.

$y \in Q$이면 $Q$가 볼록이므로 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)에 의해 $\sigma_{p,y}$는 $Q$ 안의 곡선이고 $Q \subseteq U$이다. [[chain-of-curves|곡선열]]의 (5)의 (i)에 의해 $(\sigma_{p,y})$는 $p$에서 $y$로 가는 $U$ 안의 꺾은선이므로 $y \in A_p$이다. 곧 $Q \subseteq A_p$이다.

거꾸로 $y \in A_p$이고 $\Lambda$가 $p$에서 $y$로 가는 $U$ 안의 꺾은선이라 하자. [[chain-of-curves|곡선열]]의 (2)에 의해 $\Lambda$의 상 $K$는 연결 부분집합이고 $p$, $y \in K$이다. $O = \{z \in \mathbb{R}^2 : z_1 > 0\}$, $O' = \{z \in \mathbb{R}^2 : z_1 < 0\}$은 1과 같은 논법(반지름 $|z_1|$)으로 열린집합이고, $O \cap O' = \emptyset$이며 $K \subseteq U \subseteq O \cup O'$이다. [[connected-space|연결공간]]의 (4)의 (i)에 의해 $K \subseteq O$이거나 $K \subseteq O'$인데, $p \in K \cap O$이므로 $K \subseteq O$이고 $y_1 > 0$이다. 둘째 좌표로 같은 논법을 쓰면 $y_2 > 0$이다. 따라서 $y \in Q$이고 $A_p \subseteq Q$이다.

**3.** $(-1, 1) \in U$이지만 $(-1, 1) \notin Q = A_p$이므로, $p$와 $(-1, 1)$은 $U$ 안의 꺾은선으로 이어지지 않는다. 그래서 $U$는 꺾은선 연결이 아니다. $U$는 열린집합이므로 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (5)에 의해 연결 부분집합도 아니다.
:::

:::exercise[함수를 곱한 회전이 없는 벡터장]
$U$가 $\mathbb{R}^2$의 열린집합이고 $F$가 $U$ 위의 회전이 없는 벡터장이며, $\varphi : U \to \mathbb{R}$가 연속미분가능하다고 하자. $x$에서의 값이 $\varphi(x)F(x)$인 사상을 $\varphi F$로 쓴다.

1. $\varphi F$가 $U$ 위의 연속미분가능한 벡터장임을 보여라.
2. $\varphi F$가 회전이 없는 것은 정확히 모든 $x \in U$에서
   $$
   \partial_2 \varphi(x)\,F_1(x) = \partial_1 \varphi(x)\,F_2(x)
   $$
   일 때임을 보여라.
3. $U = \mathbb{R}^2$, $F(x) = (x_2, x_1)$이라 하자. $\varphi(x) = x_1$이면 $\varphi F$는 $(1, 0)$을 포함하는 어느 열린집합 위에서도 퍼텐셜이 없고, $\varphi(x) = x_1 x_2$이면 $\varphi F$에 퍼텐셜이 있음을 보여라.
:::

:::solution
**1.** [[continuously-differentiable-map|연속미분가능한 사상]]의 정의와 (1)에 의해 $\varphi$의 편도함수 $\partial_1 \varphi$, $\partial_2 \varphi$는 $U$의 모든 점에서 있고 연속이며, 같은 항목의 (3)에 의해 $\varphi$는 연속이다. [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $F$의 성분의 편도함수 $\partial_k F_j$도 모두 있고 연속이며, 성분 $F_j$는 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)). [[partial-derivative|편도함수와 방향 미분계수]]의 (5)(곱의 규칙)에 의해 $\varphi F$의 $j$번째 성분 $\varphi F_j$의 편도함수는
$$
\partial_k (\varphi F_j) = \partial_k \varphi\,F_j + \varphi\,\partial_k F_j
$$
이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 연속이다. [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)의 (다)에서 (가)로 가면 $\varphi F$는 연속미분가능한 벡터장이다.

**2.** [[curl-free-vector-field|회전이 없는 벡터장]]의 (2)의 (iii)에 의해 $\varphi F$가 회전이 없는 것은 정확히 모든 $x$에서 $\partial_2 (\varphi F_1)(x) = \partial_1 (\varphi F_2)(x)$일 때, 곧
$$
\begin{aligned}
&\partial_2 \varphi\,F_1 + \varphi\,\partial_2 F_1 \\
&\quad = \partial_1 \varphi\,F_2 + \varphi\,\partial_1 F_2
\end{aligned}
$$
가 모든 점에서 성립할 때이다. $F$가 회전이 없으므로 같은 (iii)에 의해 $\partial_2 F_1 = \partial_1 F_2$이고, 두 변에서 같은 항 $\varphi\,\partial_2 F_1 = \varphi\,\partial_1 F_2$를 빼면 주어진 등식과 같은 말이 된다.

**3.** $F(x) = (x_2, x_1)$의 성분의 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 (6)에 의해 상수 $0$이거나 $1$이고 $\partial_2 F_1 = 1 = \partial_1 F_2$이므로, [[curl-free-vector-field|회전이 없는 벡터장]]의 (1), (2)의 (iii)에 의해 $F$는 회전이 없다.

$\varphi(x) = x_1$이면 $\varphi F = (x_1 x_2,\ x_1^2)$이고 $\partial_2 (x_1 x_2) = x_1$, $\partial_1 (x_1^2) = 2x_1$이다. $(1, 0)$에서 $1 \ne 2$이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (5)에 의해 $(1, 0)$을 포함하는 어느 열린집합 $V$에서도 $(\varphi F)|_V$는 퍼텐셜을 갖지 않는다. 2의 등식으로 보면 $\partial_2 \varphi\,F_1 = 0$, $\partial_1 \varphi\,F_2 = x_1$이어서 $x_1 \ne 0$인 점에서 어긋난다.

$\varphi(x) = x_1 x_2$이면 $\partial_2 \varphi\,F_1 = x_1 x_2 = \partial_1 \varphi\,F_2$이므로 2에 의해 $\varphi F = (x_1 x_2^2,\ x_1^2 x_2)$는 회전이 없다. 실제로 $g(x) = \tfrac{1}{2}x_1^2 x_2^2$으로 두면 $\partial_1 g(x) = x_1 x_2^2$, $\partial_2 g(x) = x_1^2 x_2$이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)에 의해 $g$는 $\varphi F$의 퍼텐셜이다.
:::

:::exercise[닫힌 꺾은선만으로 하는 판정]
$U$가 $\mathbb{R}^n$의 연결 열린집합이고 $F$가 $U$ 위의 벡터장이라 하자. $U$ 안의 모든 닫힌 꺾은선 $\Lambda$에서 $\int_\Lambda F = 0$이라 하자.

1. $F$에 퍼텐셜이 있음을 보여라.
2. $U$ 안의 모든 닫힌 곡선열 $\Gamma$에서 $\int_\Gamma F = 0$임을 이끌어라.
:::

:::solution
**1.** $U = \emptyset$이면 공집합인 함수가 퍼텐셜이다(따질 점이 없다). $U \ne \emptyset$이라 하고 $p \in U$를 하나 정하자. [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (5)에 의해 $U$는 꺾은선 연결이므로, 모든 $x \in U$에 $p$에서 $x$로 가는 $U$ 안의 꺾은선이 있다.

*값이 꺾은선에 무관하다.* $\Lambda$, $\Lambda'$이 둘 다 $p$에서 $x$로 가는 $U$ 안의 꺾은선이라 하자. [[chain-of-curves|곡선열]]의 (5)의 (ii)와 (4)에 의해 $\Lambda'^-$은 $x$에서 $p$로 가는 $U$ 안의 꺾은선이고, 같은 항목의 (5)의 (iii)과 (3)에 의해 $\Lambda$와 $\Lambda'^-$을 이은 곡선열은 $p$에서 $p$로 가는 $U$ 안의 꺾은선, 곧 닫힌 꺾은선이다. [[properties-of-line-integrals|선적분의 성질]]의 (4)의 (ii)와 (5)에 의해 그 선적분은 $\int_\Lambda F - \int_{\Lambda'} F$이고, 가정에 의해 $0$이다. 그래서 $g(x) = \int_\Lambda F$($\Lambda$는 $p$에서 $x$로 가는 $U$ 안의 아무 꺾은선)로 함수 $g : U \to \mathbb{R}$를 정할 수 있다.

*편도함수.* $x \in U$, $j \in \{1, \dots, n\}$이라 하자. $U$가 열린집합이므로 $B(x, \rho) \subseteq U$인 $\rho > 0$이 있다. $0 < |h| < \rho$이면 [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해 $\lVert he_j \rVert = |h|$이므로 $x + he_j \in B(x, \rho)$이고, [[convex-set|볼록집합]]의 (3)과 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)에 의해 $\sigma_{x,\, x + he_j}$는 $B(x, \rho)$ 안의, 따라서 $U$ 안의 곡선이다. $p$에서 $x$로 가는 $U$ 안의 꺾은선 $\Lambda$와 꺾은선 $(\sigma_{x,\, x + he_j})$를 이은 것은 [[chain-of-curves|곡선열]]의 (5)의 (i), (iii)에 의해 $p$에서 $x + he_j$로 가는 $U$ 안의 꺾은선이므로
$$
g(x + he_j) = g(x) + \int_{\sigma_{x,\, x + he_j}} F
$$
이다([[properties-of-line-integrals|선적분의 성질]]의 (4)). [[path-independence-and-potentials|경로 독립과 퍼텐셜]]의 (4)에 의해 $\partial_j g(x)$가 있고 $F_j(x)$와 같다. [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)에 의해 $g$는 $F$의 퍼텐셜이다.

**2.** 1에 의해 $F$에 퍼텐셜이 있으므로 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (4)에 의해 $U$ 안의 모든 닫힌 곡선열을 따른 $F$의 선적분은 $0$이다. 닫힌 꺾은선에서만 확인해도 모든 닫힌 곡선열에서 성립한다.
:::

:::exercise[세 등식 가운데 하나만 어긋나는 벡터장]
$\mathbb{R}^3$ 위의 $F(x) = (x_2,\ x_1,\ x_1)$을 생각한다.

1. $F$는 연속미분가능한 벡터장이고 모든 $x$에서 $\partial_2 F_1(x) = \partial_1 F_2(x)$, $\partial_3 F_2(x) = \partial_2 F_3(x)$이지만 $\partial_3 F_1(x) \ne \partial_1 F_3(x)$임을 보여라.
2. $(0, 0, 0)$, $(1, 0, 0)$, $(1, 0, 1)$, $(0, 0, 1)$, $(0, 0, 0)$을 차례로 잇는 꺾은선 $\Lambda$를 따른 $\int_\Lambda F$를 구하라.
3. $\mathbb{R}^3$의 공집합이 아닌 어느 열린집합 $V$에서도 $F|_V$에 퍼텐셜이 없음을 보여라.
:::

:::solution
**1.** [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (ii)에 의해 성분 $x_2$, $x_1$, $x_1$의 편도함수는 $0$이거나 $1$인 상수함수이고 연속이므로, [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $F$는 연속미분가능한 벡터장이다. 모든 $x$에서
$$
\begin{gathered}
\partial_2 F_1 = 1 = \partial_1 F_2, \\
\partial_3 F_2 = 0 = \partial_2 F_3, \\
\partial_3 F_1 = 0 \ne 1 = \partial_1 F_3
\end{gathered}
$$
이다.

**2.** [[vector-field-and-line-integral|벡터장의 선적분]]의 (2)로 네 선분을 차례로 본다.
- 첫 선분 위의 점은 $(t, 0, 0)$이고 $q - p = (1, 0, 0)$이므로 피적분함수는 $F_1 = 0$이다.
- 둘째 선분 위의 점은 $(1, 0, t)$이고 $q - p = (0, 0, 1)$이므로 피적분함수는 $F_3 = 1$이다.
- 셋째 선분 위의 점은 $(1 - t, 0, 1)$이고 $q - p = (-1, 0, 0)$이므로 피적분함수는 $-F_1 = 0$이다.
- 넷째 선분 위의 점은 $(0, 0, 1 - t)$이고 $q - p = (0, 0, -1)$이므로 피적분함수는 $-F_3 = 0$이다.

따라서 $\int_\Lambda F = 0 + 1 + 0 + 0 = 1$이다.

**3.** $V$의 점 $x$에서 $\partial_3 F_1(x) \ne \partial_1 F_3(x)$이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (5)에 의해 $F|_V$는 퍼텐셜을 갖지 않는다. $n = 3$에서는 같은 항목의 (2)의 (iv)의 세 등식이 모두 필요하고, 그 가운데 둘만 맞아서는 모자란다. $V = \mathbb{R}^3$이면 2의 닫힌 꺾은선과 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (ii)로도 알 수 있다.
:::
