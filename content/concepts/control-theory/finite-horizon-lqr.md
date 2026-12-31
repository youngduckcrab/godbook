---
title: 유한 구간의 선형 이차 최적제어
title_en: Linear Quadratic Optimal Control on a Finite Interval
aliases: [선형 이차 최적제어, LQR, 선형 이차 조절기, linear quadratic regulator, finite-horizon LQR]
kind: theorem
field: control-theory
msc: ["49N10", "93C05"]
level: undergrad
summary: 상태와 제어의 이차식을 정해진 시간 동안 적분한 비용의 최솟값은 처음 상태의 이차형식이고 그 행렬은 리카티 미분방정식의 해이다. 최솟값을 이루는 제어는 하나뿐이고, 그때그때의 상태에 행렬을 곱한 되먹임이다.
requires: [matrix-riccati-differential-equation, linear-control-system, piecewise-c1-function, positive-definite-matrix, linear-system-existence-and-uniqueness]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "2.3.2 소절 Linear quadratic theory, Theorem 11 (p.43), Theorem 12 (p.44)"
    checked: original
    note: "출처 Theorem 12 의 E 는 이 항목의 −P 이고, 제어는 u = U⁻¹BᵀEx 로 적는다. 출처는 Theorem 11 에서 최적제어가 하나 있다고 적고 그 증명은 함수해석의 방법과 다른 문헌으로 돌린 뒤, 최대 원리를 써서 되먹임을 얻는다. 출처의 수반벡터 p 는 (3)의 p 와 부호가 반대이다. 이 항목은 '행렬 리카티 미분방정식'의 항등식으로 존재와 유일성과 최솟값을 한꺼번에 얻는다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§10.3 A solution to the LQR problem, Theorem 10.2 (p.174); §10.2, 식 (10.4)와 principle of optimality (pp.168–169); §11.4 Application to LQR (pp.211–213)"
    checked: original
    note: "출처의 최적 되먹임은 u = −R⁻¹BᵀP(t)x 로 이 항목과 같다. 출처는 10장에서 해밀턴–야코비–벨만 방정식으로, §11.4 에서 최소 원리로 이 되먹임을 얻는다. §11.4 의 λ 가 (3)의 p 이고 같은 연립 방정식 (11.14)를 만족한다. (4)의 뒷부분은 출처가 principle of optimality 라 부르는 성질이다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "§9, Proposition 9.1 (p.33), Theorem 9.1 (p.36), Corollary 9.1 (p.39)"
    checked: original
    note: "출처는 R = I, Q = CᵀC 로 두고 수반방정식을 거쳐 되먹임을 얻는다. (3)의 방정식은 그 수반방정식이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬, $Q$와 $F$는 [[positive-definite-matrix|양의 준정부호]]인 $n \times n$ 행렬, $R$는 양의 정부호인 $m \times m$ 행렬이다. $G = BR^{-1}B^T$라 한다. 제어와 궤적은 [[linear-control-system|선형 제어계]] $x' = Ax + Bu$의 것이고, 두 제어가 같다는 것은 유한 개의 시각을 빼고 값이 같다는 뜻이다. $T > 0$이고, $P$는 [[matrix-riccati-differential-equation|리카티 미분방정식]]의 $P(T) = F$인 해이다.

**이차 비용.** $x_0 \in \mathbb{R}^n$이고 $u$가 $[0, T]$ 위의 제어이며 $x$가 $u$와 $x(0) = x_0$에 대한 궤적일 때
$$
\begin{aligned}
&J_T(x_0, u) \\
&\quad = \int_0^T \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\qquad + \langle Fx(T), x(T) \rangle
\end{aligned}
$$
를 $u$의 **비용**(cost)이라 한다. 주어진 $x_0$에 대하여 비용이 가장 작은 제어를 찾는 문제를 **선형 이차 최적제어**(linear quadratic optimal control) 문제라 하고, 최솟값을 이루는 제어를 **최적제어**(optimal control)라 한다. 다음이 성립한다.

