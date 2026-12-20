---
title: 가우스 곡률의 예
title_en: Examples of Gaussian Curvature
aliases: [그래프의 가우스 곡률, 포물면, 원숭이 안장, 원뿔의 곡률, 유사구, Gaussian curvature of a graph, paraboloid, monkey saddle, pseudosphere]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "함수 h 의 그래프 매개화의 가우스 곡률과 평균 곡률을 h 의 일계·이계 편도함수로 나타내고, 이것으로 포물면 z = x² + y²(가우스 곡률이 늘 양수이고 배꼽점은 꼭짓점뿐)과 원숭이 안장 z = x³ − 3xy²(원점 밖에서 가우스 곡률이 음수)을 계산한다. 회전면의 곡률로 원뿔(가우스 곡률이 0 이지만 평면점이 없다)과 유사구(가우스 곡률이 늘 −1)를 계산한다."
requires: [real-number-arithmetic, hyperbolic-cosine-and-sine, regular-curve, signed-curvature, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, first-fundamental-form, second-fundamental-form, principal-curvatures, gauss-and-mean-curvature, curvatures-under-change-of-parameters-and-rigid-motion, gauss-curvature-and-local-shape, curvatures-of-surface-of-revolution]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Example 8, p.51–52; Definition (parabolic point), p.50; 2.2 Exercises, 연습문제 6, p.54; 2.3 Exercises, 연습문제 1, 2(c), p.64; 3.1 Exercises, 연습문제 8, p.90"
    checked: original
    note: "Example 8(p.51–52)은 견인선(tractrix)을 x축 둘레로 돌린 유사구 x(u, v) = (u − tanh u, sech u cos v, sech u sin v)(u > 0)에서 k₁ = −1/sinh u, k₂ = sinh u, K = −1 을 얻는다. (5)의 회전면은 이것과 같은 생성 곡선을 z축 둘레로 돌린 꼴이고, 주곡률 −1/sinh t, sinh t 는 출처의 것과 같다. 연습문제 2.2.6(p.54)은 유사구의 두 기본 형식을 계산해 Example 8 의 주곡률과 가우스 곡률을 확인하라 한다. (5)의 증명이 그 계산이다. 2.3 절의 연습문제 1 과 2(c)(p.64)는 원뿔 x(u, v) = (u cos v, u sin v, u) 와 (u cos v, u sin v, cu) 의 크리스토펠 기호를 구하라 한다. 3.1 절의 연습문제 8(p.90)은 포물면 x(u, v) = (u cos v, u sin v, u²) 의 K 를 직접 구하고 전곡률을 계산하라 한다. (2)의 포물면은 같은 상을 그래프로 매개화한 것이다. 반례 '가우스 곡률이 0 이라고 평면점은 아니다'는 출처 p.50 의 Definition 이 K = 0 이지만 평면점이 아닌 점을 parabolic point 라 따로 부르는 것과 같은 구별이다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, B Principal curvatures, p.92, surfaces-curvature.tex:106–110; 11 Curves in a surface, 11.7 Exercise 와 그 뒤의 문단, p.100–101, surfaces-curvature.tex:591–627; 11.11 Exercise, p.101, surfaces-curvature.tex:657–661"
    checked: original
    note: "출처는 접평면–법선 좌표에서 곡면을 그래프 z = f(x, y) 로 나타내면 주곡률이 f 의 헤세 행렬의 고윳값이라고 적는다(:106–110). (1)은 접평면이 수평이 아닌 점까지 그래프의 곡률을 일계·이계 편도함수로 나타낸 것이다. 11.7 Exercise 는 x축 둘레의 회전면에서 위선 방향과 경선 방향의 주곡률이 |x′|/y 와 −y″/|x′| 임을 보이고, (c)에서 가우스 곡률이 −1 인 것은 y″ = y 일 때라고 보이라 한다. 그 뒤 문단은 y = e^{−s} 인 경우의 생성 곡선을 견인선, 회전면을 유사구라 부르고 가우스 곡률이 늘 −1 이라고 적는다(:626–627). (5)의 생성 곡선을 속력이 1 이 되게 다시 매기면 회전축까지의 거리가 e^{−s} 가 된다. 11.11 Exercise 는 가우스 곡률이 0 인 회전면의 생성 그래프가 일차함수임을 보이라 한다. (4)의 원뿔은 생성 곡선이 선분인 경우이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 그래프 매개화는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)의 것이다. 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$, 배꼽점, 평면점은 [[principal-curvatures|주곡률과 주방향]], 가우스 곡률 $K_{\mathbf{x}}$와 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다. 회전면 $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$은 [[surface-of-revolution|회전면]]의 것이고, $k_\alpha$와 $\lambda_\alpha$는 [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 것이다. $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.

