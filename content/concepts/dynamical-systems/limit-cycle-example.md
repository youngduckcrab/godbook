---
title: 단위원으로 다가가는 해
title_en: Solutions Spiralling onto the Unit Circle
aliases: [극한 순환의 예, 고립된 주기해의 예, limit cycle example, attracting periodic orbit, x' = x - y - x(x^2+y^2)]
kind: theorem
field: dynamical-systems
msc: ["34C07", "37C27"]
level: undergrad
proof: full
summary: "평면의 한 연립 방정식의 모든 해를 식으로 구해, 단위원이 가장 작은 주기가 2π 인 주기해의 궤도이고 원점에서 출발하지 않은 모든 해가 그 원으로 다가간다는 것을 보인다. 원점이 아닌 점의 ω-극한집합은 언제나 단위원이다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, absolute-value, interval, power-of-a-real-number, square-root-exists, continuous-function, continuity-of-sum-and-product, differentiable-implies-continuous, derivative, derivative-rules, chain-rule, natural-logarithm, exponential-function, real-power, limit-at-infinity, limit-laws-at-infinity, limits-of-exponential-logarithm-and-powers, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, unit-circle-parametrization, real-function-space, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, open-set-in-metric-space, continuity-in-metric-spaces, distance-to-a-set, connected-space, continuously-differentiable-map, continuously-differentiable-rules, continuously-differentiable-maps-are-locally-lipschitz, curves-and-mean-value-inequality, maximal-solution, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set]
sources:
  - ref: lebl-diffyqs
    loc: "8.4절 Limit cycles, closed trajectory 와 limit cycle 의 설명 (pp.373–374), Example 8.4.2 와 뒤의 두 방정식 (pp.374–375); 8.4.1소절 Exercises, Exercise 8.4.5, 8.4.102, 8.4.104 (p.377)"
    checked: original
    note: "출처 Example 8.4.2 는 x′ = y + (x² + y² − 1)²x, y′ = −x + (x² + y² − 1)²y 이다. 단위원 위에 (sin t, cos t) 라는 해가 있고, 안쪽의 해는 단위원으로 다가가고 바깥의 해는 멀어진다고 설명한다. 이어서 제곱을 뺀 x′ = y + (x² + y² − 1)x, y′ = −x + (x² + y² − 1)y 에서는 안팎의 해가 모두 단위원에서 멀어진다고 적는다. 이 항목의 방정식은 뒤의 것에서 시각을 뒤집은 것이다. 실제로 오른쪽 변의 부호를 모두 바꾸면 이 항목의 f 가 된다. 출처는 해의 식을 적지 않고 화살표의 방향으로 설명하며, 이 항목은 해의 식을 구해 증명한다. 출처는 limit cycle 을 다른 궤적이 적어도 하나 감겨 들어가거나 감겨 나오는 closed trajectory 라고 설명한다. Exercise 8.4.5 와 8.4.104 는 극좌표로 r′ = 1 − r², θ′ = 1 과 r′ = sin(r), θ′ = 1 인 방정식의 closed trajectory 와 limit cycle 을 묻고, Exercise 8.4.102 는 x = cos(t)(1 + e^{−t}), y = sin(t)(1 + e^{−t}) 라는 해에서 limit cycle 을 읽게 한다. 도는 빠르기가 일정하고 원으로 다가가는 해를 다룬다는 점이 이 항목과 같다."
  - ref: teschl-ode-dynamical-systems
    loc: "6.5절 Stability of fixed points, Problem 6.16 (p.200); 7.3절 The Poincaré–Bendixson theorem, limit cycle 의 설명과 ṙ = rf(r), θ̇ = 1 의 예 (p.226); 12.2절 The Poincaré map, 평면의 방정식의 예 (p.318); 12.3절 Stable and unstable manifolds, Problem 12.1 (p.322)"
    checked: original
    note: "출처 p.318 의 예가 이 항목의 방정식이다. 출처는 (cos(t), sin(t)) 가 주기해라는 것과((4)), 그 해를 따라 선형화한 방정식의 해를 구해 이 주기 궤도가 안정이라는 것을 적고, 극좌표로 직접 풀 수도 있다고 덧붙인다. 이 항목은 해의 식을 구해 모두 증명한다. 출처 p.226 의 예는 ẋ = −y + f(r)x, ẏ = x + f(r)y 이고 극좌표로 ṙ = rf(r), θ̇ = 1 이다. f(r) = 1 − r² 이면 같은 방정식이다. 출처는 f 의 양수인 영점 r₀ 마다 주기 궤도가 있고 f′(r₀) < 0 이면 가까운 궤도를 끌어당긴다고 적는다. 이 항목은 f 가 하나로 정해져 있으므로 가까운 궤도만이 아니라 원점이 아닌 모든 점에서 출발한 해에 대하여 말한다. 출처는 다른 궤도를 끌어당기는 주기 궤도를 limit cycle 이라 부른다. Problem 6.16 은 극좌표로 ṙ = r(1 − r²), θ̇ = 2sin(θ/2)² 인 방정식이다. r 의 식은 이 항목과 같지만 도는 빠르기가 (1, 0)에서 0 이어서 단위원이 주기해의 궤도가 아니다. Problem 12.1 은 ẋ = −y + (μ + σ(x² + y²))x 꼴의 방정식을 μ 에 따라 조사하라고 하며, μ = 1 이고 삼차항의 계수가 −1 이면 이 항목의 방정식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
최대 해 $\varphi_x$와 최대 구간 $I_x$, 평형점은 [[equilibrium-and-stability|평형점과 점근 안정]], 궤도와 주기해, 가장 작은 주기는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]]의 것이다. 노름은 $\mathbb{R}^2$의 유클리드 노름이고, $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다.

