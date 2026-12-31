---
title: 이중 적분기의 시간최적 제어
title_en: Time-Optimal Control of the Double Integrator
aliases: [이중 적분기, 전환곡선, double integrator, switching curve]
kind: proposition
field: control-theory
msc: ["49N05", "93C05"]
level: undergrad
summary: 힘의 크기가 1 이하인 수레를 가장 빨리 원점에 세우는 방법은 한쪽으로 끝까지 밀다가 많아야 한 번 반대쪽으로 바꾸는 것이다. 바꾸는 때는 상태가 포물선 두 조각으로 된 전환곡선에 닿을 때이고, 최소 시간을 식으로 적을 수 있다.
requires: [time-optimal-maximum-principle, existence-of-time-optimal-controls, compactness-of-bounded-reachable-sets, bang-bang-principle, reachable-set-with-bounded-controls, kalman-rank-condition, linear-control-system]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§11.5, Example 11.5.3 (p.219), Figure 11.4 (p.220)"
    checked: original
    note: "출처는 최대 원리로 제어가 많아야 한 번 바뀐다는 것을 얻고 상태평면의 그림으로 전환곡선을 설명한다. 이 항목은 원점으로 보내는 제어를 직접 적고, '시간최적 제어의 최대 원리와 전환 횟수'의 (4)로 그것이 시간최적임을 확인하며, 최소 시간의 식도 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
상태가 $(x, y) \in \mathbb{R}^2$이고 제어가 하나인 제어계
$$
x' = y, \qquad y' = u
$$
를 **이중 적분기**(double integrator)라 한다. 유계 제어, 전환, 최소 시간, 시간최적 제어는 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]], [[bang-bang-principle|뱅뱅 원리]], [[existence-of-time-optimal-controls|시간최적 제어의 존재]]의 것이다. 상태 $(x, y)$에 대하여
$$
\sigma(x, y) = x + \tfrac{1}{2}y|y|
$$
라 하고, $\sigma(x, y) = 0$인 점 전체의 집합을 **전환곡선**(switching curve)이라 한다. $(x_0, y_0) \in \mathbb{R}^2$이고 $(x_0, y_0) \ne (0, 0)$이라 하자. 이때 $(x_0, y_0)$에서 $(0, 0)$까지의 최소 시간 $T^*$가 있고, 시간최적 제어는 유한 개의 시각에서의 값을 무시하면 하나뿐이며 다음과 같다.

1. ($\sigma(x_0, y_0) > 0$) $q = x_0 + \tfrac{1}{2}y_0^2$이라 하면 $q > 0$이고 $y_0 + \sqrt{q} > 0$이다. 처음 $y_0 + \sqrt{q}$만큼의 시간에 $u = -1$, 그 뒤 $\sqrt{q}$만큼의 시간에 $u = 1$이고
   $$
   T^* = y_0 + 2\sqrt{x_0 + \tfrac{1}{2}y_0^2}
   $$
   이다.
2. ($\sigma(x_0, y_0) < 0$) $q = -x_0 + \tfrac{1}{2}y_0^2$이라 하면 $q > 0$이고 $-y_0 + \sqrt{q} > 0$이다. 처음 $-y_0 + \sqrt{q}$만큼의 시간에 $u = 1$, 그 뒤 $\sqrt{q}$만큼의 시간에 $u = -1$이고
   $$
   T^* = -y_0 + 2\sqrt{-x_0 + \tfrac{1}{2}y_0^2}
   $$
   이다.
3. ($\sigma(x_0, y_0) = 0$) $y_0 \ne 0$이고 $T^* = |y_0|$이다. $[0, T^*]$에서 $y_0 > 0$이면 $u = -1$, $y_0 < 0$이면 $u = 1$이다.
4. (상태로 정해지는 제어) 시간최적 제어를 따라가는 상태 $(x(s), y(s))$는 $0 \le s < T^*$에서 $(0, 0)$이 아니다. 유한 개의 시각을 빼고, $\sigma(x(s), y(s)) > 0$이거나 $\sigma(x(s), y(s)) = 0$이고 $y(s) > 0$이면 $u(s) = -1$이고, $\sigma(x(s), y(s)) < 0$이거나 $\sigma(x(s), y(s)) = 0$이고 $y(s) < 0$이면 $u(s) = 1$이다.
:::

