---
title: 그린 정리 응용의 예
title_en: Examples of Applications of Green's Theorem
aliases: [그린 정리 응용의 계산 예, 회오리 벡터장과 오각형, examples of applications of Green's theorem]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "포물선 y = x² 과 직선 y = 1 사이의 넓이 4/3 을 경계 곡선열을 따른 x dy 와 −y dx 의 적분으로 구하고, 위 그래프가 꺾인 오각형의 넓이 5 를 꼭짓점의 좌표로 구한다. 같은 오각형의 둘레를 도는 회오리 벡터장의 적분은 정사각형과 삼각형으로 나누어 4κ 임을 보이고, 회오리 벡터장에 (−y, x) 를 더한 벡터장을 원점을 안쪽에 품는 직사각형의 둘레를 따라 적분한 값 4κ + 2(b − a)(d − c) 를 두 가지 길로 계산한다."
requires: [real-number-arithmetic, order-properties-of-reals, real-function-space, partition-of-an-interval, continuously-differentiable, riemann-integral, linearity-of-the-integral, additivity-of-the-integral, antiderivative-and-integral-of-power, change-of-variables, oriented-integral, partial-derivative, continuously-differentiable-map, integral-over-a-jordan-measurable-set, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, curl-free-vector-field, fundamental-theorem-for-line-integrals, simple-regions-in-the-plane, green-theorem, vortex-vector-field, vortex-field-on-slit-planes, area-as-line-integral, area-between-polygonal-graphs, boundary-integral-of-curl-free-field, rectangular-frame, vortex-field-around-rectangles]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6.1소절 Exercises, Exercise 10.6.4 와 Exercise 10.6.5 (p.133)"
    checked: original
    note: "출처 Exercise 10.6.4 는 원판의 경계를 양의 방향으로 두고 a) ∫ −y dx, b) ∫ x dy, c) ∫ (−y/(x² + y²)) dx + (x/(x² + y²)) dy 를 계산하게 한다. (1)은 a), b)의 두 적분을 원판 대신 포물선과 직선 사이의 세로 단순 영역에서 계산한 것이고, (3)은 c)의 미분형식을 원판 대신 오각형의 둘레에서 적분한 것이다. 출처 Exercise 10.6.5 는 그린 정리로 꼭짓점이 (x₁, y₁), (x₂, y₂), (x₃, y₃) 인 삼각형의 넓이가 ½|x₁y₂ + x₂y₃ + x₃y₁ − y₁x₂ − y₂x₃ − y₃x₁| 임을 보이게 한다. (2)는 같은 꼴의 식(꼭짓점마다 x_{i−1}y_i − x_iy_{i−1} 의 합의 절반)을 오각형에 쓴다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.5 (p.131)"
    checked: original
    note: "출처 Example 10.6.5 는 원점을 안쪽에 품는 직사각형의 둘레를 따른 회오리 벡터장의 적분을 영역을 잘라 그린 정리를 조각마다 써서 원 위의 적분으로 옮긴다. (3)은 직사각형이 아닌 오각형에서, 원점을 품는 정사각형과 원점을 품지 않는 삼각형으로 나누어 같은 값을 얻는다. (4)의 (iii)은 출처가 조각마다 쓰는 그린 정리를 회전이 0 이 아닌 벡터장에 쓴 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 원점을 품는 직사각형의 4κ 증명 경로와 이름 충돌 확인). 필요조건처럼 읽히던 문장, 일반 문장 1건, 원점이 변 위인 경우를 빠뜨린 문장과 이름 겹침 셋을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, $\mathbb{R}^2$의 원소 $(x, y)$, 벡터장, 선적분, 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. $\int_\Gamma x\,dy$, $\int_\Gamma y\,dx$, $\int_\Gamma -y\,dx + x\,dy$는 [[area-as-line-integral|선적분으로 구하는 넓이]]의 것이고, 꺾은선은 [[chain-of-curves|곡선열]]의 (5)의 것이며, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. 회오리 벡터장 $F$, 그 성분 $P$, $Q$, $U_0$, $\Sigma_a$는 [[vortex-vector-field|회오리 벡터장]]의 것이고, $\kappa = \int_{-1}^{1} (1 + t^2)^{-1}\,dt$는 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 것이며, 둘레 꺾은선 $\Pi_R$와 직사각형 틀은 [[rectangular-frame|직사각형 틀]]의 것이다. 편도함수와 사상의 연속미분가능은 [[partial-derivative|편도함수와 방향 미분계수]]와 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다.

1. (**포물선과 직선 사이**) $f, g : [-1, 1] \to \mathbb{R}$를 $f(x) = x^2$, $g(x) = 1$로 정하자. $(-1, 1, \{-1, 1\}, f, g)$는 세로 단순 영역의 자료이고, 그 영역 $K = \{(x, y) : -1 \le x \le 1,\ x^2 \le y \le 1\}$과 경계 곡선열 $\Gamma$에 대하여
   $$
   \begin{aligned}
   \int_\Gamma x\,dy &= -\int_\Gamma y\,dx \\
   &= \operatorname{vol}(K) = \frac{4}{3}
   \end{aligned}
   $$
   이다. $\Gamma$의 두 세로 변 $\lambda_1$, $\lambda_{-1}$은 상수 곡선이다.
2. (**꺾인 위 그래프의 오각형**) 값이 $-1$인 상수함수를 $f$라 하고 $g : [-1, 1] \to \mathbb{R}$를 $g(x) = 2 - |x|$로 정하자. $(-1, 1, \{-1, 0, 1\}, f, g)$는 세로 단순 영역의 자료이고, 그 영역을 $K$라 하자. $v_0 = (-1, -1)$, $v_1 = (0, -1)$, $v_2 = (1, -1)$, $v_3 = (1, 1)$, $v_4 = (0, 2)$, $v_5 = (-1, 1)$, $v_6 = v_0$을 차례로 잇는 꺾은선을 $\Pi$라 하면
   $$
   \begin{aligned}
   \operatorname{vol}(K) &= \frac{1}{2}\int_\Pi -y\,dx + x\,dy \\
   &= \frac{1}{2} \cdot 10 = 5
   \end{aligned}
   $$
   이고, 이것은 반복 적분 $\int_{-1}^{1} (g - f) = \int_{-1}^{1} (3 - |x|)\,dx$와 같다.
3. (**원점을 품는 오각형과 회오리 벡터장**) (2)의 $K$는 $(0, 0)$을 원소로 가지므로 $K \subseteq U_0$이 아니다. 그러나 (2)의 꺾은선 $\Pi$는 $U_0$ 안의 닫힌 곡선열이고
   $$
   \int_\Pi F = 4\kappa
   $$
   이다.
4. (**회오리 벡터장에 회전을 더한 벡터장**) $(x, y) \in U_0$에서
   $$
   \begin{aligned}
   \tilde{F}(x, y) &= F(x, y) \\
   &\quad + (-y)e_1 + x e_2
   \end{aligned}
   $$
   로 정한 $\tilde{F} : U_0 \to \mathbb{R}^2$를 생각하자.
   - (i) $\tilde{F}$는 연속미분가능한 사상이고, $U_0$의 모든 점에서 $\partial_1 \tilde{F}_2 - \partial_2 \tilde{F}_1 = 2$이다. 따라서 $\tilde{F}$는 회전이 없는 벡터장이 아니다.
   - (ii) $a < b$, $c < d$이고 $R = \{(x, y) : a \le x \le b,\ c \le y \le d\}$라 하자. $a < 0 < b$이고 $c < 0 < d$이면
     $$
     \begin{aligned}
     &\int_{\Pi_R} \tilde{F} \\
     &= 4\kappa + 2(b - a)(d - c)
     \end{aligned}
     $$
     이고, $(0, 0) \notin R$이면 $\int_{\Pi_R} \tilde{F} = 2(b - a)(d - c)$이다.
   - (iii) $a < 0 < b$, $c < 0 < d$이고 $0 < e$이며 $a < -e$, $e < b$, $c < -e$, $e < d$라 하자. $E' = \{(x, y) : -e \le x \le e,\ -e \le y \le e\}$로 두면 $\Pi_{E'} = \Sigma_e$이고, 직사각형 틀의 (4)에 의해
     $$
     \begin{aligned}
     &\int_{\Pi_R} \tilde{F} - \int_{\Sigma_e} \tilde{F} \\
     &= 2\bigl((b - a)(d - c) \\
     &\qquad - 4e^2\bigr)
     \end{aligned}
     $$
     이다. 이것은 (ii)의 두 값 $4\kappa + 2(b - a)(d - c)$와 $4\kappa + 2 \cdot 4e^2$의 차와 같다.