1. (그래프의 곡률) $W$가 $\mathbb{R}^2$의 열린집합이고 $h : W \to \mathbb{R}$가 $2$번 연속미분가능하며 $\mathbf{x}$가 $h$의 그래프 매개화라 하자. $p \in W$에서
   $$
   \begin{gathered}
   h_1 = \partial_1 h(p), \quad h_2 = \partial_2 h(p), \\
   a = \partial_1 \partial_1 h(p), \\
   b = \partial_2 \partial_1 h(p), \\
   c = \partial_2 \partial_2 h(p), \\
   m = \sqrt{1 + h_1^2 + h_2^2}
   \end{gathered}
   $$
   로 두면
   $$
   \begin{aligned}
   K_{\mathbf{x}}(p) &= \frac{ac - b^2}{m^4}, \\
   H_{\mathbf{x}}(p) &= \frac{1}{2m^3}\bigl((1 + h_2^2)a \\
   &\qquad - 2h_1h_2 b \\
   &\qquad + (1 + h_1^2)c\bigr)
   \end{aligned}
   $$
   이다.
2. (포물면) $h(p) = p_1^2 + p_2^2$의 그래프 매개화 $\mathbf{y} : \mathbb{R}^2 \to \mathbb{R}^3$에서 $\rho = \lVert p \rVert$로 두면
   $$
   \begin{aligned}
   K_{\mathbf{y}}(p) &= \frac{4}{(1 + 4\rho^2)^2}, \\
   H_{\mathbf{y}}(p) &= \frac{2(1 + 2\rho^2)}{(1 + 4\rho^2)^{3/2}}, \\
   H_{\mathbf{y}}(p)^2 - K_{\mathbf{y}}(p) &= \frac{16\rho^4}{(1 + 4\rho^2)^3}
   \end{aligned}
   $$
   이다. 따라서 모든 점에서 $K_{\mathbf{y}}(p) > 0$이고, $\mathbf{y}$의 배꼽점은 $0_{\mathbb{R}^2}$ 하나뿐이다.
3. (원숭이 안장) $h(p) = p_1^3 - 3p_1p_2^2$의 그래프 매개화 $\mathbf{y} : \mathbb{R}^2 \to \mathbb{R}^3$에서 $\rho = \lVert p \rVert$로 두면
   $$
   K_{\mathbf{y}}(p) = -\frac{36\rho^2}{(1 + 9\rho^4)^2}
   $$
   이다. 따라서 $p \ne 0_{\mathbb{R}^2}$이면 $K_{\mathbf{y}}(p) < 0$이고, $K_{\mathbf{y}}(0_{\mathbb{R}^2}) = 0$이다.
4. (원뿔) $I = \{t \in \mathbb{R} : t > 0\}$ 위의 $\alpha(t) = (t,\ t)$의 회전면 $\mathbf{x} = \mathbf{x}_\alpha$, 곧 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ p_1)$($p_1 > 0$)에서 모든 $p \in U_I$에 대하여
   $$
   \begin{gathered}
   k_{\mathbf{x},1}(p) = 0, \quad k_{\mathbf{x},2}(p) = \frac{1}{\sqrt{2}\,p_1}, \\
   K_{\mathbf{x}}(p) = 0, \quad H_{\mathbf{x}}(p) = \frac{1}{2\sqrt{2}\,p_1}
   \end{gathered}
   $$
   이다. 따라서 가우스 곡률은 모든 점에서 $0$이지만 평면점은 없다.
5. (유사구) $I = \{t \in \mathbb{R} : t > 0\}$ 위의
   $$
   \alpha(t) = \Bigl(\frac{1}{\cosh t},\ t - \frac{\sinh t}{\cosh t}\Bigr)
   $$
   는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $\alpha_1(t) > 0$이며 $\lVert \alpha'(t) \rVert = \sinh t/\cosh t$이다. 그 회전면 $\mathbf{x} = \mathbf{x}_\alpha$에서 모든 $p \in U_I$에 대하여 $s = \sinh p_1$로 두면
   $$
   \begin{gathered}
   k_\alpha(p_1) = -\frac{1}{s}, \quad \lambda_\alpha(p_1) = s, \\
   K_{\mathbf{x}}(p) = -1, \\
   H_{\mathbf{x}}(p) = \frac{1}{2}\Bigl(s - \frac{1}{s}\Bigr)
   \end{gathered}
   $$
   이고, $k_{\mathbf{x},1}(p) = -1/s$, $k_{\mathbf{x},2}(p) = s$이다. 이 $\mathbf{x}$를 **유사구**(pseudosphere)라 한다. 유사구에는 배꼽점도 평면점도 없다.