$U = \mathbb{R}^2$이고, 모든 $x \in \mathbb{R}^2$에서
$$
\begin{aligned}
f(x)_1 &= x_1 - x_2 - \lVert x \rVert^2x_1, \\
f(x)_2 &= x_1 + x_2 - \lVert x \rVert^2x_2
\end{aligned}
$$
라 하자. $S = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$이라 하고, 실수 $t$와 $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
R_t(x) = (&x_1\cos t - x_2\sin t, \\
&x_1\sin t + x_2\cos t)
\end{aligned}
$$
라 하자. $f$는 평형점과 점근 안정의 가정을 만족하고 다음이 성립한다.

1. (평형점) $x' = f(x)$의 평형점은 $0$ 하나뿐이다.
2. (해의 식) $x \in \mathbb{R}^2$이고 실수 $t$에 대하여 $q_x(t) = \lVert x \rVert^2 + (1 - \lVert x \rVert^2)\exp(-2t)$라 하자. 그러면
   $$
   I_x = \{t \in \mathbb{R} : 0 < q_x(t)\}
   $$
   이고 $0 \le t$인 모든 실수 $t$가 $I_x$에 들며, 모든 $t \in I_x$에서
   $$
   \varphi_x(t) = \frac{1}{\sqrt{q_x(t)}}\,R_t(x)
   $$
   이다. $\lVert x \rVert \le 1$이면 $I_x = \mathbb{R}$이다.
3. (원점에서의 거리) $x \in \mathbb{R}^2$이고 $t \in I_x$이면 $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2/q_x(t)$이다. $x \ne 0$이면 $\lVert \varphi_x(t) \rVert$는 $t$가 $\infty$로 갈 때 $1$로 수렴한다.
4. (주기해) $x \in S$이면 모든 실수 $t$에서 $\varphi_x(t) = R_t(x)$이고, $\varphi_x$는 가장 작은 주기가 $2\pi$인 주기해이며, $x$의 궤도는 $S$이다. $x \ne 0$이고 $x \notin S$이면 $\varphi_x$는 단사이고 $x$의 궤도는 $S$와 만나지 않는다.
5. (모두 단위원으로) $x \ne 0$이면 $\omega_f(x) = S$이고, $\operatorname{dist}(\varphi_x(t), S)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다. $\omega_f(0) = \{0\}$이다.
:::

:::english
The maximal solution $\varphi_x$, the maximal interval $I_x$ and equilibrium points are those of the entry on equilibrium points and asymptotic stability; orbits, periodic solutions and minimal periods are those of the entry on orbits and periodic solutions; $\omega_f(x)$ is that of the entry on the ω-limit set. The norm is the Euclidean norm of $\mathbb{R}^2$, and $\operatorname{dist}$ is that of the entry on the distance from a point to a set.