:::english
The control system
$$
x' = y, \qquad y' = u
$$
with state $(x, y) \in \mathbb{R}^2$ and one control is called the **double integrator**. Bounded controls, switchings, minimal time and time-optimal controls are those of the entries on reachable sets with bounded controls, the bang-bang principle and the existence of time-optimal controls. For a state $(x, y)$ put
$$
\sigma(x, y) = x + \tfrac{1}{2}y|y|,
$$
and call the set of all points with $\sigma(x, y) = 0$ the **switching curve**. Let $(x_0, y_0) \in \mathbb{R}^2$ and $(x_0, y_0) \ne (0, 0)$. Then the minimal time $T^*$ from $(x_0, y_0)$ to $(0, 0)$ exists, and the time-optimal control is unique up to its values at finitely many times and is as follows.

1. ($\sigma(x_0, y_0) > 0$) Put $q = x_0 + \tfrac{1}{2}y_0^2$. Then $q > 0$ and $y_0 + \sqrt{q} > 0$. The control is $u = -1$ for the first $y_0 + \sqrt{q}$ units of time and $u = 1$ for the following $\sqrt{q}$ units of time, and
   $$
   T^* = y_0 + 2\sqrt{x_0 + \tfrac{1}{2}y_0^2}.
   $$
2. ($\sigma(x_0, y_0) < 0$) Put $q = -x_0 + \tfrac{1}{2}y_0^2$. Then $q > 0$ and $-y_0 + \sqrt{q} > 0$. The control is $u = 1$ for the first $-y_0 + \sqrt{q}$ units of time and $u = -1$ for the following $\sqrt{q}$ units of time, and
   $$
   T^* = -y_0 + 2\sqrt{-x_0 + \tfrac{1}{2}y_0^2}.
   $$
3. ($\sigma(x_0, y_0) = 0$) Then $y_0 \ne 0$ and $T^* = |y_0|$. On $[0, T^*]$ we have $u = -1$ if $y_0 > 0$ and $u = 1$ if $y_0 < 0$.
4. (The control in terms of the state) The state $(x(s), y(s))$ along the time-optimal control is not $(0, 0)$ for $0 \le s < T^*$. Except at finitely many times, $u(s) = -1$ if $\sigma(x(s), y(s)) > 0$, or if $\sigma(x(s), y(s)) = 0$ and $y(s) > 0$; and $u(s) = 1$ if $\sigma(x(s), y(s)) < 0$, or if $\sigma(x(s), y(s)) = 0$ and $y(s) < 0$.
:::

## 직관

마찰 없는 길 위의 수레를 생각합시다. $x$는 위치, $y$는 속도이고, 낼 수 있는 힘은 $-1$에서 $1$까지입니다. 수레를 원점에 "세워야" 하므로 위치와 속도가 함께 $0$이 되어야 합니다.

오른쪽에 멈춰 있는 수레를 가장 빨리 원점에 세우려면, 왼쪽으로 전력을 다해 밀다가 어느 순간부터 전력으로 멈춰야 합니다. 너무 일찍 멈추기 시작하면 원점 앞에서 서 버리고, 너무 늦으면 지나칩니다. 지금부터 전력으로 멈추면 꼭 원점에서 서게 되는 상태들이 전환곡선입니다. 속도가 $y$일 때 멈추는 데 필요한 거리가 $y^2/2$이므로 이 곡선은 $x = -\tfrac{1}{2}y|y|$입니다.

그래서 규칙은 간단합니다. 곡선의 오른쪽에 있으면 왼쪽으로 밀고, 왼쪽에 있으면 오른쪽으로 밀고, 곡선에 닿으면 곡선을 따라 멈춥니다. 시각을 재지 않고 지금의 위치와 속도만 보고 정할 수 있습니다.

## 증명

:::idea
적힌 제어가 원점에 도착하는 것은 직접 계산한다. 도착하는 제어는 많아야 한 번 부호가 바뀌고, 이중 적분기의 전환함수는 일차 이하의 함수 전체이므로 그 부호를 따르는 $\eta$를 잡을 수 있다. 그러면 충분조건이 시간최적임을 말해 준다.
:::

