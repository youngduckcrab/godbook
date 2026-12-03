---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, Example 9.3.1 (p.83)"
    note: "문제 '포물선과 대각선을 따른 xy dx + (y − x) dy'와 '성분끼리 곱한 벡터장'은 출처 Example 9.3.1(같은 두 점을 잇는 두 경로에서 y dx 의 적분이 0 과 1/6 으로 달라 적분이 경로에 무관하지 않다)과 같은 발상이다. 출처의 일차 형식과 경로는 y dx 와 (t, 0), (t, (1 − t)t) 이다."
added: 2026-12-03
---

:::exercise[포물선과 대각선을 따른 xy dx + (y − x) dy]
$\mathbb{R}^2$ 위에서 성분이 $P(x, y) = xy$, $Q(x, y) = y - x$인 벡터장 $F$를 생각한다. $u(x) = x^2$인 $u : [0, 1] \to \mathbb{R}$의 그래프 곡선을 $\beta$라 하고, $\sigma = \sigma_{(0,0),(1,1)}$이라 하자.

1. $\int_\beta xy\,dx + (y - x)\,dy$와 $\int_{\beta^-} xy\,dx + (y - x)\,dy$를 구하라.
2. $\int_\sigma xy\,dx + (y - x)\,dy$를 구하라.
3. $\mathbb{R}^2$의 열린집합 $V$가 $\beta$의 상과 $\sigma$의 상을 모두 포함하면 $F|_V$에 퍼텐셜이 없음을 보이고, 이것을 닫힌 곡선열 $(\sigma, \beta^-)$를 따른 선적분으로도 확인하라.
:::

:::solution
$P$, $Q$는 좌표 함수의 곱과 차이므로 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)의 (i)), [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)에 의해 $F$는 $\mathbb{R}^2$ 위의 벡터장이다. $u$는 연속미분가능하고 $u'(x) = 2x$이다([[continuously-differentiable|연속미분가능한 함수]]의 (4)).

**1.** [[vector-field-and-line-integral|벡터장의 선적분]]의 (4)의 (i)과 (3)의 (i)에 의해
$$
\begin{aligned}
&\int_\beta xy\,dx + (y - x)\,dy \\
&\quad = \int_0^1 x^3\,dx + \int_0^1 (x^2 - x) \cdot 2x\,dx \\
&\quad = \tfrac{1}{4} + \bigl(\tfrac{2}{4} - \tfrac{2}{3}\bigr) = \tfrac{1}{12}
\end{aligned}
$$
이다. 적분은 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)으로 계산했다. [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\beta^-$를 따른 값은 $-\tfrac{1}{12}$이다.

**2.** $\sigma(t) = (t, t)$이고 $\sigma'(t) = (1, 1)$이므로([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)) 피적분함수의 $t$에서의 값은 $P(t, t) \cdot 1 + Q(t, t) \cdot 1 = t^2 + 0$이다. 따라서 값은 $\int_0^1 t^2\,dt = \tfrac{1}{3}$이다.

**3.** $\beta$와 $\sigma$는 둘 다 $(0, 0)$에서 $(1, 1)$로 가는 곡선이다. $V$가 두 상을 포함하면 $(\beta)$와 $(\sigma)$는 시작점과 끝점이 같은 $V$ 안의 곡선열이고, [[properties-of-line-integrals|선적분의 성질]]의 (4)의 (i)에 의해 그 선적분은 $\tfrac{1}{12} \ne \tfrac{1}{3}$이다. [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (i)에 의해 $F|_V$에는 퍼텐셜이 없다. 특히 $V = \mathbb{R}^2$에서도 없다.

$\sigma$의 끝점 $(1, 1)$은 $\beta^-$의 시작점이고 $\beta^-$의 끝점은 $(0, 0)$이므로 $(\sigma, \beta^-)$는 $V$ 안의 닫힌 곡선열이다. 그 선적분은 $\tfrac{1}{3} - \tfrac{1}{12} = \tfrac{1}{4} \ne 0$이므로 같은 항목의 (6)의 (ii)로도 같은 결론이 나온다.
:::

:::exercise[두 퍼텐셜의 곱]
$U$가 $\mathbb{R}^n$의 열린집합이고 $F$, $G$가 $U$ 위의 벡터장이며, $g$가 $F$의 퍼텐셜, $h$가 $G$의 퍼텐셜이라 하자.

1. $x$에서의 값이 $h(x)F(x) + g(x)G(x)$인 사상 $U \to \mathbb{R}^n$이 $U$ 위의 벡터장이고, $x$에서의 값이 $g(x)h(x)$인 함수 $gh$가 그 퍼텐셜임을 보여라.
2. $n = 2$, $U = \mathbb{R}^2$, $g(x, y) = xy$, $h(x, y) = x + y$로 두고 1을 써서 $(2xy + y^2,\ x^2 + 2xy)$의 퍼텐셜을 구하라. 이것으로 $\sigma_{(0,0),(1,2)}$를 따른 이 벡터장의 선적분을 구하고, 정의대로 계산한 값과 맞춰 보라.
:::

:::solution
**1.** [[potential-of-a-vector-field|퍼텐셜]]의 정의에 의해 $g$, $h$는 연속미분가능하므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 연속이다. $F$, $G$는 연속이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $hF + gG$는 연속이고 $U$ 위의 벡터장이다.

$x \in U$, $j \in \{1, \dots, n\}$이라 하자. $\partial_j g(x) = F_j(x)$, $\partial_j h(x) = G_j(x)$가 있으므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)(곱의 규칙)에 의해 $\partial_j (gh)(x)$가 있고
$$
\begin{aligned}
\partial_j (gh)(x) &= F_j(x)h(x) + g(x)G_j(x)
\end{aligned}
$$
이다. 이것은 $hF + gG$의 $j$번째 성분의 $x$에서의 값이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)에 의해 $gh$는 $hF + gG$의 퍼텐셜이다.