:::

:::english
1. For the graph parametrization of a twice continuously differentiable $h$, with $h_1, h_2$ the first partials, $a, b, c$ the second partials and $m = \sqrt{1 + h_1^2 + h_2^2}$, we have $K = (ac - b^2)/m^4$ and $H = ((1 + h_2^2)a - 2h_1h_2b + (1 + h_1^2)c)/(2m^3)$.
2. The paraboloid $z = x^2 + y^2$ has $K = 4/(1 + 4\rho^2)^2 > 0$ and $H^2 - K = 16\rho^4/(1 + 4\rho^2)^3$, so its only umbilic point is the vertex.
3. The monkey saddle $z = x^3 - 3xy^2$ has $K = -36\rho^2/(1 + 9\rho^4)^2$, negative away from the origin.
4. The cone obtained by rotating $\alpha(t) = (t, t)$, $t > 0$, has $K = 0$ and $H = 1/(2\sqrt{2}p_1)$, so it has no planar points.
5. The pseudosphere obtained by rotating $\alpha(t) = (1/\cosh t, t - \sinh t/\cosh t)$, $t > 0$, has principal curvatures $-1/\sinh p_1$ and $\sinh p_1$, so $K = -1$ everywhere.
:::

## 직관

가우스 곡률과 평균 곡률의 (6)이 다룬 곡면들은 가우스 곡률이 상수이거나(평면, 구면, 원기둥) 부호가 한 가지였습니다. 여기서는 곡률이 점마다 달라지는 곡면을 봅니다.

포물면은 꼭짓점에서 가장 많이 휘고, 꼭짓점에서 멀어질수록 가우스 곡률이 $0$에 다가갑니다. 꼭짓점에서는 모든 방향으로 똑같이 휘지만(배꼽점), 다른 점에서는 꼭짓점을 향하는 방향보다 그에 수직인 방향으로 더 휩니다. 원숭이 안장은 보통 안장이 내려가는 골짜기 둘 대신 셋을 가진 곡면이고, 원점 밖에서는 보통의 안장처럼 가우스 곡률이 음수입니다.

원뿔은 종이를 말아 만들 수 있어서 한 방향(꼭짓점을 지나는 직선 방향)으로는 휘지 않습니다. 그래서 가우스 곡률이 $0$이지만, 둘레 방향으로는 휘므로 평면점은 아닙니다. 원기둥과 같은 경우입니다. 유사구는 구면과 반대로 모든 점에서 가우스 곡률이 $-1$인 곡면입니다.

## 증명

:::idea
(1)은 그래프의 두 기본 형식을 가우스 곡률과 평균 곡률의 (2)의 식에 넣는다. (2), (3)은 (1)에 편도함수를 넣는다. (4), (5)는 생성 곡선의 부호 곡률과 $\lambda_\alpha$를 구해 회전면의 곡률의 (2)와 (3)에 넣는다.
:::