:::hint
$u = -1$인 동안 $x + \tfrac{1}{2}y^2$은 변하지 않고, $u = 1$인 동안 $x - \tfrac{1}{2}y^2$은 변하지 않습니다.
:::

:::proof
이 계의 $A$는 $A(x, y) = (y, 0)$인 $2 \times 2$ 행렬이고 $b_1 = (0, 1)$이다. $A^2 = O$이므로 $e^{rA} = I_2 + rA$이고 $e^{rA}b_1 = (r, 1)$이다. $\eta = (\eta_1, \eta_2)$와 $T > 0$의 전환함수는
$$
\varphi_1(s) = \eta_1(T - s) + \eta_2
$$
이다. $Ab_1 = (1, 0)$이므로 [[kalman-rank-condition|칼만의 계수 조건]]에 의해 $(A, b_1)$은 제어가능하다.

$u$가 상수 $\epsilon \in \{1, -1\}$인 동안 상태는 $y' = \epsilon$, $x' = y$를 따르고
$$
\begin{aligned}
\bigl(x - \tfrac{\epsilon}{2}y^2\bigr)' &= y - \epsilon y\epsilon = 0
\end{aligned}
$$
이므로 $x - \tfrac{\epsilon}{2}y^2$은 변하지 않는다.

**도착.** (1)의 경우를 보자. $y_0 \ge 0$이면 $q \ge \sigma(x_0, y_0) > 0$이고 $y_0 + \sqrt{q} > 0$이다. $y_0 < 0$이면 $x_0 > \tfrac{1}{2}y_0^2$이므로 $q > y_0^2$이고 $\sqrt{q} > |y_0|$이다. 따라서 어느 경우나 $q > 0$이고 $y_0 + \sqrt{q} > 0$이다. $u = -1$인 시간 $y_0 + \sqrt{q}$가 지나면 속도는 $-\sqrt{q}$이고, $x + \tfrac{1}{2}y^2 = q$가 유지되므로 위치는 $\tfrac{1}{2}q$이다. 이어 $u = 1$인 시간 $\sqrt{q}$가 지나면 속도는 $0$이고, $x - \tfrac{1}{2}y^2 = \tfrac{1}{2}q - \tfrac{1}{2}q = 0$이 유지되므로 위치도 $0$이다.

(3)의 경우를 보자. $y_0 = 0$이면 $x_0 = 0$이 되므로 $y_0 \ne 0$이다. $y_0 > 0$이면 $x_0 + \tfrac{1}{2}y_0^2 = 0$이다. $u = -1$인 시간 $y_0$이 지나면 속도는 $0$이고, $x + \tfrac{1}{2}y^2 = 0$이 유지되므로 위치도 $0$이다.

상태와 제어의 부호를 모두 바꾸어도 계의 식은 그대로이고 $\sigma(-x, -y) = -\sigma(x, y)$이다. 따라서 (2)의 경우와 (3)에서 $y_0 < 0$인 경우는 앞의 두 경우를 $(-x_0, -y_0)$에 쓴 것이다. 어느 경우나 적힌 유계 제어 $u$는 적힌 시간 $T$에 상태를 $(0, 0)$으로 보낸다.

**시간최적이라는 것.** (1)에서 $u$는 $t_1 = y_0 + \sqrt{q}$에서 $-1$에서 $1$로 바뀐다. $\eta = (-1,\ T - t_1)$이면 $\varphi_1(s) = s - t_1$이므로 유한 개의 시각을 빼고 $u = \operatorname{sgn} \varphi_1$이다. (2)에서는 $t_1 = -y_0 + \sqrt{q}$로 두고 $\eta = (1,\ -(T - t_1))$을 쓰면 $\varphi_1(s) = t_1 - s$이다. (3)에서는 $\eta = (0, -1)$이나 $\eta = (0, 1)$을 쓰면 $\varphi_1$이 상수 $-1$이나 $1$이다. 어느 경우나 $\varphi_1$은 늘 $0$이 아니다. [[time-optimal-maximum-principle|시간최적 제어의 최대 원리와 전환 횟수]]의 (4)에 의해 $T$는 최소 시간이고 $u$는 시간최적 제어이다. $(A, b_1)$이 제어가능하므로 같은 항목의 (2)에 의해 시간최적 제어는 유한 개의 시각에서의 값을 무시하면 하나뿐이다.