:::

:::english
1. For the region between $y = x^2$ and $y = 1$ over $[-1, 1]$, $\int_\Gamma x\,dy = -\int_\Gamma y\,dx = \operatorname{vol}(K) = 4/3$.
2. For the pentagon with vertices $(-1, -1)$, $(1, -1)$, $(1, 1)$, $(0, 2)$, $(-1, 1)$ (the region under $g(x) = 2 - |x|$ above $y = -1$), the vertex formula gives area $5$.
3. The vortex field integrates to $4\kappa$ around this pentagon, which contains the origin.
4. For $\tilde{F} = F + (-y, x)$ on $U_0$: $\partial_1 \tilde{F}_2 - \partial_2 \tilde{F}_1 = 2$, the integral of $\tilde{F}$ around a rectangle $[a, b] \times [c, d]$ is $4\kappa + 2(b - a)(d - c)$ if the origin is inside and $2(b - a)(d - c)$ if the origin is outside, and the rectangular frame formula gives the same difference between the outer rectangle and a small square around the origin.
:::

## 직관

(1)과 (2)는 [[area-as-line-integral|선적분으로 구하는 넓이]]와 [[area-between-polygonal-graphs|꺾은선으로 둘러싸인 넓이]]를 그대로 쓰는 계산입니다. (1)에서 $x\,dy$의 적분은 아래 그래프 위에서만 값이 생기고, $-y\,dx$의 적분은 아래 그래프와 위 그래프 위에서 생깁니다. 두 길이 같은 넓이를 줍니다. (2)는 꼭짓점의 좌표만으로 넓이를 구합니다.

