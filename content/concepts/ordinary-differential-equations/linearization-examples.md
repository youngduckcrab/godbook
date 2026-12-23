---
title: 선형화의 예와 선형화가 정하지 못하는 예
title_en: Linearization in Examples, and Where It Does Not Decide
aliases: [선형화가 중심형인 평형점의 예, 선형화가 같은 방정식, 행렬식이 0인 평형점의 예, center problem, equal linearizations, "x' = y, y' = -x + x^2", "x' = mu x^3"]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34C05"]
level: undergrad
proof: full
summary: "선형화로 안정성이 정해지는 평형점과 정해지지 않는 평형점을 구체적인 방정식에서 본다. 선형화가 중심형인 평형점과 야코비 행렬의 행렬식이 0 인 평형점에서는, 선형화가 똑같은 세 방정식의 평형점이 하나는 점근 안정, 하나는 안정이지만 점근 안정이 아니고, 하나는 불안정일 수 있음을 증명한다. 불안정인 쪽에는 유한한 시각에 끝나는 해가 있다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, interval, continuity-of-sum-and-product, differentiable-implies-continuous, derivative-rules, chain-rule, exponential-function, real-power, real-function-space, norm-in-inner-product-space, open-set-in-metric-space, matrix, matrix-vector-product, trace, determinant, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, continuously-differentiable-maps-are-locally-lipschitz, vector-fields-and-forms, maximal-solution, equilibrium-and-stability, autonomous-scalar-equation, stability-examples, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, derivative-along-solutions, lyapunov-stability-theorem, lasalle-invariance-principle, lyapunov-function-examples, linearization-at-an-equilibrium, instability-by-linearization, planar-equilibrium-types]
sources:
  - ref: lebl-diffyqs
    loc: "8.1.1 소절 Autonomous systems and phase plane analysis, Example 8.1.1 (p.352); 8.1.2 소절 Linearization, Example 8.1.2 (p.354); 8.1.3 소절 Exercises, Exercise 8.1.5, 8.1.6 (p.356); 8.2.1 소절 Isolated critical points and almost linear systems (p.357); 8.2.3 소절 The trouble with centers, Example 8.2.3 (pp.359–360); 8.2.4 소절 Conservative equations, Example 8.2.4 (p.362); 8.2.5 소절 Exercises, Exercise 8.2.3, 8.2.5, 8.2.103 (p.363)"
    checked: original
    note: "(1)의 방정식은 출처가 Example 8.1.1, 8.1.2, 8.2.4 에서 되풀이해 쓰는 x′ = y, y′ = −x + x² 이다. 출처는 두 평형점의 선형화를 구하고, 궤적이 y²/2 + x²/2 − x³/3 = C 를 만족한다는 것과 그 그림으로 (0, 0)이 stable center 이고 (1, 0)이 saddle 이라고 말한다. 이 항목은 같은 식을 랴푸노프 함수로 써서 안정임을 증명한다. 8.2.3 소절은 선형화가 center 이면 야코비 행렬의 고윳값만으로 안정성을 정할 수 없다고 설명하고 Example 8.2.3 에서 x′ = y, y′ = −x + y³ 을 보기로 든다. Exercise 8.2.5 는 이 방정식에서 원점까지의 거리가 늘어난다는 것을 보이라고 한다. 예시 '도는 항에 밀어내는 항을 더한 방정식'은 이 방정식과 같은 종류이다. Exercise 8.2.103 은 x″ + x³ = 0 의 평형점을 묻는다. 반례 '선형화의 원점은 불안정이고 자신의 원점은 안정인 방정식'은 좌표의 순서를 바꾸면 이 방정식이다. 출처 p.357 은 야코비 행렬이 가역이 아니면 almost linear 라고 부르지 않는다. Exercise 8.1.5, 8.1.6 은 야코비 행렬이 영행렬인 평형점에서 선형화가 도움이 되는지 묻고, Exercise 8.2.3 은 x′ = −x², y′ = −y² 의 평형점을 분류하라고 한다. (4)와 같은 종류의 물음이다."
  - ref: teschl-ode-dynamical-systems
    loc: "6.5절 Stability of fixed points, 식 (6.30)과 그 앞의 문장 (p.199); 6.7절 Newton's equation in one dimension, Problem 6.23 (p.206); 9.2절 Stable and unstable manifolds, Problem 9.8, 9.9 (p.261); 12.3절 Stable and unstable manifolds, Problem 12.1 (p.322)"
    checked: original
    note: "(1)의 V 는 Problem 6.23 의 퍼텐셜 U(x) = x²/2 − x³/3 에 운동 에너지를 더한 것이고, Problem 9.8 은 그 방정식의 평형점의 안정성을 선형화로 정하라고 한다. (2)는 식 (6.30) ẋ = μx³ 의 예이다. 출처는 μ < 0 이면 점근 안정, μ ≤ 0 이면 안정, μ > 0 이면 불안정이라고 적고 증명은 적지 않으며, 선형화한 방정식에서는 비선형 방정식의 안정성을 읽을 수 없다는 보기로 든다. 이 항목은 해의 식까지 구한다. (3)의 방정식은 Problem 12.1 의 방정식에서 그 문제의 μ 를 0 으로 놓고 삼차항의 두 계수를 같게 놓은 것이다. 그 문제는 극좌표를 쓰라고 하고, 이 항목은 회전과 길이의 곱으로 해를 적는다. (4)의 (i)은 Problem 9.9 의 ẋ = −x, ẏ = y² 에서 두 좌표를 바꾼 방정식이다. 그 문제는 안정성이 아니라 불변인 곡선을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 안정, 점근 안정, 불안정, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다"는 말, 그리고 한 변수 자율 방정식 $y' = g(y)$와 그 최대 해 $u_{y_0} : I_{y_0} \to \mathbb{R}$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다. 선형화는 [[linearization-at-an-equilibrium|평형점에서의 선형화]], 안장형 평형점과 "선형화가 중심형"은 [[planar-equilibrium-types|평면의 평형점의 종류]]의 것이고, 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다. 노름은 $\mathbb{R}^2$의 유클리드 노름이다. $2 \times 2$ 행렬의 성분은 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$의 순서로 적는다. (1), (3), (4)에서 $U = \mathbb{R}^2$이고, $f$는 모두 평형점과 점근 안정의 가정을 만족하며 연속미분가능하다. (2), (3)에서 $\mu$는 실수이고 $\mu = 0$이어도 된다.