Let $U = \mathbb{R}^2$ and, for all $x \in \mathbb{R}^2$,
$$
\begin{aligned}
f(x)_1 &= x_1 - x_2 - \lVert x \rVert^2x_1, \\
f(x)_2 &= x_1 + x_2 - \lVert x \rVert^2x_2 .
\end{aligned}
$$
Let $S = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$, and for a real number $t$ and $x \in \mathbb{R}^2$ let
$$
\begin{aligned}
R_t(x) = (&x_1\cos t - x_2\sin t, \\
&x_1\sin t + x_2\cos t) .
\end{aligned}
$$
Then $f$ satisfies the assumption of the entry on equilibrium points and asymptotic stability, and the following hold.

1. (Equilibrium points) The only equilibrium point of $x' = f(x)$ is $0$.
2. (Formula for the solutions) Let $x \in \mathbb{R}^2$ and, for real $t$, let $q_x(t) = \lVert x \rVert^2 + (1 - \lVert x \rVert^2)\exp(-2t)$. Then
   $$
   I_x = \{t \in \mathbb{R} : 0 < q_x(t)\} ,
   $$
   every real number $t$ with $0 \le t$ belongs to $I_x$, and for all $t \in I_x$
   $$
   \varphi_x(t) = \frac{1}{\sqrt{q_x(t)}}\,R_t(x) .
   $$
   If $\lVert x \rVert \le 1$, then $I_x = \mathbb{R}$.
3. (Distance from the origin) If $x \in \mathbb{R}^2$ and $t \in I_x$, then $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2/q_x(t)$. If $x \ne 0$, then $\lVert \varphi_x(t) \rVert$ converges to $1$ as $t$ tends to $\infty$.
4. (Periodic solutions) If $x \in S$, then $\varphi_x(t) = R_t(x)$ for all real $t$, $\varphi_x$ is a periodic solution with minimal period $2\pi$, and the orbit of $x$ is $S$. If $x \ne 0$ and $x \notin S$, then $\varphi_x$ is injective and the orbit of $x$ does not meet $S$.
5. (Everything goes to the unit circle) If $x \ne 0$, then $\omega_f(x) = S$, and $\operatorname{dist}(\varphi_x(t), S)$ converges to $0$ as $t$ tends to $\infty$. Also $\omega_f(0) = \{0\}$.
:::

## 직관

$f(x)$를 두 부분으로 나누어 봅시다. $f(x) = (1 - \lVert x \rVert^2)x + (-x_2, x_1)$입니다. 둘째 부분은 원점 둘레를 일정한 빠르기로 돌리는 속도이고 [[flow-examples|흐름의 예]]의 (5)에서 본 것입니다. 첫째 부분은 원점에서 뻗은 방향으로 밀거나 당깁니다. 단위원 안쪽에서는 $1 - \lVert x \rVert^2$이 양수여서 바깥으로 밀고, 바깥쪽에서는 음수여서 안으로 당기고, 단위원 위에서는 $0$입니다. 그래서 원점이 아닌 곳에서 출발한 해는 돌면서 단위원에 다가갑니다. 안쪽에서 출발하면 나선을 그리며 벌어지고, 바깥쪽에서 출발하면 나선을 그리며 오므라듭니다.

돌리기만 하는 방정식에서도 원이 주기해의 궤도였지만 사정이 다릅니다. 거기서는 원마다 주기해가 있어서 처음 자리가 조금 바뀌면 다른 원을 돌았습니다. 여기서는 주기해의 궤도가 단위원 하나뿐이고, $0$이 아닌 어디서 출발하든 결국 그 원에 다가갑니다. 이렇게 다른 해가 감겨 드는 주기해의 궤도를 책에서는 극한 순환(limit cycle)이라 부릅니다. 이 강의는 이 낱말을 따로 정의하지 않고, 진술에서는 "주기해의 궤도"와 "ω-극한집합"으로 말합니다.

단위원 위에 있지 않은 점에서 출발한 해는 단위원에 다가갈 뿐 닿지 않습니다. 서로 다른 궤도는 만나지 않기 때문입니다.

## 증명

:::idea
돌리는 부분과 밀고 당기는 부분을 따로 다룬다. 해를 $\sigma(t)R_t(x)$ 꼴로 찾으면 $\sigma' = \sigma - \lVert x \rVert^2\sigma^3$이면 되고, $\sigma^{-2}$로 바꾸면 풀기 쉬운 식이 된다. 증명에서는 답을 적어 놓고 확인한다. (5)에서 단위원의 점마다 해가 끝없이 가까이 오는 것은, 같은 방향으로 $2\pi$마다 돌아오면서 원점에서의 거리가 $1$로 가기 때문이다.
:::