(3)은 직사각형이 아닌 곳에서도 회오리 벡터장의 둘레 적분이 $4\kappa$라는 것을 봅니다. 오각형을 원점을 품는 정사각형과 그 위의 삼각형으로 나누면, 삼각형은 원점을 품지 않아 그 둘레 적분이 $0$이고, 두 조각이 함께 가진 변은 서로 반대로 지나가 지워집니다. 그래서 오각형의 둘레 적분은 정사각형의 둘레 적분 $4\kappa$와 같습니다.

(4)는 회전이 $0$이 아닌 벡터장에서 [[rectangular-frame|직사각형 틀]]의 (4)를 씁니다. 원점에서 정의되지 않는 부분 $F$와 회전이 늘 $2$인 부분 $(-y, x)$로 나누면 (ii)가 바로 나오고, 틀로 계산해도 같은 답이 나옵니다. 원점이 $R$의 안쪽에 있거나 $R$ 밖에 있을 때, 둘레 적분에서 넓이의 두 배를 빼면 앞의 경우 $4\kappa$, 뒤의 경우 $0$이 남습니다. 원점이 $R$의 변 위에 있으면 둘레 적분이 정해지지 않습니다.

## 증명

:::idea
(1), (2)는 넓이 공식에 넣는다. (3)은 오각형의 둘레 꺾은선을 정사각형의 둘레와 삼각형의 둘레로 바꿔 쓰고, [[vortex-field-around-rectangles|직사각형을 도는 회오리 벡터장]]과 [[boundary-integral-of-curl-free-field|회전이 없는 곳에서의 경계 적분]]을 쓴다. (4)는 선적분의 선형성과 직사각형 틀의 (4)이다.
:::