**2.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (i), (ii)에 의해 $g$의 편도함수는 $y$, $x$이고 $h$의 편도함수는 $1$, $1$이다. [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)에 의해 $g$는 $F(x, y) = (y, x)$의, $h$는 값이 $(1, 1)$인 상수 벡터장 $G$의 퍼텐셜이다. 1에 의해 $x^2 y + xy^2$은
$$
\begin{aligned}
&(x + y)(y, x) + xy\,(1, 1) \\
&\quad = (2xy + y^2,\ x^2 + 2xy)
\end{aligned}
$$
의 퍼텐셜이다. [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (1)에 의해 $\sigma_{(0,0),(1,2)}$를 따른 선적분은 $(1 \cdot 2 + 1 \cdot 4) - 0 = 6$이다.

정의대로 계산하면 $\sigma_{(0,0),(1,2)}(t) = (t, 2t)$이고 도함수는 $(1, 2)$이므로, 피적분함수의 $t$에서의 값은
$$
(4t^2 + 4t^2) \cdot 1 + (t^2 + 4t^2) \cdot 2 = 18t^2
$$
이고 $\int_0^1 18t^2\,dt = 6$이어서 같다.
:::

:::exercise[끝점의 퍼텐셜 값이 같은 곡선]
$U$가 $\mathbb{R}^n$의 열린집합이고 $g$가 $U$ 위의 벡터장 $F$의 퍼텐셜이라 하자.

1. $\Gamma$가 $U$ 안의 곡선열이고 시작점 $x$와 끝점 $y$에서 $g(x) = g(y)$이면 $\int_\Gamma F = 0$임을 보여라.
2. $n = 2$, $U = \mathbb{R}^2$, $F(x, y) = (y, x)$이고 $t \in [1, 2]$에서의 값이 $(t, t^{-1})$인 곡선 $\gamma$를 생각한다. 1로 $\int_\gamma F$를 구하고, 피적분함수를 직접 계산해 확인하라.
3. 2의 $F$에 대하여, $\int_\Gamma F = 0$이지만 $\Gamma$의 상이 $\{z \in \mathbb{R}^2 : z_1 z_2 = 1\}$에 들지 않는 곡선열 $\Gamma$를 하나 들어라.
:::

:::solution
**1.** [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)에 의해 $\int_\Gamma F = g(y) - g(x) = 0$이다.

**2.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $g(x, y) = xy$의 편도함수는 $y$, $x$이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)에 의해 $g$는 $F$의 퍼텐셜이다. [[continuously-differentiable|연속미분가능한 함수]]의 (4), (6)에 의해 $\gamma$의 성분 $t$, $t^{-1}$은 $[1, 2]$에서 연속미분가능하고 도함수는 $1$, $-t^{-2}$이다. 시작점 $(1, 1)$과 끝점 $(2, \tfrac{1}{2})$에서 $g$의 값은 둘 다 $1$이므로 1에 의해 $\int_\gamma F = 0$이다([[properties-of-line-integrals|선적분의 성질]]의 (4)의 (i)로 $(\gamma)$를 쓴다).

직접 계산하면 피적분함수의 $t$에서의 값은
$$
\begin{aligned}
&F_1(\gamma(t)) \cdot 1 + F_2(\gamma(t)) \cdot (-t^{-2}) \\
&\quad = t^{-1} - t \cdot t^{-2} = 0
\end{aligned}
$$
이어서 적분도 $0$이다([[vector-field-and-line-integral|벡터장의 선적분]]의 (1)). 이 곡선의 상은 $g$의 값이 $1$인 점들로 이루어진다.