:::hint
(1)에서 $-x_2f(x)_1 + x_1f(x)_2$를 셈하라.
:::

:::hint
(2)에서 $\sigma = q^{-1/2}$이고 $q'(t) = -2(q(t) - \lVert x \rVert^2)$이다.
:::

:::hint
(4)의 뒷부분에서 $\varphi_x(s) = \varphi_x(t)$이면 두 시각의 원점에서의 거리가 같다. $\lVert x \rVert \ne 1$일 때 $q_x$는 단사이다.
:::

:::proof
$J(x) = (-x_2, x_1)$이라 하면 모든 $x$에서
$$
f(x) = (1 - \lVert x \rVert^2)x + J(x)
$$
이다. $f$의 두 성분은 좌표 함수의 합, 상수배, 곱이므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. [[flow-examples|흐름의 예]]의 (5)에 의해 $R_t(x)$는 $x' = J(x)$의 해이다. 그러므로 $t$에서의 값이 $R_t(x)$인 곡선의 도함수는 $J(R_t(x))$이고, $\lVert R_t(x) \rVert = \lVert x \rVert$이며 $R_0(x) = x$이다.

**(1)** 모든 $x$에서 $-x_2f(x)_1 + x_1f(x)_2 = x_1^2 + x_2^2 = \lVert x \rVert^2$이다. $(1 - \lVert x \rVert^2)x$가 든 부분은 지워진다. $f(x) = 0$이면 $\lVert x \rVert^2 = 0$이므로 $x = 0$이고, $f(0) = 0$이다.

**(2)** $r = \lVert x \rVert$, $q = q_x$, $P = \{t \in \mathbb{R} : 0 < q(t)\}$라 하자. $q(t) = r^2(1 - \exp(-2t)) + \exp(-2t)$이다. $0 \le t$이면 $0 < \exp(-2t) \le 1$이므로 $0 < q(t)$이고 $t \in P$이다. $r \le 1$이면 $q(t) = r^2 + (1 - r^2)\exp(-2t)$의 두 항이 모두 $0$ 이상이고 $r = 1$이면 첫 항이, $r < 1$이면 둘째 항이 양수이므로 $P = \mathbb{R}$이다. $1 < r$이면 $q$는 순증가이고($\exp$가 순증가이다), $c = \tfrac{1}{2}\ln\bigl((r^2 - 1)/r^2\bigr)$이라 하면 $\exp(-2c) = r^2/(r^2 - 1)$이므로 $q(c) = 0$이며 $P = \{t : c < t\}$, $c < 0$이다. 어느 경우나 $P$는 $0$을 품는 구간이다.

$P$에서 $\sigma(t) = q(t)^{-1/2}$이라 하자. [[real-power|양수의 실수 거듭제곱]]의 (3)과 (4)의 (ii)에 의해 $\sigma(t) = 1/\sqrt{q(t)}$이다. $q'(t) = -2(1 - r^2)\exp(-2t) = -2(q(t) - r^2)$이므로 같은 항목의 (7)의 (ii)와 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
\sigma'(t) &= -\tfrac{1}{2}\,q(t)^{-3/2}\,q'(t) \\
&= q(t)^{-3/2}(q(t) - r^2) \\
&= \sigma(t) - r^2\sigma(t)^3
\end{aligned}
$$
이다. $\gamma(t) = \sigma(t)R_t(x)$라 하자. $\lVert \gamma(t) \rVert^2 = \sigma(t)^2r^2$이고, $J$는 선형사상이므로 성분마다 [[derivative-rules|곱의 미분법]]을 쓰면
$$
\begin{aligned}
\gamma'(t) &= \sigma'(t)R_t(x) + \sigma(t)J(R_t(x)) \\
&= \bigl(1 - r^2\sigma(t)^2\bigr)\gamma(t) + J(\gamma(t)) \\
&= f(\gamma(t))
\end{aligned}
$$
이다. $q(0) = 1$이므로 $\gamma(0) = x$이다. [[maximal-solution|최대 해]]의 (2)에 의해 $P \subseteq I_x$이고 $P$에서 $\varphi_x = \gamma$이다.