:::proof
**(1)** [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 $\partial_1 \mathbf{x}(p) = (1, 0, h_1)$, $\partial_2 \mathbf{x}(p) = (0, 1, h_2)$이므로 [[first-fundamental-form|제1 기본 형식]]의 정의에 의해
$$
\begin{gathered}
E = 1 + h_1^2, \quad F = h_1 h_2, \\
G = 1 + h_2^2
\end{gathered}
$$
이고 $EG - F^2 = 1 + h_1^2 + h_2^2 = m^2$이다. [[second-fundamental-form|제2 기본 형식]]의 (7)의 (i)에 의해 $L = a/m$, $M = b/m$, $N = c/m$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (2)에 넣으면
$$
\begin{aligned}
K &= \frac{(ac - b^2)/m^2}{m^2} \\
&= \frac{ac - b^2}{m^4}, \\
H &= \frac{EN - 2FM + GL}{2m^2} \\
&= \frac{1}{2m^3}\bigl((1 + h_1^2)c \\
&\qquad - 2h_1h_2b + (1 + h_2^2)a\bigr)
\end{aligned}
$$
이고, 이것이 (1)의 식이다.

**(2)** $h_1 = 2p_1$, $h_2 = 2p_2$, $a = c = 2$, $b = 0$이고 $m^2 = 1 + 4\rho^2$이다. (1)에 의해 $K = 4/m^4 = 4/(1 + 4\rho^2)^2$이고
$$
\begin{aligned}
H &= \frac{2(1 + 4p_2^2) + 2(1 + 4p_1^2)}{2m^3} \\
&= \frac{2 + 4\rho^2}{m^3} = \frac{2(1 + 2\rho^2)}{(1 + 4\rho^2)^{3/2}}
\end{aligned}
$$
이다. $H^2 - K$의 두 항의 분모를 $(1 + 4\rho^2)^3$으로 맞추면 분자는
$$
\begin{aligned}
&4(1 + 2\rho^2)^2 - 4(1 + 4\rho^2) \\
&\quad = 4 + 16\rho^2 + 16\rho^4 - 4 - 16\rho^2 \\
&\quad = 16\rho^4
\end{aligned}
$$
이므로 (2)의 셋째 식이 나온다. 분자 $4$와 분모가 양수이므로 $K > 0$이다. [[principal-curvatures|주곡률과 주방향]]의 정의에 의해 $p$가 배꼽점인 것은 정확히 $k_1 = k_2$일 때이고, 가우스 곡률과 평균 곡률의 (3)에 의해 $H^2 - K = \tfrac{1}{4}(k_2 - k_1)^2$이므로 이것은 정확히 $H^2 - K = 0$, 곧 $\rho^4 = 0$, 곧 $p = 0_{\mathbb{R}^2}$일 때이다.

**(3)** $h_1 = 3p_1^2 - 3p_2^2$, $h_2 = -6p_1p_2$, $a = 6p_1$, $b = -6p_2$, $c = -6p_1$이다. 따라서
$$
\begin{aligned}
h_1^2 + h_2^2 &= 9(p_1^2 - p_2^2)^2 \\
&\quad + 36p_1^2p_2^2 \\
&= 9(p_1^2 + p_2^2)^2 = 9\rho^4, \\
ac - b^2 &= -36p_1^2 - 36p_2^2 \\
&= -36\rho^2
\end{aligned}
$$
이고 $m^4 = (1 + 9\rho^4)^2$이다. (1)에 의해 식이 나온다. $p \ne 0_{\mathbb{R}^2}$이면 $\rho^2 > 0$이므로 $K_{\mathbf{y}}(p) < 0$이고, $p = 0_{\mathbb{R}^2}$이면 $\rho = 0$이어서 $K_{\mathbf{y}}(p) = 0$이다.

**(4)** $\alpha'(t) = (1, 1)$, $\alpha''(t) = (0, 0)$이므로 $\alpha$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, $\alpha_1(t) = t > 0$이다. $\lVert \alpha'(t) \rVert = \sqrt{2}$이고, [[signed-curvature|부호 곡률]]의 정의에 의해 $k_\alpha(t) = (1 \cdot 0 - 1 \cdot 0)/2^{3/2} = 0$이며, $\lambda_\alpha(t) = 1/(t\sqrt{2})$이다. $k_\alpha \le \lambda_\alpha$이므로 [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 (2)의 (i)과 (3)에 의해 주곡률의 식과 $K = 0 \cdot \lambda_\alpha = 0$, $H = \tfrac{1}{2}\lambda_\alpha$가 나온다. $k_{\mathbf{x},2}(p) \ne 0$이므로 $p$는 평면점이 아니다.

**(5)** 아래에서 $C = \cosh t$, $S = \sinh t$로 쓴다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)에 의해 $C \ge 1 > 0$이고, (3)의 (ii)에 의해 $t > 0$이면 $S > 0$이다. 같은 항목의 (4)의 $C' = S$, $S' = C$와 몫의 미분법에 의해 $\alpha$는 모든 $k$에서 $k$번 연속미분가능하고, (2)의 $C^2 - S^2 = 1$을 쓰면
$$
\begin{aligned}
\alpha_1' &= -\frac{S}{C^2}, \\
\alpha_2' &= 1 - \frac{C^2 - S^2}{C^2} = \frac{S^2}{C^2}, \\
\alpha_1'' &= -\frac{C^2 - 2S^2}{C^3}, \quad \alpha_2'' = \frac{2S}{C^3}
\end{aligned}
$$
이다. 여기서 $\alpha_1''$은 $(-S C^{-2})' = -C \cdot C^{-2} + 2S^2C^{-3}$이고, $\alpha_2''$는 $(S^2C^{-2})' = 2SC \cdot C^{-2} - 2S^3C^{-3} = 2S(C^2 - S^2)C^{-3}$이다. $\alpha_1(t) = 1/C > 0$이다.
$$
\lVert \alpha' \rVert^2 = \frac{S^2}{C^4}(1 + S^2) = \frac{S^2}{C^2}
$$
이고 $S/C > 0$이므로 $\lVert \alpha' \rVert = S/C \ne 0$이어서 $\alpha$는 정칙 곡선이다. 부호 곡률의 정의의 분자는
$$
\begin{aligned}
&\alpha_1'\alpha_2'' - \alpha_2'\alpha_1'' \\
&\quad = -\frac{2S^2}{C^5} + \frac{S^2(C^2 - 2S^2)}{C^5} \\
&\quad = \frac{S^2(C^2 - 2S^2 - 2)}{C^5} \\
&\quad = -\frac{S^2 C^2}{C^5}
\end{aligned}
$$
이다(마지막 등호는 $C^2 - 2S^2 - 2 = -(1 + S^2) = -C^2$). 따라서
$$
\begin{aligned}
k_\alpha &= -\frac{S^2}{C^3} \cdot \frac{C^3}{S^3} = -\frac{1}{S}, \\
\lambda_\alpha &= \frac{S^2/C^2}{(1/C)(S/C)} = S
\end{aligned}
$$
이다. $-1/S < 0 < S$이므로 회전면의 곡률의 (2)의 (i)과 (3)에 의해 주곡률의 식, $K = (-1/S)S = -1$, $H = \tfrac{1}{2}(S - 1/S)$가 나온다. 두 주곡률이 다르므로 배꼽점이 없고, $K \ne 0$이므로 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (4)의 (iv)에 의해 평면점도 없다.
:::

## 예시와 반례

:::example[포물면의 꼭짓점과 반지름 1/2 인 원 위]
(2)의 포물면에서 꼭짓점 $p = 0_{\mathbb{R}^2}$은 $K = 4$, $H = 2$이고 두 주곡률은 모두 $2$입니다. $\rho = 1/2$인 점에서는 $1 + 4\rho^2 = 2$이므로 $K = 4/4 = 1$, $H = 2 \cdot \tfrac{3}{2}/2^{3/2} = 3/(2\sqrt{2})$이고, $H^2 - K = 9/8 - 1 = 1/8$이어서 주곡률은 $H \mp \sqrt{1/8}$, 곧 $1/\sqrt{2}$과 $\sqrt{2}$입니다. 두 수의 곱이 $1 = K$입니다. 꼭짓점에서 반지름 $1/2$만큼 떨어지면 가우스 곡률이 $4$에서 $1$로 줄어듭니다.
:::

:::example[원숭이 안장의 점 (1, 0)]
(3)의 원숭이 안장에서 $p = (1, 0)$이면 $\rho = 1$이고 $K = -36/100 = -9/25$입니다. (1)의 평균 곡률의 식에는 $h_1 = 3$, $h_2 = 0$, $a = 6$, $b = 0$, $c = -6$, $m = \sqrt{10}$을 넣어
$$
H = \frac{6 - 10 \cdot 6}{2 \cdot 10^{3/2}} = -\frac{27}{10\sqrt{10}}
$$
을 얻습니다. 원점에서는 $K = 0$이고 [[gauss-curvature-and-local-shape|가우스 곡률의 부호와 접평면 근처의 모양]]의 반례 '원점이 평면점인 두 그래프'가 본 것처럼 원점은 평면점입니다.
:::

:::counterexample[가우스 곡률이 0 이라고 평면점은 아니다]
(4)의 원뿔은 모든 점에서 가우스 곡률이 $0$이지만 둘레 방향의 주곡률 $1/(\sqrt{2}\,p_1)$은 $0$이 아니므로 평면점이 하나도 없습니다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (4)의 (iii), (iv)대로, $K = 0$은 주곡률 하나가 $0$이라는 것이고, 평면점이려면 평균 곡률도 $0$이어야 합니다. 또 $p_1$이 $0$에 다가가면 평균 곡률은 한없이 커집니다. 꼭짓점 $p_1 = 0$은 $U_I$에 들지 않습니다.
:::

## 확인 질문

:::check[(5)의 유사구를 $\mathbb{R}^3$에서 $2$배로 늘이면 가우스 곡률은 얼마인가?]
[[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (5)의 (iii)에 의해 $2\mathbf{x}$의 가우스 곡률은 $2^{-2} \cdot (-1) = -1/4$입니다. 가우스 곡률이 상수 $-1$인 것은 크기를 정한 유사구의 성질이고, 늘이면 다른 음의 상수가 됩니다.
:::

:::check[(2)의 포물면에서 가우스 곡률이 $1/4$보다 작은 점은 어디인가?]
$4/(1 + 4\rho^2)^2 < 1/4$은 $(1 + 4\rho^2)^2 > 16$, 곧 $1 + 4\rho^2 > 4$, 곧 $\rho^2 > 3/4$일 때입니다. 따라서 원점에서의 거리가 $\sqrt{3}/2$보다 큰 점들입니다.
:::