1. (두 평형점) $f(x) = (x_2,\ -x_1 + x_1^2)$이라 하자.
   - (i) $x' = f(x)$의 평형점은 $(0, 0)$과 $(1, 0)$뿐이다. $(1, 0)$은 안장형이고 불안정이다. $(0, 0)$에서의 선형화는 중심형이다.
   - (ii) $x \in \mathbb{R}^2$에서의 값이
     $$
     V(x) = \frac{x_1^2 + x_2^2}{2} - \frac{x_1^3}{3}
     $$
     인 함수 $V$는 $\mathbb{R}^2$에서 $x' = f(x)$의 제일적분이고, $x_1 < 3/2$이고 $x \ne 0$인 모든 $x$에서 $0 < V(x)$이다.
   - (iii) $(0, 0)$은 안정이지만 점근 안정이 아니다.
2. (한 변수의 세제곱) $J = \mathbb{R}$이고 모든 실수 $y$에서 $g(y) = \mu y^3$이라 하자. $0$은 $y' = g(y)$의 평형점이고, 그 선형화의 $1 \times 1$ 행렬은 $\mu$와 상관없이 영행렬이다. 모든 실수 $y_0$에서 $I_{y_0} = \{t \in \mathbb{R} : 2\mu y_0^2t < 1\}$이고 모든 $t \in I_{y_0}$에서
   $$
   u_{y_0}(t) = \frac{y_0}{\sqrt{1 - 2\mu y_0^2t}}
   $$
   이다. $\mu < 0$이면 $0$은 점근 안정이고, $\mu = 0$이면 안정이지만 점근 안정이 아니며, $0 < \mu$이면 불안정이다.
3. (선형화가 중심형인 방정식들) 모든 $x \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   f(x) = (&-x_2 + \mu\lVert x \rVert^2x_1, \\
   &x_1 + \mu\lVert x \rVert^2x_2)
   \end{aligned}
   $$
   라 하자.
   - (i) 평형점은 $0$뿐이고, $0$에서의 선형화는 $\mu$와 상관없이 성분이 $0$, $-1$, $1$, $0$인 행렬로 정한 방정식이며 중심형이다.
   - (ii) 실수 $t$와 $x \in \mathbb{R}^2$에 대하여
     $$
     \begin{aligned}
     R_t(x) = (&x_1\cos t - x_2\sin t, \\
     &x_1\sin t + x_2\cos t)
     \end{aligned}
     $$
     라 하자. 모든 $x$에서 $I_x = \{t \in \mathbb{R} : 2\mu\lVert x \rVert^2t < 1\}$이고, 모든 $t \in I_x$에서
     $$
     \begin{aligned}
     &\varphi_x(t) \\
     &\;= \frac{1}{\sqrt{1 - 2\mu\lVert x \rVert^2t}}\,R_t(x)
     \end{aligned}
     $$
     이며 $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2/(1 - 2\mu\lVert x \rVert^2t)$이다.
   - (iii) $\mu < 0$이면 $0$은 점근 안정이고, 모든 $x$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다. $\mu = 0$이면 $0$은 안정이지만 점근 안정이 아니다. $0 < \mu$이면 $0$은 불안정이고, $x \ne 0$인 모든 $x$에서 $I_x$는 위로 유계이며 그 상한은 $1/(2\mu\lVert x \rVert^2)$이다.