**3.** $\Gamma = (\sigma_{(1,1),(-1,-1)})$로 두자. $g(1, 1) = 1 = g(-1, -1)$이므로 1에 의해 $\int_\Gamma F = 0$이다. 그러나 $t = \tfrac{1}{2}$에서 $\sigma_{(1,1),(-1,-1)}(\tfrac{1}{2}) = (0, 0)$이고 $0 \cdot 0 \ne 1$이므로 $\Gamma$의 상은 그 집합에 들지 않는다. 1의 결론은 끝점의 값에만 기대고, 곡선열이 $g$의 값이 같은 점들 위에 머무를 필요는 없다.
:::

:::exercise[볼록인 열린집합 위의 퍼텐셜의 립시츠 어림]
$U$가 $\mathbb{R}^n$의 볼록인 열린집합이고 $g$가 $U$ 위의 벡터장 $F$의 퍼텐셜이라 하자.

1. 실수 $M$이 모든 $z \in U$에서 $\lVert F(z) \rVert \le M$을 만족하면, 모든 $x$, $y \in U$에서 $|g(x) - g(y)| \le M\lVert x - y \rVert$임을 보여라.
2. $n = 2$, $U = B((0, 0), 1)$일 때, 모든 $(x, y)$, $(x', y') \in U$에서
   $$
   |xy - x'y'| \le \lVert (x, y) - (x', y') \rVert
   $$
   임을 1로 보여라.
:::

:::solution
**1.** $x$, $y \in U$라 하자. $U$가 볼록이므로 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)에 의해 $\sigma_{y,x}$는 $U$ 안의 곡선이고 시작점이 $y$, 끝점이 $x$이다. [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (1)에 의해 $\int_{\sigma_{y,x}} F = g(x) - g(y)$이다. $\sigma_{y,x}$의 상의 모든 점에서 $\lVert F \rVert \le M$이므로 [[properties-of-line-integrals|선적분의 성질]]의 (7)의 (i)과 [[length-of-a-curve|곡선의 길이]]의 (4)에 의해
$$
\begin{aligned}
|g(x) - g(y)| &\le M\,\ell(\sigma_{y,x}) \\
&= M\lVert x - y \rVert
\end{aligned}
$$
이다.

**2.** [[convex-set|볼록집합]]의 (3)에 의해 $U$는 볼록이고, [[open-ball]]의 (3)과 [[open-set-in-metric-space]]의 정의에 의해 열린집합이다. 앞 문제처럼 $g(x, y) = xy$는 $F(x, y) = (y, x)$를 $U$로 제한한 벡터장의 퍼텐셜이다([[potential-of-a-vector-field|퍼텐셜]]의 (3)의 (ii)). [[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해 $\lVert (y, x) \rVert = \sqrt{y^2 + x^2} = \lVert (x, y) \rVert$이고, $(x, y) \in U$이면 이 값은 $1$보다 작다. 그래서 $M = 1$로 1을 쓰면 원하는 부등식이 나온다.
:::

:::exercise[회오리 벡터장에 위치 벡터장을 더하기]
$U$가 $\mathbb{R}^n$의 열린집합이고 $F$, $E$가 $U$ 위의 벡터장이라 하자.

1. $V \subseteq U$가 열린집합이고, $F|_V$에는 퍼텐셜이 없으며 $E|_V$에는 퍼텐셜이 있다고 하자. 그러면 $x$에서의 값이 $F(x) + E(x)$인 벡터장을 $V$로 제한한 것에는 퍼텐셜이 없음을 보여라.
2. $n = 2$이고 $U = U_0$, $F$는 [[vortex-vector-field|회오리 벡터장]], $E(z) = z$라 하자. $a > 0$이고 $\Sigma_a$의 상을 포함하는 모든 열린집합 $V \subseteq U_0$에서 $F + E$를 $V$로 제한한 것에 퍼텐셜이 없음을 보이고, $\int_{\Sigma_a} (F + E)$를 구하라.
:::

:::solution
**1.** $(F + E)|_V$에 퍼텐셜 $k$가 있다고 하고, $q$를 $E|_V$의 퍼텐셜이라 하자. [[potential-of-a-vector-field|퍼텐셜]]의 (3)의 (i)을 $\alpha = 1$, $\beta = -1$로 쓰면, $x$에서의 값이 $k(x) - q(x)$인 함수는 $x$에서의 값이 $(F(x) + E(x)) - E(x) = F(x)$인 $V$ 위의 벡터장, 곧 $F|_V$의 퍼텐셜이다. 이것은 가정과 어긋나므로 $(F + E)|_V$에는 퍼텐셜이 없다.

**2.** [[vortex-vector-field|회오리 벡터장]]의 (1)에 의해 $U_0$은 열린집합이고 $F$는 그 위의 벡터장이다. $E$의 성분은 좌표 함수를 $U_0$으로 제한한 것이어서 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1), (4)의 (i)), $E$는 벡터장이다. $q(z) = \tfrac{1}{2}(z_1^2 + z_2^2)$로 정한 $q : U_0 \to \mathbb{R}$는 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_1 q(z) = z_1$, $\partial_2 q(z) = z_2$이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)에 의해 $E$의 퍼텐셜이다. 같은 항목의 (3)의 (ii)에 의해 $q|_V$는 $E|_V$의 퍼텐셜이다.