1. (최솟값) 모든 제어 $u$에서 $J_T(x_0, u) \ge \langle P(0)x_0, x_0 \rangle$이고, 등호를 이루는 제어가 정확히 하나 있다.
2. (되먹임) $x' = (A - GP(t))x$, $x(0) = x_0$의 해를 $x$라 하면 (1)의 최적제어는
   $$
   u(t) = -R^{-1}B^TP(t)x(t)
   $$
   이고, $x$가 그 궤적이다. $-R^{-1}B^TP(t)$를 **되먹임 이득**(feedback gain)이라 한다. 이 행렬은 $x_0$에 따라 달라지지 않는다.
3. (상태와 짝이 되는 변수) (2)의 $x$에 대하여 $p(t) = P(t)x(t)$라 하면 $u = -R^{-1}B^Tp$이고
   $$
   \begin{aligned}
   x' &= Ax - Gp, \\
   p' &= -Qx - A^Tp, \\
   p(T) &= Fx(T)
   \end{aligned}
   $$
   이다.
4. (도중에서 시작하기) $0 \le t_0 < T$라 하자. $[t_0, T]$ 위의 제어 $u$와 $x(t_0) = z$인 궤적 $x$에 대하여 $[t_0, T]$에서 적분한 비용 $\int_{t_0}^{T} (\langle Qx, x \rangle + \langle Ru, u \rangle)\,dt + \langle Fx(T), x(T) \rangle$의 최솟값은 $\langle P(t_0)z, z \rangle$이다. (2)의 최적제어를 $[t_0, T]$로 제한한 것은 $z = x(t_0)$에 대한 이 문제의 최적제어이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, $B$ a real $n \times m$ matrix, $Q$ and $F$ positive semidefinite $n \times n$ matrices, and $R$ a positive definite $m \times m$ matrix. Put $G = BR^{-1}B^T$. Controls and trajectories are those of the linear control system $x' = Ax + Bu$, and two controls are the same if their values agree except at finitely many times. Let $T > 0$, and let $P$ be the solution of the Riccati differential equation with $P(T) = F$.

**Quadratic cost.** For $x_0 \in \mathbb{R}^n$, a control $u$ on $[0, T]$ and the trajectory $x$ of $u$ with $x(0) = x_0$, we call
$$
\begin{aligned}
&J_T(x_0, u) \\
&\quad = \int_0^T \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\qquad + \langle Fx(T), x(T) \rangle
\end{aligned}
$$
the **cost** of $u$. The problem of finding, for given $x_0$, a control of least cost is called the **linear quadratic optimal control** problem, and a control attaining the minimum is called an **optimal control**. The following hold.

1. (Minimum) $J_T(x_0, u) \ge \langle P(0)x_0, x_0 \rangle$ for all controls $u$, and exactly one control attains equality.
2. (Feedback) If $x$ is the solution of $x' = (A - GP(t))x$, $x(0) = x_0$, then the optimal control of (1) is
   $$
   u(t) = -R^{-1}B^TP(t)x(t),
   $$
   and $x$ is its trajectory. We call $-R^{-1}B^TP(t)$ the **feedback gain**. This matrix does not depend on $x_0$.
3. (The variable paired with the state) For the $x$ of (2) put $p(t) = P(t)x(t)$. Then $u = -R^{-1}B^Tp$ and
   $$
   \begin{aligned}
   x' &= Ax - Gp, \\
   p' &= -Qx - A^Tp, \\
   p(T) &= Fx(T).
   \end{aligned}
   $$
4. (Starting midway) Let $0 \le t_0 < T$. For controls $u$ on $[t_0, T]$ and trajectories $x$ with $x(t_0) = z$, the minimum of the cost integrated over $[t_0, T]$, $\int_{t_0}^{T} (\langle Qx, x \rangle + \langle Ru, u \rangle)\,dt + \langle Fx(T), x(T) \rangle$, is $\langle P(t_0)z, z \rangle$. The restriction to $[t_0, T]$ of the optimal control of (2) is the optimal control of this problem for $z = x(t_0)$.
:::

## 직관