4. (행렬식이 $0$인 방정식들) 다음 세 $f$의 $0$은 평형점이고, $0$에서의 선형화는 모두 성분이 $0$, $0$, $0$, $-1$인 행렬 $A$로 정한 방정식이다. $\operatorname{tr} A = -1$, $\det A = 0$이다.
   - (i) $f(x) = (x_1^2,\ -x_2)$이면 $0$은 불안정이다.
   - (ii) $f(x) = (0,\ -x_2)$이면 $0$은 안정이지만 점근 안정이 아니다.
   - (iii) $f(x) = (x_1x_2,\ -x_1^2 - x_2)$이면 $0$은 점근 안정이고, 모든 $x \in \mathbb{R}^2$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.
:::

:::english
The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, stability, asymptotic stability, instability, the phrase "$\varphi_x(t)$ converges to $0$ as $t$ tends to $\infty$", and the scalar autonomous equation $y' = g(y)$ with its maximal solution $u_{y_0} : I_{y_0} \to \mathbb{R}$ are those of the entry on equilibrium points and asymptotic stability. The linearization is that of the entry on linearization at an equilibrium point; saddles and the phrase "the linearization is a center" are those of the entry on types of equilibrium points in the plane; first integrals are those of the entry on the derivative along solutions. The norm is the Euclidean norm of $\mathbb{R}^2$. The entries of a $2 \times 2$ matrix are listed in the order $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$. In (1), (3) and (4) we have $U = \mathbb{R}^2$, and every $f$ satisfies the assumption of the entry on equilibrium points and is continuously differentiable. In (2) and (3), $\mu$ is a real number, and $\mu = 0$ is allowed.

1. (Two equilibrium points) Let $f(x) = (x_2,\ -x_1 + x_1^2)$.
   - (i) The equilibrium points of $x' = f(x)$ are exactly $(0, 0)$ and $(1, 0)$. The point $(1, 0)$ is a saddle and is unstable. The linearization at $(0, 0)$ is a center.
   - (ii) The function $V$ with
     $$
     V(x) = \frac{x_1^2 + x_2^2}{2} - \frac{x_1^3}{3}
     $$
     is a first integral of $x' = f(x)$ on $\mathbb{R}^2$, and $V(x) > 0$ for all $x \ne 0$ with $x_1 < 3/2$.
   - (iii) The point $(0, 0)$ is stable but not asymptotically stable.
2. (A cube in one variable) Let $J = \mathbb{R}$ and $g(y) = \mu y^3$ for all real $y$. Then $0$ is an equilibrium point of $y' = g(y)$, and the $1 \times 1$ matrix of its linearization is the zero matrix, whatever $\mu$ is. For every real $y_0$ we have $I_{y_0} = \{t \in \mathbb{R} : 2\mu y_0^2t < 1\}$, and for all $t \in I_{y_0}$
   $$
   u_{y_0}(t) = \frac{y_0}{\sqrt{1 - 2\mu y_0^2t}} .
   $$
   If $\mu < 0$, then $0$ is asymptotically stable; if $\mu = 0$, it is stable but not asymptotically stable; if $\mu > 0$, it is unstable.