$V$가 $\Sigma_a$의 상을 포함하는 열린집합이면 [[vortex-vector-field|회오리 벡터장]]의 (4)에 의해 $F|_V$에는 퍼텐셜이 없으므로, 1에 의해 $(F + E)|_V$에도 없다. $V = U_0$이어도 된다.

$\Sigma_a$는 $U_0$ 안의 닫힌 곡선열이므로 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (4)에 의해 $\int_{\Sigma_a} E = 0$이다. [[properties-of-line-integrals|선적분의 성질]]의 (1)과 회오리 벡터장의 (3)에 의해
$$
\begin{aligned}
\int_{\Sigma_a} (F + E) &= \int_{\Sigma_a} F + \int_{\Sigma_a} E \\
&= 4 \int_{-1}^{1} \frac{1}{1 + t^2}\,dt
\end{aligned}
$$
이고, 같은 (3)에 의해 이 값은 $4$ 이상이어서 $0$이 아니다. 이것으로도 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (ii)에 의해 같은 결론이 나온다.
:::

:::exercise[성분끼리 곱한 벡터장]
$\mathbb{R}^2$ 위의 $A(x, y) = (x, y)$와 $B(x, y) = (y, x)$는 각각 $\tfrac{1}{2}(x^2 + y^2)$와 $xy$를 퍼텐셜로 갖는다. 성분끼리 곱한 $C(x, y) = (xy,\ xy)$를 생각한다.

1. $\int_{\sigma_{(0,0),(1,1)}} C$를 구하라.
2. $u(x) = x^2$인 $u : [0, 1] \to \mathbb{R}$의 그래프 곡선 $\beta$에 대하여 $\int_\beta C$를 구하라.
3. $C$에는 $\mathbb{R}^2$에서 퍼텐셜이 없음을 보여라. 두 퍼텐셜의 곱은 어떤 벡터장의 퍼텐셜인가?
:::

:::solution
$A$, $B$가 말한 퍼텐셜을 갖는다는 것은 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 편도함수를 구하고 [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)를 쓰면 된다. $C$의 성분 $xy$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)의 (i)에 의해 연속이므로 $C$는 벡터장이다([[vector-field-and-line-integral|벡터장의 선적분]]의 (3)).

**1.** $\sigma_{(0,0),(1,1)}(t) = (t, t)$이고 도함수는 $(1, 1)$이므로 피적분함수의 $t$에서의 값은 $t^2 + t^2 = 2t^2$이고, 값은 $\int_0^1 2t^2\,dt = \tfrac{2}{3}$이다.

**2.** [[vector-field-and-line-integral|벡터장의 선적분]]의 (4)의 (i)과 (3)의 (i)에 의해
$$
\begin{aligned}
\int_\beta C &= \int_0^1 x \cdot x^2\,dx \\
&\quad + \int_0^1 x \cdot x^2 \cdot 2x\,dx \\
&= \tfrac{1}{4} + \tfrac{2}{5} = \tfrac{13}{20}
\end{aligned}
$$
이다.

**3.** $\sigma_{(0,0),(1,1)}$과 $\beta$는 둘 다 $(0, 0)$에서 $(1, 1)$로 가는 $\mathbb{R}^2$ 안의 곡선이고 $\tfrac{2}{3} \ne \tfrac{13}{20}$이므로, [[properties-of-line-integrals|선적분의 성질]]의 (4)의 (i)과 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (i)에 의해 $C$에는 퍼텐셜이 없다.

두 퍼텐셜의 곱 $\tfrac{1}{2}(x^2 + y^2)xy$는 앞의 문제 '두 퍼텐셜의 곱'의 1에 의해 $xy\,A + \tfrac{1}{2}(x^2 + y^2)\,B$의 퍼텐셜이다. 퍼텐셜의 곱에 대응하는 것은 성분끼리의 곱이 아니라 이 합이다.
:::