$I_x \subseteq P$를 보인다. $r \le 1$이면 $P = \mathbb{R}$이다. $1 < r$이고 $t \in I_x$, $t \notin P$라 하자. $t \le c < 0$이므로 $c \in I_x$이다. $I_x$에서 $w(s) = \lVert \varphi_x(s) \rVert^2q(s)$라 하면 $w$는 연속함수의 곱과 합이므로 연속이고, $c < s \le 0$이면 $w(s) = \sigma(s)^2r^2q(s) = r^2$이며, $w(c) = 0$이다. $w$가 $c$에서 연속이므로 $c$에 충분히 가까운 $s$에서 $|w(s)| < r^2$이어야 하는데, 그런 $s$ 가운데 $c < s \le 0$인 것이 있어 모순이다.

**(3)** (2)에 의해 $\lVert \varphi_x(t) \rVert^2 = \sigma(t)^2\lVert R_t(x) \rVert^2 = \lVert x \rVert^2/q_x(t)$이다. $x \ne 0$이라 하자. $\exp(-2t)$는 $\infty$에서 $0$으로 수렴하므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)) $q_x$는 $\infty$에서 $\lVert x \rVert^2$으로, $\lVert \varphi_x(t) \rVert^2$은 $1$로 수렴한다([[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)). $0 \le a$이면 $|a - 1| \le |a - 1|(a + 1) = |a^2 - 1|$이므로 $\lVert \varphi_x(t) \rVert$도 $1$로 수렴한다.

**(4)** $x \in S$이면 $q_x(t) = 1$이므로 (2)에 의해 $\varphi_x(t) = R_t(x)$이다. $x \ne 0$이므로 흐름의 예의 (5)에 의해 $R_t(x) = x$인 것은 정확히 $t \in 2\pi\mathbb{Z}$일 때이다. 따라서 $2\pi$는 $\varphi_x$의 가장 작은 주기이고, (1)에 의해 $x$는 평형점이 아니므로 $\varphi_x$는 주기해이다. $\lVert R_t(x) \rVert = 1$이므로 궤도는 $S$에 포함된다. 거꾸로 $y \in S$라 하고 $a = x_1y_1 + x_2y_2$, $b = x_1y_2 - x_2y_1$이라 하자. $a^2 + b^2 = \lVert x \rVert^2\lVert y \rVert^2 = 1$이므로 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)와 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\cos\theta = a$, $\sin\theta = b$인 실수 $\theta$가 있다. 그러면
$$
\begin{aligned}
x_1a - x_2b &= (x_1^2 + x_2^2)y_1 = y_1, \\
x_1b + x_2a &= (x_1^2 + x_2^2)y_2 = y_2
\end{aligned}
$$
이므로 $R_\theta(x) = y$이다. 따라서 $x$의 궤도는 $S$이다.

$x \ne 0$이고 $\lVert x \rVert \ne 1$이라 하자. $s$, $t \in I_x$이고 $\varphi_x(s) = \varphi_x(t)$이면 (3)에 의해 $q_x(s) = q_x(t)$이고, $1 - \lVert x \rVert^2 \ne 0$이므로 $\exp(-2s) = \exp(-2t)$, 곧 $s = t$이다. $x$의 궤도가 $S$의 점 $y$를 품으면 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (1)의 (i)에 의해 $x$는 $y$의 궤도 $S$의 원소가 되어 모순이다.

**(5)** $x \ne 0$이라 하자. $y$에서의 값이 $\lVert y \rVert$인 함수 $V : \mathbb{R}^2 \to \mathbb{R}$는 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (4)에 의해 연속이고, (3)에 의해 $V(\varphi_x(t))$는 $\infty$에서 $1$로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (7)에 의해 $\omega_f(x) \subseteq S$이다.