3. (Systems whose linearization is a center) For all $x \in \mathbb{R}^2$ let
   $$
   \begin{aligned}
   f(x) = (&-x_2 + \mu\lVert x \rVert^2x_1, \\
   &x_1 + \mu\lVert x \rVert^2x_2) .
   \end{aligned}
   $$
   - (i) The only equilibrium point is $0$. Whatever $\mu$ is, the linearization at $0$ is given by the matrix with entries $0$, $-1$, $1$, $0$, and it is a center.
   - (ii) For real $t$ and $x \in \mathbb{R}^2$ let
     $$
     \begin{aligned}
     R_t(x) = (&x_1\cos t - x_2\sin t, \\
     &x_1\sin t + x_2\cos t) .
     \end{aligned}
     $$
     For all $x$ we have $I_x = \{t \in \mathbb{R} : 2\mu\lVert x \rVert^2t < 1\}$, and for all $t \in I_x$
     $$
     \begin{aligned}
     &\varphi_x(t) \\
     &\;= \frac{1}{\sqrt{1 - 2\mu\lVert x \rVert^2t}}\,R_t(x) ,
     \end{aligned}
     $$
     and $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2/(1 - 2\mu\lVert x \rVert^2t)$.
   - (iii) If $\mu < 0$, then $0$ is asymptotically stable, and $\varphi_x(t)$ converges to $0$ as $t$ tends to $\infty$ for every $x$. If $\mu = 0$, then $0$ is stable but not asymptotically stable. If $\mu > 0$, then $0$ is unstable, and for every $x \ne 0$ the interval $I_x$ is bounded above with supremum $1/(2\mu\lVert x \rVert^2)$.
4. (Systems with determinant $0$) For each of the following three $f$, the point $0$ is an equilibrium point and the linearization at $0$ is given by the matrix $A$ with entries $0$, $0$, $0$, $-1$. Here $\operatorname{tr} A = -1$ and $\det A = 0$.
   - (i) If $f(x) = (x_1^2,\ -x_2)$, then $0$ is unstable.
   - (ii) If $f(x) = (0,\ -x_2)$, then $0$ is stable but not asymptotically stable.
   - (iii) If $f(x) = (x_1x_2,\ -x_1^2 - x_2)$, then $0$ is asymptotically stable, and $\varphi_x(t)$ converges to $0$ as $t$ tends to $\infty$ for every $x \in \mathbb{R}^2$.
:::

## 직관

[[planar-equilibrium-types|평면의 평형점의 종류]]의 (2)는 선형화로 안정성이 정해지지 않는 경우를 둘 남겨 두었습니다. 선형화가 중심형인 경우와, 행렬식이 $0$이고 대각합이 양수가 아닌 경우입니다. 이 항목은 두 경우 모두에서 세 가지 답이 다 나올 수 있다는 것을 방정식을 들어 보입니다. (3)의 방정식들은 선형화가 글자 그대로 같습니다. 그런데 $\mu$의 부호에 따라 원점은 점근 안정이기도 하고, 안정이기만 하기도 하고, 불안정이기도 합니다. 선형화를 아무리 자세히 들여다보아도 셋을 가를 수 없습니다. 답은 선형화가 버린 나머지 $\mu\lVert x \rVert^2x$에 있습니다.

(3)을 그림으로 봅시다. $\mu = 0$이면 해는 원을 돌기만 합니다. 여기에 $\mu\lVert x \rVert^2x$를 더하면 원점에서 뻗은 방향으로 살짝 밀거나 당깁니다. 원점 가까이에서 이 힘은 도는 빠르기에 견주어 아주 작아서, 한 바퀴를 도는 동안 원점까지의 거리는 거의 바뀌지 않습니다. 그래도 바퀴 수가 쌓이면 $\mu < 0$일 때는 $0$으로 줄고 $0 < \mu$일 때는 유한한 시각 안에 한없이 커집니다. 크기만 보면 (2)의 한 변수 방정식과 같은 일이 일어나고 있습니다.

(1)은 선형화가 중심형이지만 보존되는 양이 있어서 안정임을 알 수 있는 경우입니다. $V$는 $x_1'' = -x_1 + x_1^2$이라는 운동의 에너지입니다. 해는 $V$의 값이 일정한 곡선을 따라 움직이고, 원점 가까이에서 그 곡선은 원점을 에워쌉니다. 에너지가 줄지 않으니 원점으로 다가갈 수도 없습니다.

(4)의 (iii)에서는 $x_2$의 식에 원점으로 당기는 일차항이 있지만 $x_1$의 식에는 일차항이 없습니다. $x_1$이 $0$이 아니면 둘째 식의 $-x_1^2$이 $x_2$를 음수 쪽으로 끌어내리고, $x_2$가 음수이면 첫째 식 $x_1' = x_1x_2$가 $x_1$의 크기를 줄입니다. 두 식이 얽혀서 비로소 점근 안정이 됩니다.

## 증명

:::idea
(1)은 $V$를 랴푸노프 함수로 쓴다. (2)와 (3)은 크기가 같은 식을 따르므로 $\sigma' = \kappa\sigma^3$을 먼저 풀어 함께 다룬다. (4)의 (iii)은 $x_1^2 + x_2^2$이 줄지 않는 곳이 $x_2 = 0$인 직선인데, 해가 그 직선에 머물 수 있는 것은 원점뿐이라는 데서 나온다.
:::