**(4)** $T^*$보다 앞서 $(0, 0)$에 있으면 그 시각까지의 제어가 더 짧은 시간에 도착한 것이므로 $T^*$가 최소 시간이라는 것에 어긋난다. (1)의 경우를 보자. $0 \le s < t_1$에서 $x + \tfrac{1}{2}y^2 = q$이고 $y > -\sqrt{q}$이므로, $y \ge 0$이면 $\sigma = q > 0$이고 $y < 0$이면 $\sigma = q - y^2 > 0$이다. 이때 $u = -1$이다. $t_1 < s < T^*$에서는 $x = \tfrac{1}{2}y^2$이고 $y < 0$이므로 $\sigma = 0$이고 $y < 0$이다. 이때 $u = 1$이다. (3)에서 $y_0 > 0$이면 $0 \le s < T^*$에서 $x = -\tfrac{1}{2}y^2$이고 $y > 0$이므로 $\sigma = 0$이며 $u = -1$이다. (2)와 (3)에서 $y_0 < 0$인 경우는 부호를 바꾸면 된다.
:::

## 예시와 반례

:::example[멈춰 있는 수레와 달리는 수레]
네 출발점의 최소 시간을 적으면 다음과 같습니다.

- $(1, 0)$: $\sigma = 1 > 0$이고 $q = 1$이므로 $T^* = 2$입니다. $1$초 동안 왼쪽으로 밀고 $1$초 동안 멈춥니다. 바꾸는 순간의 상태는 $(1/2, -1)$입니다.
- $(0, 1)$: $\sigma = 1/2 > 0$이고 $q = 1/2$이므로 $T^* = 1 + \sqrt{2}$입니다. 원점에 있지만 달리고 있으므로 지나쳤다가 돌아와야 합니다.
- $(-1/2, 1)$: $\sigma = 0$이므로 $T^* = 1$입니다. 처음부터 끝까지 멈추기만 하면 됩니다.
- $(-1, 1)$: $\sigma = -1/2 < 0$이고 $q = 3/2$이므로 $T^* = -1 + \sqrt{6}$입니다. 원점 쪽으로 달리고 있지만, 멈추기 전에 조금 더 밀어야 합니다.
:::

:::counterexample[원점에 가까울수록 빨리 도착하는 것은 아니다]
$(-1/2, 1)$에서 원점까지는 시간 $1$이 걸리고, 더 가까운 $(0, 1)$에서는 $1 + \sqrt{2}$가 걸립니다. 속도가 이미 맞는 방향으로 맞는 크기만큼 있는지가 거리보다 중요합니다.
:::

:::counterexample[상태에 비례하는 되먹임은 유한한 시간에 도착하지 못한다]
$u = -x - 2y$를 쓰면 상태는 $2 \times 2$ 행렬 $M$에 대한 $z' = Mz$를 따르고 $z(t) = e^{tM}z(0)$입니다. $e^{tM}$은 가역이므로 $z(0) \ne 0$이면 $z(t)$는 어느 시각에도 $0$이 아닙니다. $u = Kz$ 꼴의 어떤 되먹임도 마찬가지입니다. 유한한 시간에 도착하는 (4)의 규칙은 상태의 선형함수가 아닙니다.
:::

## 확인 질문

:::check[(4, 0)에서 원점까지의 최소 시간은 (1, 0)에서의 몇 배인가요?]
$q = 4$이므로 $T^* = 2 \cdot 2 = 4$이고, $(1, 0)$에서의 $2$의 두 배입니다. 멈춰 있는 상태 $(x_0, 0)$에서 $T^* = 2\sqrt{|x_0|}$이므로 거리가 네 배가 되면 시간은 두 배가 됩니다.
:::

:::check[힘의 크기가 a 이하이면 (1, 0)에서 최소 시간은 얼마인가요? a 는 양수입니다.]
$x = aX$, $y = aY$로 두면 $X' = Y$, $Y' = u/a$이고 $|u/a| \le 1$입니다. 출발점은 $(X, Y) = (1/a, 0)$이므로 최소 시간은 $2\sqrt{1/a} = 2/\sqrt{a}$입니다. 힘을 네 배로 늘리면 시간이 절반이 됩니다.
:::