거꾸로 $y \in S$라 하자. $\lVert x \rVert^{-1}x \in S$이므로 (4)의 증명에 의해 $R_\theta(\lVert x \rVert^{-1}x) = y$, 곧 $R_\theta(x) = \lVert x \rVert y$인 실수 $\theta$가 있다. 정수 $m$에 대하여 $t = \theta + 2\pi m$이고 $0 \le t$이면 $R_t(x) = R_\theta(x)$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]) (2)와 (3)에 의해
$$
\varphi_x(t) = \frac{\lVert x \rVert}{\sqrt{q_x(t)}}\,y = \lVert \varphi_x(t) \rVert\,y
$$
이고 $\lVert \varphi_x(t) - y \rVert = \bigl|\lVert \varphi_x(t) \rVert - 1\bigr|$이다. $0 \le T$이고 $\varepsilon$이 양수이면 (3)에 의해 실수 $K$가 있어 $K < t$, $0 \le t$이면 오른쪽 변이 $\varepsilon$보다 작다. [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $T$와 $K$보다 큰 $t = \theta + 2\pi m$이 있으므로 $y \in \omega_f(x)$이다.

$0 \le t$이면 $\varphi_x(t) \ne 0$이고 $y = \lVert \varphi_x(t) \rVert^{-1}\varphi_x(t) \in S$이므로, 점과 집합 사이의 거리의 (1)에 의해
$$
\begin{aligned}
0 &\le \operatorname{dist}(\varphi_x(t), S) \\
&\le \lVert \varphi_x(t) - y \rVert \\
&= \bigl|\lVert \varphi_x(t) \rVert - 1\bigr|
\end{aligned}
$$
이다. (3)에 의해 오른쪽 변은 $\infty$에서 $0$으로 수렴한다. $0$은 평형점이므로 ω-극한집합의 (6)에 의해 $\omega_f(0) = \{0\}$이다.
:::

## 예시와 반례

:::example[안에서 출발한 해와 밖에서 출발한 해]
$x = (\tfrac{1}{2}, 0)$이면 $q_x(t) = \tfrac{1}{4} + \tfrac{3}{4}\exp(-2t)$이고
$$
\lVert \varphi_x(t) \rVert^2 = \frac{1}{1 + 3\exp(-2t)}
$$
입니다. 시각 $0$에서 $\tfrac{1}{4}$이고 $1$을 향해 커집니다. 이 해는 모든 시각에서 있습니다. $x = (2, 0)$이면 $q_x(t) = 4 - 3\exp(-2t)$이고
$$
\lVert \varphi_x(t) \rVert^2 = \frac{4}{4 - 3\exp(-2t)}
$$
입니다. 시각 $0$에서 $4$이고 $1$을 향해 작아집니다. $I_x = \{t : \tfrac{1}{2}\ln\tfrac{3}{4} < t\}$이므로, 시각을 거꾸로 돌리면 유한한 시각에 끊어집니다.
:::

:::counterexample[원에서 두 점을 뺀 열린집합의 끊어진 ω-극한집합]
$O = \mathbb{R}^2 - \{(1, 0), (-1, 0)\}$은 열린집합입니다. 같은 식의 방정식을 $O$에서만 봅시다. $x = (0, 2)$에서 출발한 해는 (4)에 의해 $S$와 만나지 않으므로 $O$를 벗어나지 않고, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (ii)에 의해 $f|_O$의 해로서도 뒤의 모든 시각에서 있습니다. 정의에 의해 $\omega_{f|_O}(x) = \omega_f(x) \cap O = S - \{(1, 0), (-1, 0)\}$입니다. 이 집합은 $x_2 > 0$인 부분과 $x_2 < 0$인 부분으로 나뉘므로 연결이 아닙니다. 해는 유계이지만 $O$의 콤팩트 부분집합에 머물지 않습니다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (4)에서 그 가정을 빼면 연결이라는 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[원점은 이 방정식의 안정인 평형점인가?]
아닙니다. $\varepsilon = \tfrac{1}{2}$이라 합시다. $0$에 아무리 가까운 $x \ne 0$에서 출발해도 (3)에 의해 $\lVert \varphi_x(t) \rVert$가 $1$로 수렴하므로 언젠가 $\tfrac{1}{2}$보다 커집니다. 따라서 $\varepsilon = \tfrac{1}{2}$에 맞는 $\delta$가 없고 $0$은 불안정입니다.
:::

:::check[$S$에서 출발한 해와 $S$ 가까이에서 출발한 해는 먼 뒤에도 서로 가까운가?]
$x \ne 0$이고 $\hat{x} = \lVert x \rVert^{-1}x \in S$라 합시다. $R_t(x) = \lVert x \rVert R_t(\hat{x})$이므로 $0 \le t$에서 $\varphi_x(t) = \lVert \varphi_x(t) \rVert\,\varphi_{\hat{x}}(t)$이고, 두 해 사이의 거리는 $\bigl|\lVert \varphi_x(t) \rVert - 1\bigr|$로 $0$으로 갑니다. 원점에서 같은 방향에 있는 단위원의 점에서 출발한 해와는 가까워집니다. 방향이 다른 점 $z \in S$에서 출발한 해와는 그렇지 않습니다. $\varphi_z(t)$와 $\varphi_{\hat{x}}(t)$ 사이의 거리는 늘 $\lVert z - \hat{x} \rVert$이기 때문입니다.
:::