:::hint
(1)에서 $\dfrac{x_1^2}{2} - \dfrac{x_1^3}{3} = \dfrac{x_1^2(3 - 2x_1)}{6}$이다.
:::

:::hint
(3)의 해를 $\sigma(t)R_t(x)$ 꼴로 찾으면 $\sigma' = \mu\lVert x \rVert^2\sigma^3$이면 된다.
:::

:::hint
(4)의 (iii)에서 $x_1^2 + x_2^2$의 해를 따른 도함수는 $-2x_2^2$이다. 라살의 불변 원리를 쓰라.
:::

:::proof
**(공통)** (1), (3), (4)의 $f$의 성분은 좌표 함수와 상수의 합과 곱이므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. 아래에서 쓰는 함수 $V$, $W$도 같은 까닭으로 연속미분가능하다. 야코비 행렬의 성분은 [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 편도함수로 읽는다.

*보조 사실.* $\kappa$가 실수이고 $P = \{t \in \mathbb{R} : 2\kappa t < 1\}$, $t \in P$에서 $q(t) = 1 - 2\kappa t$, $\sigma(t) = 1/\sqrt{q(t)}$라 하자. $\kappa = 0$이면 $P = \mathbb{R}$이고, $0 < \kappa$이면 $P$는 $1/(2\kappa)$보다 작은 실수 전체, $\kappa < 0$이면 $1/(2\kappa)$보다 큰 실수 전체이다. 그러므로 $P$는 $0$을 품는 구간이고 $\sigma(0) = 1$이다. [[real-power|양수의 실수 거듭제곱]]의 (3)과 (4)의 (ii)에 의해 $\sigma(t) = q(t)^{-1/2}$이고, 같은 항목의 (7)의 (ii)와 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
\sigma'(t) &= -\tfrac{1}{2}\,q(t)^{-3/2} \cdot (-2\kappa) \\
&= \kappa\,\sigma(t)^3
\end{aligned}
$$
이다.

*끝점.* $I$가 $P$를 포함하는 구간이고, $N : I \to \mathbb{R}$가 연속함수이며, 양수 $N_0$이 있어 모든 $t \in P$에서 $N(t) = N_0/q(t)$라 하자. 그러면 $I = P$이다. $\kappa = 0$이면 분명하다. $\kappa \ne 0$이고 $t \in I$, $t \notin P$라 하자. $1 \le 2\kappa t$이므로 $b = 1/(2\kappa)$은 $t$와 부호가 같고 $|b| \le |t|$이다. $I$는 $0$과 $t$를 품는 구간이므로 $b \in I$이다. $s \in I$에서 $w(s) = N(s)(1 - 2\kappa s)$라 하면 $w$는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속이고 $w(b) = 0$이다. 그런데 $0 \le \theta < 1$이면 $\theta b \in P$이고 $w(\theta b) = N_0$이다. $\theta b$는 $\theta$를 $1$에 가깝게 잡으면 $b$에 얼마든지 가까우므로 $w$가 $b$에서 연속이라는 것과 어긋난다.

**(1)의 (i)** $f(x) = 0$인 것은 정확히 $x_2 = 0$이고 $x_1(x_1 - 1) = 0$일 때이므로 평형점은 둘뿐이다. $[Df(x)]$의 성분은 $0$, $1$, $-1 + 2x_1$, $0$이다. $(1, 0)$에서는 행렬식이 $-1$이므로 안장형이고, 평면의 평형점의 종류의 (2)의 (ii)에 의해 불안정이다. $(0, 0)$에서는 대각합이 $0$, 행렬식이 $1$이므로 선형화가 중심형이다.

**(1)의 (ii)** $\operatorname{grad} V(x) = (x_1 - x_1^2,\ x_2)$이므로
$$
\begin{aligned}
V_f(x) &= (x_1 - x_1^2)x_2 \\
&\quad + x_2(-x_1 + x_1^2) = 0
\end{aligned}
$$
이고 $V$는 제일적분이다. 또
$$
V(x) = \frac{x_2^2}{2} + \frac{x_1^2(3 - 2x_1)}{6}
$$
이다. $x_1 < 3/2$이면 두 항이 모두 $0$ 이상이고, $x_2 \ne 0$이면 첫 항이, $x_1 \ne 0$이면 둘째 항이 양수이다.

**(1)의 (iii)** $O = \{x \in \mathbb{R}^2 : x_1 < 3/2\}$는 $0$을 품는 열린집합이다. (ii)에 의해 $V$를 $O$로 제한한 함수는 $O$에서 $0$의 랴푸노프 함수이므로 [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (1)에 의해 $0$은 안정이다. $0$이 점근 안정이면 해를 따른 도함수와 제일적분의 (5)에 의해 $0$을 중심으로 하는 어떤 열린 공에서 $V$의 값이 모두 $V(0) = 0$이어야 한다. (ii)에 의해 $0$에 얼마든지 가까운 $x \ne 0$에서 $0 < V(x)$이므로 그럴 수 없다.

**(2)** $g$는 다항식이므로 연속미분가능하고([[derivative-rules|미분의 선형성과 곱·몫의 법칙]]) 평형점과 점근 안정의 (4)의 (v)에 의해 그 (4)의 가정을 만족한다. $g(0) = 0$이고 $g'(0) = 0$이므로 평형점에서의 선형화의 (3)에 의해 선형화의 행렬은 영행렬이다.

$y_0 = 0$이면 식은 $I_0 = \mathbb{R}$, $u_0 = 0$이라는 말이고 평형점과 점근 안정의 (4)의 (iii)이다. $y_0 \ne 0$이라 하고 보조 사실을 $\kappa = \mu y_0^2$에 쓰자. $P$에서 $u(t) = \sigma(t)y_0$이라 하면
$$
\begin{aligned}
u'(t) &= \mu y_0^2\,\sigma(t)^3y_0 \\
&= \mu u(t)^3
\end{aligned}
$$
이고 $u(0) = y_0$이므로, [[maximal-solution|최대 해]]의 (5)에 의해 $P \subseteq I_{y_0}$이고 $P$에서 $u_{y_0} = u$이다. $u_{y_0}$은 연속이고 $P$에서 $u_{y_0}(t)^2 = y_0^2/q(t)$이므로 끝점에 관한 사실에 의해 $I_{y_0} = P$이다.

$\mu < 0$이면 $y < 0$에서 $0 < g(y)$이고 $0 < y$에서 $g(y) < 0$이므로 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (5)에 의해 $0$은 점근 안정이다. $0 < \mu$이면 $0 < y$에서 $0 < g(y)$이므로 같은 항목의 (6)의 (i)에 의해 불안정이다. $\mu = 0$이면 모든 해가 상수이다. $\delta = \varepsilon$으로 두면 안정이고, $y_0 \ne 0$이면 해가 $0$으로 수렴하지 않으므로 점근 안정이 아니다.

**(3)의 (i)** 모든 $x$에서 $-x_2f(x)_1 + x_1f(x)_2 = x_1^2 + x_2^2 = \lVert x \rVert^2$이다. $f(x) = 0$이면 $\lVert x \rVert = 0$이므로 $x = 0$이고, $f(0) = 0$이다. $\lVert x \rVert^2x_1 = x_1^3 + x_1x_2^2$과 $\lVert x \rVert^2x_2 = x_1^2x_2 + x_2^3$의 편도함수는 $0$에서 모두 $0$이므로 $[Df(0)]$의 성분은 $0$, $-1$, $1$, $0$이다. 대각합은 $0$, 행렬식은 $1$이므로 선형화는 중심형이다.

**(3)의 (ii)** $x = 0$이면 $0$이 평형점이라는 말이다(평형점과 점근 안정의 (3)). $x \ne 0$이라 하자. $K(x) = (-x_2, x_1)$이라 하면 $K$는 선형사상이고 $f(x) = \mu\lVert x \rVert^2x + K(x)$이다. [[flow-examples|흐름의 예]]의 (5)에 의해 $t$에서의 값이 $R_t(x)$인 곡선의 도함수는 $K(R_t(x))$이고 $\lVert R_t(x) \rVert = \lVert x \rVert$, $R_0(x) = x$이다. 보조 사실을 $\kappa = \mu\lVert x \rVert^2$에 쓰고 $P$에서 $\gamma(t) = \sigma(t)R_t(x)$라 하자. $\lVert \gamma(t) \rVert^2 = \sigma(t)^2\lVert x \rVert^2$이므로 성분마다 곱의 미분법을 쓰면
$$
\begin{aligned}
\gamma'(t) &= \mu\lVert x \rVert^2\sigma(t)^3R_t(x) \\
&\quad + \sigma(t)K(R_t(x)) \\
&= \mu\lVert \gamma(t) \rVert^2\gamma(t) + K(\gamma(t)) \\
&= f(\gamma(t))
\end{aligned}
$$
이다. $\gamma(0) = x$이므로 최대 해의 (2)에 의해 $P \subseteq I_x$이고 $P$에서 $\varphi_x = \gamma$이며, $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2/q(t)$이다. $\varphi_x$의 두 성분은 미분가능하므로 연속이고 $I_x$에서 $\lVert \varphi_x(t) \rVert^2$도 연속이다. 끝점에 관한 사실을 $N_0 = \lVert x \rVert^2$에 쓰면 $I_x = P$이다.

**(3)의 (iii)** $\mu < 0$이라 하자. $0 \le t$이면 $t \in I_x$이고 $1 \le 1 - 2\mu\lVert x \rVert^2t$이므로 $\lVert \varphi_x(t) \rVert \le \lVert x \rVert$이다. $\delta = \varepsilon$으로 두면 $0$은 안정이다. 또 $x \ne 0$이고 $0 < t$이면
$$
\begin{aligned}
\lVert \varphi_x(t) \rVert^2 &< \frac{\lVert x \rVert^2}{-2\mu\lVert x \rVert^2t} \\
&= \frac{1}{-2\mu t}
\end{aligned}
$$
이다. 양수 $\varepsilon$에 대하여 $1/(-2\mu\varepsilon^2) < t$이면 오른쪽 변이 $\varepsilon^2$보다 작으므로 $\varphi_x(t)$는 $0$으로 수렴한다. $x = 0$이면 분명하다. 따라서 $0$은 점근 안정이다.

$\mu = 0$이면 방정식은 $x' = Ax$이고 $A$의 성분은 $0$, $-1$, $1$, $0$이다. 평면의 평형점의 종류의 (3)에 의해 $0$은 안정이지만 점근 안정이 아니다.

$0 < \mu$이고 $x \ne 0$이면 (ii)에 의해 $I_x$는 $1/(2\mu\lVert x \rVert^2)$보다 작은 실수 전체이므로 상한은 그 수이다. 안정이려면 $0$에 충분히 가까운 모든 $x$에서 $0$ 이상인 모든 실수가 $I_x$에 들어야 하는데, $x \ne 0$이면 그렇지 않으므로 $0$은 불안정이다.

**(4)** 세 경우 모두 $f(0) = 0$이다. $x_1^2$, $x_1x_2$의 편도함수는 $0$에서 모두 $0$이므로 $[Df(0)] = A$이다.

*(i)* 양수 $a$에 대하여 $x = (a, 0)$이라 하고 $\varphi_x$의 첫째 성분을 $u$라 하자. $I_x$에서 $u' = u^2$이고 $u(0) = a$이므로, 최대 해의 (5)와 흐름의 예의 (1)에 의해 $I_x \subseteq \{t \in \mathbb{R} : ta < 1\}$이다. 따라서 $1/a \notin I_x$이다. $0$에 얼마든지 가까운 이런 $x$가 있으므로 $0$은 안정이 아니다.

*(ii)* 흐름의 예의 (4)를 $0$, $-1$에 쓰면 $\varphi_x(t) = (x_1,\ \exp(-t)x_2)$이다. $0 \le t$이면 $0 < \exp(-t) \le 1$이므로 $\lVert \varphi_x(t) \rVert \le \lVert x \rVert$이고, $\delta = \varepsilon$으로 두면 $0$은 안정이다. $a \ne 0$이면 $(a, 0)$은 평형점이므로 거기에서 출발한 해는 $0$으로 수렴하지 않는다. $0$에 얼마든지 가까운 이런 점이 있으므로 $0$은 점근 안정이 아니다.

*(iii)* $W(x) = x_1^2 + x_2^2$이라 하자. $W(0) = 0$이고 $x \ne 0$이면 $0 < W(x)$이며
$$
\begin{aligned}
W_f(x) &= 2x_1 \cdot x_1x_2 \\
&\quad + 2x_2(-x_1^2 - x_2) \\
&= -2x_2^2 \le 0
\end{aligned}
$$
이므로 $W$는 $\mathbb{R}^2$에서 $0$의 랴푸노프 함수이다. 모든 실수 $c$에서 $\{y : W(y) \le c\}$는 유계이다. $Z' = \{y \in \mathbb{R}^2 : W_f(y) = 0\}$은 $y_2 = 0$인 점 전체이다. $y \in Z'$이고 모든 $t \in I_y$에서 $\varphi_y(t) \in Z'$이라 하자. $\varphi_y$의 둘째 성분은 $I_y$에서 $0$이므로 그 도함수도 $0$이고, 둘째 식을 $t = 0$에서 쓰면 $0 = -y_1^2 - 0$이다. 따라서 $y = 0$이다. [[lasalle-invariance-principle|라살의 불변 원리]]의 (3)에 의해 $Z'$에 포함된 불변집합은 $\emptyset$과 $\{0\}$뿐이고, 같은 항목의 (5)에 의해 결론을 얻는다.
:::

## 예시와 반례

:::example[오래 조용하다가 끝나는 해]
(3)에서 $\mu = 1$이고 $x = (1/10, 0)$이라 합시다. $2\lVert x \rVert^2 = 1/50$이므로 해는 시각 $50$ 앞까지만 있고
$$
\lVert \varphi_x(t) \rVert = \frac{1}{10\sqrt{1 - t/50}}
$$
입니다. 한 바퀴에 $2\pi$만큼 걸리므로 끝나기 전에 원점 둘레를 일곱 바퀴 넘게 돕니다. 시각 $37.5$에서 원점까지의 거리는 처음의 두 배인 $1/5$이고, 시각 $48$에서도 $1/2$일 뿐입니다. 남은 시간 $2$ 동안 거리가 한없이 커집니다. 선형화한 방정식의 해는 영원히 거리 $1/10$을 지킵니다.
:::

:::example[도는 항에 밀어내는 항을 더한 방정식]
$f(x) = (-x_2 + x_1^3,\ x_1 + x_2^3)$의 $0$에서의 선형화도 (3)의 것과 같습니다. $-f(x) = (x_2 - x_1^3,\ -x_1 - x_2^3)$은 [[lyapunov-function-examples|랴푸노프 함수의 예]]의 (3)의 방정식이고 그 해는 모두 $0$으로 수렴합니다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (6)에 의해 $x' = f(x)$의 해는 그 해를 거꾸로 돌린 것입니다. 그래서 $0$이 아닌 점 $x$를 하나 정하면, $0$에 얼마든지 가까운 점에서 출발해 $x$에 이르는 $x' = f(x)$의 해가 있습니다. $\varepsilon = \lVert x \rVert$에 맞는 $\delta$가 없으므로 $0$은 불안정입니다. 해의 식을 구하지 않고도 (3)의 $0 < \mu$인 경우와 같은 결론을 얻었습니다.
:::

:::counterexample[선형화의 원점은 불안정이고 자신의 원점은 안정인 방정식]
$f(x) = (-x_2^3,\ x_1)$의 $0$에서의 선형화는 성분이 $0$, $0$, $1$, $0$인 행렬로 정한 방정식입니다. [[stability-examples|안정성의 예]]의 (4)에 의해 선형화한 방정식의 평형점 $0$은 불안정입니다. 그러나 $V(x) = x_1^2/2 + x_2^4/4$이라 하면 $V(0) = 0$이고 $x \ne 0$이면 $0 < V(x)$이며
$$
V_f(x) = x_1(-x_2^3) + x_2^3x_1 = 0
$$
이므로 랴푸노프의 안정 정리의 (1)에 의해 $x' = f(x)$의 $0$은 안정입니다. [[instability-by-linearization|선형화에 의한 불안정 판정]]은 실수부가 양수인 근이 있을 것을 요구합니다. "선형화한 방정식에서 불안정"이라는 것만으로는 부족합니다.
:::

## 확인 질문

:::check[(3)에서 $x \ne 0$이면 $\varphi_x$는 언제 주기해인가?]
정확히 $\mu = 0$일 때입니다. $\mu = 0$이면 [[planar-equilibrium-types|평면의 평형점의 종류]]의 (3)에 의해 가장 작은 주기가 $2\pi$인 주기해입니다. $\mu \ne 0$이면 $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2/(1 - 2\mu\lVert x \rVert^2t)$은 서로 다른 시각에서 서로 다른 값이므로 해가 제자리로 돌아올 수 없습니다. 선형화가 중심형이라는 것은 비선형 방정식에 주기해가 있다는 뜻이 아닙니다.
:::

:::check[(4)의 세 방정식에서 $(1, 0)$에서 출발한 해는 각각 어떻게 되는가?]
(i)에서는 $1/(1 - t)$이 첫째 좌표이고 둘째 좌표는 $0$이어서 시각 $1$ 앞에서 끝납니다. (ii)에서는 $(1, 0)$이 평형점이므로 움직이지 않습니다. (iii)에서는 $0$으로 수렴합니다. 선형화한 방정식은 셋 모두에서 (ii)와 같습니다.
:::