상태를 원점 가까이에 두고 싶지만 힘을 쓰는 데에도 값이 듭니다. $Q$는 원점에서 벗어난 것의 값, $R$는 힘의 값, $F$는 끝날 때 벗어나 있는 것의 값입니다. $Q$를 크게 하면 급하게 원점으로 가고, $R$를 크게 하면 힘을 아낍니다.

놀라운 점은 답이 되먹임이라는 것입니다. 처음에는 "시각마다 얼마의 힘을 쓸지"를 정하는 문제였는데, 답은 "지금 상태에 이 행렬을 곱한 만큼 써라"입니다. 행렬은 처음 상태와 상관없이 미리 계산해 둘 수 있습니다. 도중에 누가 건드려 상태가 바뀌어도, (4)에 의해 그 상태에서 다시 문제를 푼 답이 같은 되먹임입니다.

$R$가 양의 준정부호이기만 하면 힘을 공짜로 쓸 수 있는 방향이 생겨 최솟값이 이루어지지 않을 수 있습니다. 그래서 $R$에는 양의 정부호를 요구하고, $Q$와 $F$에는 양의 준정부호만 요구합니다.

## 증명

:::idea
[[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]의 (2)에 의해 비용은 $\langle P(0)x_0, x_0 \rangle$와 $\int \langle Rw, w \rangle$의 합이다. 앞의 것은 제어와 무관하고, 뒤의 것은 $w = 0$일 때만 $0$이다.
:::

:::hint
$w = 0$은 $u = -R^{-1}B^TPx$라는 뜻이지만, 여기의 $x$도 $u$로 정해집니다. 이런 $u$가 하나 있고 하나뿐이라는 것은 선형 미분방정식의 존재와 유일성입니다.
:::

:::proof
**(1), (2)** $u$가 $[0, T]$ 위의 제어이고 $x$가 $x(0) = x_0$인 궤적이라 하자. $P$의 값은 모두 대칭이고 $P(T) = F$이므로, [[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]의 (2)를 $t_0 = 0$, $t_1 = T$로 쓰면 $w = u + R^{-1}B^TPx$에 대하여
$$
\begin{aligned}
J_T(x_0, u) = {}&\langle P(0)x_0, x_0 \rangle \\
&+ \int_0^T \langle Rw, w \rangle\,dt
\end{aligned}
$$
이다. $R$가 양의 정부호이므로 피적분함수는 $0$ 이상이고 $J_T(x_0, u) \ge \langle P(0)x_0, x_0 \rangle$이다. 등호가 성립하면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 유한 개의 시각을 빼고 $\langle Rw, w \rangle = 0$, 곧 $w = 0$이다. 거꾸로 유한 개의 시각을 빼고 $w = 0$이면 등호가 성립한다.

$w = 0$인 제어가 하나 있고 하나뿐임을 보인다. $t$에서의 값이 $A - GP(t)$인 행렬값 함수는 연속이므로 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)에 의해 $x' = (A - GP(t))x$, $x(0) = x_0$의 $[0, T]$ 위의 해 $x$가 정확히 하나 있다. $u = -R^{-1}B^TPx$라 하면 $Ax + Bu = (A - GP)x = x'$이므로 $x$는 $u$의 궤적이고 $w = 0$이다. 거꾸로 $\tilde u$가 제어이고 그 궤적 $\tilde x$에 대하여 유한 개의 시각을 빼고 $\tilde u = -R^{-1}B^TP\tilde x$라 하자. 오른쪽은 연속이고, 유한 개의 점에서 제어를 바꾸어도 궤적은 같으므로([[linear-control-system|선형 제어계]]의 (2)) $\tilde x$는 연속인 제어 $-R^{-1}B^TP\tilde x$의 궤적이다. 따라서 모든 $t$에서 $\tilde x' = (A - GP)\tilde x$이고 $\tilde x(0) = x_0$이므로 $\tilde x = x$이며, $\tilde u$와 $u$는 같은 제어이다.

**(3)** $u = -R^{-1}B^Tp$와 $x' = Ax - Gp$는 (2)이고, $p(T) = P(T)x(T) = Fx(T)$이다. 리카티 미분방정식에 의해
$$
\begin{aligned}
p' &= P'x + Px' \\
&= (-A^TP - PA + PGP - Q)x \\
&\quad + P(A - GP)x \\
&= -A^TPx - Qx \\
&= -Qx - A^Tp
\end{aligned}
$$
이다.

**(4)** 행렬 리카티 미분방정식의 (2)를 $[t_0, T]$에서 쓰면 (1), (2)의 증명이 그대로 통한다. 최솟값은 $\langle P(t_0)z, z \rangle$이고, 최적제어는 $[t_0, T]$에서 $x' = (A - GP(t))x$, $x(t_0) = z$를 푼 되먹임이다. (2)의 $x$를 $[t_0, T]$로 제한한 것이 $z = x(t_0)$에 대한 그 해이다.
:::

## 예시와 반례

:::example[끝의 자리에만 벌점이 있는 경우]
$x' = u$, $Q = 0$, $R = 1$, $F = f > 0$이라 합시다. $P(t) = f/(1 + f(T - t))$이고, 최적제어는 $u = -P(t)x$입니다. 닫힌 방정식 $x' = -\dfrac{f}{1 + f(T - t)}x$의 해는
$$
x(t) = \frac{1 + f(T - t)}{1 + fT}\,x_0
$$
입니다. 상태는 일정한 속도 $-\dfrac{f}{1 + fT}x_0$으로 원점에 다가가고, 끝에는 $x(T) = \dfrac{x_0}{1 + fT}$입니다. 되먹임 이득은 시간에 따라 변하지만 제어의 값은 상수입니다. 비용은 $\dfrac{f}{1 + fT}x_0^2$입니다.
:::

:::example[상태와 제어의 벌점이 같은 경우]
$x' = u$, $Q = R = 1$, $F = 0$이면 $P(t) = \tanh(T - t)$이고 최솟값은 $\tanh(T)\,x_0^2$입니다. 최적 궤적은 $x(t) = \dfrac{\cosh(T - t)}{\cosh T}x_0$입니다. 끝나는 시각이 가까우면 $\tanh(T - t)$가 $0$에 가까워집니다. 이제 와서 상태를 줄여도 이득을 볼 시간이 남지 않았기 때문입니다.
:::

:::counterexample[R 가 0 인 경우]
$x' = u$, $Q = 1$, $R = 0$, $F = 0$이고 $x_0 = 1$이라 합시다. 비용은 $\int_0^T x^2$입니다. $0 < \varepsilon < T$일 때 $[0, \varepsilon)$에서 $u = -1/\varepsilon$, 그 뒤에 $u = 0$으로 두면 비용은 $\varepsilon/3$이므로 하한은 $0$입니다. 그러나 비용이 $0$이면 연속함수 $x$가 늘 $0$이어야 하고, 이것은 $x(0) = 1$에 어긋납니다. 최솟값이 없습니다.
:::

:::remark[변분의 방정식과의 관계]
(3)은 $x$와 $p$의 선형 연립 방정식에 처음 시각의 조건과 끝 시각의 조건이 하나씩 붙은 것입니다. 비용이 작은 변화에 대해 변하지 않는다는 조건에서도 이 방정식을 얻을 수 있습니다. 여기서는 그런 필요조건을 거치지 않고, 완전제곱으로 최솟값을 바로 얻었습니다.
:::

## 확인 질문

:::check[x₀ = 0 이면 최적제어와 최솟값은 무엇인가요?]
(2)의 해 $x$는 늘 $0$이므로 최적제어는 $u = 0$이고 최솟값은 $0$입니다. 이미 원점에 있고 벌점이 없으므로 움직일 까닭이 없습니다.
:::

:::check[Q, R, F 를 모두 양수 c 배 하면 최적제어는 어떻게 되나요?]
비용이 $c$배가 될 뿐이므로 최적제어는 그대로입니다. 식으로도 $cP$가 새 리카티 미분방정식의 해이고, $(cR)^{-1}B^T(cP) = R^{-1}B^TP$입니다. 비용에서는 $Q$, $R$, $F$의 비만 뜻이 있습니다.
:::