:::proof
이 증명 안에서 벡터장 $G$와 $G$의 정의역 안의 곡선 $\sigma_{p,q}$에 대하여 $I_G(p, q) = \int_{\sigma_{p,q}} G$로 쓴다. 꺾은선을 따른 적분은 곡선열의 선적분의 정의에 의해 선분들을 따른 적분의 합이다. 다항식의 적분은 [[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]과 [[linearity-of-the-integral|적분의 선형성]]으로 구한다.

**1의 증명.** $[-1, 1]$의 모든 $x$에서 $x^2 \le 1$이고([[order-properties-of-reals|실수의 순서 성질]]), $f$, $g$는 연속미분가능하므로 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (1)의 (iii)에 의해 분할 $\{-1, 1\}$에 대해 조각마다 연속미분가능하다. 그래서 주어진 다섯 가지는 세로 단순 영역의 자료이다. 같은 항목의 (2)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &= \int_{-1}^{1} (1 - x^2)\,dx \\
&= 2 - \tfrac{2}{3} = \tfrac{4}{3}
\end{aligned}
$$
이고, [[area-as-line-integral|선적분으로 구하는 넓이]]의 (3)에 의해 $\int_\Gamma x\,dy = -\int_\Gamma y\,dx = \operatorname{vol}(K)$이다. $f(1) = g(1) = 1$, $f(-1) = g(-1) = 1$이므로 $\lambda_1 = \sigma_{(1,1),(1,1)}$과 $\lambda_{-1} = \sigma_{(-1,1),(-1,1)}$은 상수 곡선이다([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)).

**2의 증명.** $g$를 $[-1, 0]$으로 제한하면 $x$에서의 값이 $2 + x$이고 $[0, 1]$로 제한하면 $2 - x$이므로, $f$와 $g$는 분할 $\{-1, 0, 1\}$의 각 조각에서 일차함수이고 [[area-between-polygonal-graphs|꺾은선으로 둘러싸인 넓이]]의 (3)의 꼴이다. 예를 들어 $0 \le x \le 1$이면 $g(0) + (x - 0)(1 - 0)^{-1}(g(1) - g(0)) = 2 - x = g(x)$이다. $[-1, 1]$의 모든 $x$에서 $g(x) \ge 1 > -1 = f(x)$이다. 그 항목의 (3)에 의해 $(-1, 1, \{-1, 0, 1\}, f, g)$는 세로 단순 영역의 자료이고, 그 (3)의 꼭짓점은 $(a_0, a_1, a_2) = (-1, 0, 1)$로 두면 $v_i = (a_i, f(a_i))$($0 \le i \le 2$), $v_{3+j} = (a_{2-j}, g(a_{2-j}))$($0 \le j \le 2$), $v_6 = v_0$이라 위의 $v_0, \dots, v_6$과 같다. 그 (3)의 (ii)에 의해 $\operatorname{vol}(K)$는 $\tfrac{1}{2} \sum_{i=1}^{6} (x_{i-1} y_i - x_i y_{i-1})$이고, 여섯 항은 차례로
$$
\begin{aligned}
&(-1)(-1) - 0 \cdot (-1) = 1, \\
&0 \cdot (-1) - 1 \cdot (-1) = 1, \\
&1 \cdot 1 - 1 \cdot (-1) = 2, \\
&1 \cdot 2 - 0 \cdot 1 = 2, \\
&0 \cdot 1 - (-1) \cdot 2 = 2, \\
&(-1)(-1) - (-1) \cdot 1 = 2
\end{aligned}
$$
이라 합이 $10$이다. 같은 항목의 (2)에 의해 이 합은 $\int_\Pi -y\,dx + x\,dy$이다. 반복 적분 쪽은 세로 단순 영역과 가로 단순 영역의 (2)와 [[additivity-of-the-integral|적분의 구간 덧셈]]에 의해 $\int_{-1}^{0} (3 + x)\,dx + \int_0^1 (3 - x)\,dx = \tfrac{5}{2} + \tfrac{5}{2} = 5$이다.

**3의 증명.** $-1 \le 0 \le 1$이고 $-1 \le 0 \le g(0) = 2$이므로 $(0, 0) \in K$이다. $\Pi$의 여섯 선분의 점은 둘째 좌표가 $-1$이거나, 첫째 좌표가 $1$ 또는 $-1$이거나, $\sigma_{v_3, v_4}$, $\sigma_{v_4, v_5}$의 점이다. $\sigma_{v_3, v_4}(t) = (1 - t, 1 + t)$, $\sigma_{v_4, v_5}(t) = (-t, 2 - t)$이므로 뒤의 두 선분의 점은 둘째 좌표가 $1$ 이상이다. 어느 경우에도 $(0, 0)$이 아니므로 $\Pi$는 $U_0$ 안의 곡선열이고, [[chain-of-curves|곡선열]]의 (5)에 의해 $v_0$에서 $v_6 = v_0$으로 가는 닫힌 곡선열이다. 아래에서 $I = I_F$이다.

정사각형. $S = \{(x, y) : -1 \le x \le 1,\ -1 \le y \le 1\}$은 원점을 안쪽에 품으므로 [[vortex-field-around-rectangles|직사각형을 도는 회오리 벡터장]]의 (2)에 의해
$$
\begin{aligned}
4\kappa &= \int_{\Pi_S} F \\
&= I(v_0, v_2) + I(v_2, v_3) \\
&\quad + I(v_3, v_5) + I(v_5, v_0)
\end{aligned}
$$
이다. [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (5)를 $s = \tfrac{1}{2}$로 쓰면 $I(v_0, v_2) = I(v_0, v_1) + I(v_1, v_2)$이다($v_1 = \tfrac{1}{2}v_0 + \tfrac{1}{2}v_2$). 따라서
$$
\begin{aligned}
\int_\Pi F = 4\kappa + \bigl(&I(v_5, v_3) + I(v_3, v_4) \\
&+ I(v_4, v_5)\bigr)
\end{aligned}
$$
이다. 여기서 $-I(v_3, v_5) = I(v_5, v_3)$은 같은 항목의 (3)이다.

삼각형. 값이 $1$인 상수함수를 $f_1$이라 하면 $[-1, 1]$에서 $f_1 \le g$이고, (2)의 증명과 같이 $(-1, 1, \{-1, 0, 1\}, f_1, g)$는 꺾은선으로 둘러싸인 넓이의 (3)의 꼴인 세로 단순 영역의 자료이다. 그 영역 $K'$의 점은 둘째 좌표가 $1$ 이상이므로 $K' \subseteq U_0$이다. $K'$의 경계 곡선열을 $\Gamma'$라 하면 [[boundary-integral-of-curl-free-field|회전이 없는 곳에서의 경계 적분]]의 (4)에 의해 $\int_{\Gamma'} F = 0$이다. 꺾은선으로 둘러싸인 넓이의 (3)의 (i)를 $U = U_0$으로 쓰면 $\int_{\Gamma'} F$는 $(-1, 1)$, $(0, 1)$, $(1, 1)$, $(1, 1)$, $(0, 2)$, $(-1, 1)$, $(-1, 1)$을 차례로 잇는 꺾은선을 따른 적분과 같고, 그 적분은
$$
\begin{aligned}
&I(v_5, (0, 1)) + I((0, 1), v_3) \\
&+ I(v_3, v_3) + I(v_3, v_4) \\
&+ I(v_4, v_5) + I(v_5, v_5)
\end{aligned}
$$
이다. $\sigma_{v_3, v_3}$과 $\sigma_{v_5, v_5}$는 상수 곡선이라 [[properties-of-line-integrals|선적분의 성질]]의 (6)에 의해 적분이 $0$이고, 다시 매기기와 선적분의 (5)에 의해 $I(v_5, (0, 1)) + I((0, 1), v_3) = I(v_5, v_3)$이다. 그래서 위의 괄호 안은 $\int_{\Gamma'} F = 0$이고 $\int_\Pi F = 4\kappa$이다.

**4의 증명.** (i) $J(x, y) = (-y)e_1 + xe_2$로 정한 $J : \mathbb{R}^2 \to \mathbb{R}^2$는 성분 $-y$, $x$가 다항함수라 연속미분가능하고([[continuously-differentiable-map|연속미분가능한 사상]]의 (1), (2)), [[partial-derivative|편도함수와 방향 미분계수]]의 (6)에 의해 $\partial_1 J_2 = 1$, $\partial_2 J_1 = -1$이다. [[vortex-vector-field|회오리 벡터장]]의 (1)에 의해 $P$, $Q$는 $U_0$에서 연속미분가능하다. $\tilde{F}$의 성분은 $\tilde{F}_1 = P + J_1$, $\tilde{F}_2 = Q + J_2$(를 $U_0$으로 제한한 것)이고, 편도함수와 방향 미분계수의 (5)의 합의 규칙에 의해 그 편도함수는 $\partial_j \tilde{F}_1 = \partial_j P + \partial_j J_1$, $\partial_j \tilde{F}_2 = \partial_j Q + \partial_j J_2$로 있으며 연속함수의 합이라 연속이다. 연속미분가능한 사상의 (1), (2)에 의해 $\tilde{F}$는 연속미분가능한 사상이다. 회오리 벡터장의 (2)에 의해 $\partial_1 Q = \partial_2 P$이므로
$$
\begin{aligned}
&\partial_1 \tilde{F}_2 - \partial_2 \tilde{F}_1 \\
&= (\partial_1 Q + 1) - (\partial_2 P - 1) = 2
\end{aligned}
$$
이다. 이 값이 $0$이 아니므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (2)의 (iii)에 의해 $\tilde{F}$는 회전이 없지 않다.

(ii) 두 경우 모두 [[vortex-field-around-rectangles|직사각형을 도는 회오리 벡터장]]의 (1), (2)에 의해 $\Pi_R$는 $U_0$ 안의 곡선열이고, $\int_{\Pi_R} F$는 앞의 경우 $4\kappa$, 뒤의 경우 $0$이다. $J$를 $U_0$으로 제한한 것을 $J|_{U_0}$이라 하면 $\tilde{F} = F + J|_{U_0}$이므로 [[properties-of-line-integrals|선적분의 성질]]의 (1)과 (2)의 (ii), (iii)에 의해 $\int_{\Pi_R} \tilde{F} = \int_{\Pi_R} F + \int_{\Pi_R} J$이다. $\int_{\Pi_R} J = \int_{\Pi_R} -y\,dx + x\,dy$이고, [[area-between-polygonal-graphs|꺾은선으로 둘러싸인 넓이]]의 (2)를 꼭짓점 $(a, c)$, $(b, c)$, $(b, d)$, $(a, d)$, $(a, c)$에 쓰면
$$
\begin{aligned}
&(ac - bc) + (bd - bc) \\
&\quad + (bd - ad) + (ac - ad) \\
&= 2(b - a)(d - c)
\end{aligned}
$$
이다.

(iii) $a < -e < e < b$, $c < -e < e < d$이므로 $E = R$, $E'$로 [[rectangular-frame|직사각형 틀]]의 틀 $W$를 만들 수 있고, $(0, 0)$은 틀의 $O$의 원소라 $W \subseteq U_0$이다. $\Pi_{E'}$이 꼭짓점 $(-e, -e)$, $(e, -e)$, $(e, e)$, $(-e, e)$, $(-e, -e)$를 잇는 꺾은선이므로 $\Pi_{E'} = \Sigma_e$이다. 직사각형 틀의 (4)를 $U = U_0$, $G = \tilde{F}$로 쓰면 오른쪽은 $\sum_{i=1}^{4} \int_{K_i} 2$이고, [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $2\sum_{i=1}^{4} \operatorname{vol}(K_i)$이다. 세로 단순 영역과 가로 단순 영역의 (2)에 의해 직사각형의 부피는 두 변의 길이의 곱이므로
$$
\begin{aligned}
&\sum_{i=1}^{4} \operatorname{vol}(K_i) \\
&= (-e - a)(d - c) + (b - e)(d - c) \\
&\quad + 2e(-e - c) + 2e(d - e) \\
&= (b - a - 2e)(d - c) \\
&\quad + 2e(d - c - 2e) \\
&= (b - a)(d - c) - 4e^2
\end{aligned}
$$
이다. 한편 $-e < 0 < e$이므로 (ii)를 $E'$에 쓰면 $\int_{\Sigma_e} \tilde{F} = 4\kappa + 2(2e)(2e) = 4\kappa + 8e^2$이고, (ii)의 $\int_{\Pi_R} \tilde{F}$에서 이것을 빼면 $2(b - a)(d - c) - 8e^2$으로 같다.
:::

## 예시와 반례

:::example[오각형의 여섯 변을 하나씩]
(3)을 선분마다 직접 계산해 봅시다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (2)로 피적분함수를 쓰면

- $\sigma_{v_0, v_1}(t) = (t - 1, -1)$에서 $P(t - 1, -1) \cdot 1 = (1 + (t - 1)^2)^{-1}$,
- $\sigma_{v_1, v_2}(t) = (t, -1)$에서 $(1 + t^2)^{-1}$,
- $\sigma_{v_3, v_4}(t) = (1 - t, 1 + t)$에서 $-P + Q = (x + y)(x^2 + y^2)^{-1} = 2(2 + 2t^2)^{-1} = (1 + t^2)^{-1}$,
- $\sigma_{v_4, v_5}(t) = (-t, 2 - t)$에서 $-P - Q = (y - x)(x^2 + y^2)^{-1} = (1 + (t - 1)^2)^{-1}$

입니다. [[change-of-variables|치환적분]]의 (3)으로 옮기면 이 넷은 $\int_{-1}^{0} (1 + u^2)^{-1}\,du$이거나 $\int_0^1 (1 + u^2)^{-1}\,du$이고, $m = -1$, $k = 0$인 일차 치환과 [[oriented-integral|방향 있는 적분]]의 약속에 의해 $\int_0^1 (1 + (-u)^2)^{-1}\,du = \int_{-1}^{0} (1 + u^2)^{-1}\,du$라 둘은 같으며 [[additivity-of-the-integral|적분의 구간 덧셈]]에 의해 합이 $\kappa$이므로 각각 $\tfrac{1}{2}\kappa$입니다. 남은 두 세로 변 $\sigma_{v_2, v_3}$, $\sigma_{v_5, v_0}$은 [[vortex-vector-field|회오리 벡터장]]의 (3)($a = 1$)의 두 변이라 각각 $\kappa$입니다. 합은 $4 \cdot \tfrac{1}{2}\kappa + 2\kappa = 4\kappa$로 (3)과 같습니다.
:::

## 확인 질문

:::check[(2)에서 꼭짓점 $v_1 = (0, -1)$을 빼고 $(-1, -1)$, $(1, -1)$, $(1, 1)$, $(0, 2)$, $(-1, 1)$, $(-1, -1)$을 잇는 꺾은선으로 $\tfrac{1}{2}\sum (x_{i-1}y_i - x_iy_{i-1})$을 계산하면?]
처음 두 항 $1 + 1$이 $(-1)(-1) - 1 \cdot (-1) = 2$ 한 항으로 바뀌고 나머지는 같으므로 합은 여전히 $10$이고 넓이는 $5$입니다. 선분 위의 점 $v_1$에서 꺾이지 않으므로 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (5)에 의해 적분도 같습니다.
:::

:::check[(4)의 $\tilde{F}$에는 $U_0$에서 퍼텐셜이 있는가?]
없습니다. (4)의 (i)에 의해 $\tilde{F}$는 모든 점에서 $\partial_1 \tilde{F}_2 - \partial_2 \tilde{F}_1 = 2 \ne 0$이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (5)에 의해 퍼텐셜이 없습니다. (ii)에서 $(0, 0) \notin R$인 직사각형, 예를 들어 $\{(x, y) : 1 \le x \le 2,\ 1 \le y \le 2\}$의 둘레 꺾은선은 $U_0$ 안의 닫힌 곡선열이고 그것을 따른 적분이 $2 \ne 0$이므로, [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (ii)도 같은 결론을 줍니다.
:::
