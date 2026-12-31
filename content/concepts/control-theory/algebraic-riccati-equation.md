---
title: 무한 구간의 최적제어와 대수 리카티 방정식
title_en: Infinite-Horizon Optimal Control and the Algebraic Riccati Equation
aliases: [대수 리카티 방정식, 무한 구간의 선형 이차 최적제어, algebraic Riccati equation, ARE, infinite-horizon LQR]
kind: theorem
field: control-theory
msc: ["49N10", "15A24"]
level: undergrad
summary: 안정화가능한 계에서 끝나는 시각을 한없이 늦추면 유한 구간 문제의 최솟값은 수렴하고, 그 극한의 행렬은 대수 리카티 방정식의 양의 준정부호인 해 가운데 가장 작다. 무한 구간의 비용의 최솟값도 이 행렬로 적히고, 상수 행렬을 곱하는 되먹임이 그것을 이룬다.
requires: [matrix-riccati-differential-equation, finite-horizon-lqr, stabilizability-and-detectability, lyapunov-equation, linear-control-system, stability-of-linear-systems, positive-definite-matrix, limits-of-monotone-functions, bound-for-matrix-times-vector, piecewise-c1-function]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "§9, Theorem 9.2 (p.41)와 그 증명 (pp.41–43), Proposition 9.2 (p.43)"
    checked: original
    note: "출처는 R = I, Q = CᵀC 로 두고, 모든 처음 상태에서 비용이 유한한 제어가 있다고 가정한다. 이 항목은 그 대신 안정화가능하다고 가정한다. 안정화가능하면 출처의 가정이 성립하고, 이것은 출처의 Proposition 9.2 이다. 유한 구간의 해가 구간의 길이에 따라 커지고 유계라는 것에서 극한을 얻는 길은 출처의 증명(p.42)과 같다. 출처의 제어는 제곱적분가능한 함수이고, 이 항목의 제어는 조각마다 연속이다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§10.5 Infinite horizon regulator, pp.177–178, Example 10.5.1 (p.178), 식 (10.24)와 Example 10.5.2 (p.181), Theorem 10.6 (pp.183–184); §10.7 연습문제 10.7.4 (p.196)"
    checked: original
    note: "유한 구간의 최솟값으로 무한 구간의 비용을 아래에서 누르는 방법은 출처의 pp.177–178 과 같다. '상태가 하나인 경우'에서 a = 1 이면 출처의 Example 10.5.1(p.178)의 P = 1 + √2 이다. 출처의 Example 10.5.2 는 '비용은 0 이지만 상태가 멀어지는 경우'와 같은 계 x′ = x + u, Q = 0 이다. 연습문제 10.7.4 는 x′ = ax + u 에 비용 x² + ru² 을 매긴 문제이고, '상태가 하나인 경우'는 그 r = 1 인 경우이다. 확인 질문의 R 를 100 으로 키우는 물음은 그 문제의 r → ∞ 인 경우와 같은 발상이다. 출처의 Theorem 10.6 의 (i)의 (c), (d)는 (3)의 최적제어와 (1)의 극한을 검출가능하다는 가정까지 두고 적은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬, $Q$는 [[positive-definite-matrix|양의 준정부호]]인 $n \times n$ 행렬, $R$는 양의 정부호인 $m \times m$ 행렬이며 $G = BR^{-1}B^T$이다. $(A, B)$가 [[stabilizability-and-detectability|안정화가능]]하다고 하자. 곧 $A + BK$가 [[lyapunov-equation|후르비츠 행렬]]인 $m \times n$ 실행렬 $K$가 있다. $S_O$는 [[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]의 (4)의 $S(0) = O$인 해이다.

**대수 리카티 방정식.** $n \times n$ 실행렬 $P$에 관한 방정식
$$
A^TP + PA - PGP + Q = O
$$
를 **대수 리카티 방정식**(algebraic Riccati equation)이라 한다.

**무한 구간의 비용.** $[0, \infty)$ 위의 제어는, 모든 $T > 0$에서 $[0, T]$로 제한하면 $[0, T]$ 위의 [[linear-control-system|제어]]가 되는 $u$를 말한다. $x_0 \in \mathbb{R}^n$이고 $x$가 $u$와 $x(0) = x_0$에 대한 $x' = Ax + Bu$의 $[0, \infty)$ 위의 궤적일 때
$$
\begin{aligned}
&J_\infty(x_0, u) \\
&\quad = \lim_{T \to \infty} \int_0^T \bigl(\langle Qx, x \rangle \\
&\qquad\qquad + \langle Ru, u \rangle\bigr)\,dt
\end{aligned}
$$
라 한다. 피적분함수가 $0$ 이상이므로 극한은 $0$ 이상인 실수이거나 $\infty$이다. 다음이 성립한다.

1. (극한) $\tau$가 $\infty$로 갈 때 $S_O(\tau)$의 모든 성분은 수렴한다. 그 극한을 성분으로 하는 행렬 $P_*$는 양의 준정부호이다.
2. (가장 작은 해) $P_*$는 대수 리카티 방정식의 해이다. $\tilde P$가 이 방정식의 양의 준정부호인 해이면 $\tilde P - P_*$는 양의 준정부호이다.
3. (최솟값) 모든 $x_0 \in \mathbb{R}^n$과 $[0, \infty)$ 위의 모든 제어 $u$에서 $J_\infty(x_0, u) \ge \langle P_*x_0, x_0 \rangle$이다. 등호를 이루는 제어는, 모든 $[0, T]$에서 유한 개의 시각의 값을 무시하면 정확히 하나이고
   $$
   \begin{aligned}
   u(t) &= -R^{-1}B^TP_*x(t), \\
   x(t) &= \exp(t(A - GP_*))x_0
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, $B$ a real $n \times m$ matrix, $Q$ a positive semidefinite $n \times n$ matrix, $R$ a positive definite $m \times m$ matrix, and $G = BR^{-1}B^T$. Suppose that $(A, B)$ is stabilizable, that is, there is a real $m \times n$ matrix $K$ such that $A + BK$ is a Hurwitz matrix. $S_O$ is the solution with $S(0) = O$ in (4) of the entry on the matrix Riccati differential equation.

**The algebraic Riccati equation.** The equation
$$
A^TP + PA - PGP + Q = O
$$
for a real $n \times n$ matrix $P$ is called the **algebraic Riccati equation**.

**Cost on the infinite interval.** A control on $[0, \infty)$ is a $u$ whose restriction to $[0, T]$ is a control on $[0, T]$ for every $T > 0$. For $x_0 \in \mathbb{R}^n$ and the trajectory $x$ of $x' = Ax + Bu$ on $[0, \infty)$ for $u$ and $x(0) = x_0$ put
$$
\begin{aligned}
&J_\infty(x_0, u) \\
&\quad = \lim_{T \to \infty} \int_0^T \bigl(\langle Qx, x \rangle \\
&\qquad\qquad + \langle Ru, u \rangle\bigr)\,dt.
\end{aligned}
$$
Since the integrand is $\ge 0$, the limit is a real number $\ge 0$ or $\infty$. The following hold.

1. (Limit) As $\tau \to \infty$, all entries of $S_O(\tau)$ converge. The matrix $P_*$ whose entries are the limits is positive semidefinite.
2. (The least solution) $P_*$ is a solution of the algebraic Riccati equation. If $\tilde P$ is a positive semidefinite solution of this equation, then $\tilde P - P_*$ is positive semidefinite.
3. (Minimum) $J_\infty(x_0, u) \ge \langle P_*x_0, x_0 \rangle$ for all $x_0 \in \mathbb{R}^n$ and all controls $u$ on $[0, \infty)$. Up to values at finitely many times in each $[0, T]$, exactly one control attains equality, namely
   $$
   \begin{aligned}
   u(t) &= -R^{-1}B^TP_*x(t), \\
   x(t) &= \exp(t(A - GP_*))x_0.
   \end{aligned}
   $$
:::

## 직관

끝나는 시각이 아주 멀면, 지금 무엇을 해야 하는지는 끝이 정확히 언제인지에 거의 달려 있지 않습니다. 유한 구간의 문제에서 시간에 따라 변하던 되먹임 이득이 상수로 굳고, 미분방정식은 $P' = O$인 경우, 곧 대수방정식이 됩니다. 상수를 한 번만 계산해 두면 되므로 실제로 쓰기에 좋습니다.

남은 시간이 길수록 비용은 커집니다. 커지기만 하는 양이 수렴하려면 위에서 눌려야 하고, 그 일을 안정화가능하다는 가정이 합니다. 상태를 지수적으로 빠르게 $0$으로 보내는 되먹임이 하나라도 있으면 그 비용은 유한하고, 최솟값은 그보다 크지 않습니다.

대수 리카티 방정식은 이차방정식이므로 해가 여럿일 수 있습니다. 양의 준정부호인 해만 보아도 그렇습니다. (2)는 그 가운데 가장 작은 것이 최소 비용이라고 말합니다. 또 (3)은 상태가 $0$으로 간다고 말하지 않습니다. 비용에 들어 있지 않은 방향으로는 상태가 멀어져도 벌점을 물지 않기 때문입니다.

## 증명

:::idea
$\langle S_O(\tau)x, x \rangle$는 $\tau$에 대해 커지고, 안정하게 하는 되먹임의 비용으로 눌리므로 수렴한다. $S_O'$도 수렴하는데 $S_O$가 유계이므로 그 극한은 $O$이다. 최솟값은 유한 구간의 최솟값으로 아래에서 누르고, 상수인 해 $P_*$에 대한 비용의 항등식으로 이룬다.
:::

:::hint
대칭행렬 $S$의 성분은 이차형식의 값으로 적을 수 있습니다. $2\langle Se_j, e_k \rangle = \langle S(e_j + e_k), e_j + e_k \rangle - \langle Se_j, e_j \rangle - \langle Se_k, e_k \rangle$입니다.
:::

:::hint
함수가 수렴하고 도함수도 수렴하면 도함수의 극한은 $0$입니다. 극한이 양수라면 함수가 한없이 커지기 때문입니다.
:::

:::proof
"리카티 (n)"은 [[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]의 번호이다.

**(1)** $K$를 $A + BK$가 후르비츠 행렬이 되게 잡고 $x(t) = \exp(t(A + BK))x_0$, $u(t) = Kx(t)$라 하자. $x$는 $u$의 궤적이다. [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 $\kappa > 0$과 $C \ge 0$이 있어 $\lVert x(t) \rVert \le C\exp(-\kappa t)\lVert x_0 \rVert$이다. $\langle Qx, x \rangle + \langle RKx, Kx \rangle \le c\lVert x \rVert^2$인 실수 $c \ge 0$이 있으므로([[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]), 모든 $\tau > 0$에서 [[finite-horizon-lqr|유한 구간의 선형 이차 최적제어]]의 (1)을 $F = O$로 쓰면
$$
\begin{aligned}
&\langle S_O(\tau)x_0, x_0 \rangle \\
&\quad \le \int_0^\tau \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\quad \le \int_0^\tau cC^2\exp(-2\kappa t)\lVert x_0 \rVert^2\,dt \\
&\quad \le \frac{cC^2}{2\kappa}\lVert x_0 \rVert^2
\end{aligned}
$$
이다. 리카티 (4)에 의해 $\langle S_O(\tau)x_0, x_0 \rangle$는 $\tau$에 대하여 단조증가하므로 [[limits-of-monotone-functions|단조함수의 극한]]의 (3)에 의해 $\tau$가 $\infty$로 갈 때 수렴한다. $S_O(\tau)$는 대칭이므로 성분은
$$
\begin{aligned}
&2\langle S_Oe_j, e_k \rangle \\
&\quad = \langle S_O(e_j + e_k), e_j + e_k \rangle \\
&\qquad - \langle S_Oe_j, e_j \rangle - \langle S_Oe_k, e_k \rangle
\end{aligned}
$$
로 적히고, 따라서 모든 성분이 수렴한다. 극한 $P_*$는 대칭이고 $\langle P_*x_0, x_0 \rangle = \lim_{\tau \to \infty} \langle S_O(\tau)x_0, x_0 \rangle \ge 0$이므로 양의 준정부호이다.

**(2)** $S_O' = A^TS_O + S_OA - S_OGS_O + Q$이므로 $S_O'(\tau)$의 성분은 $L = A^TP_* + P_*A - P_*GP_* + Q$의 성분으로 수렴한다. $L$의 $(j, k)$ 성분 $\ell$이 $0$이 아니라고 하자. 그러면 $\tau_0$이 있어 $\tau \ge \tau_0$에서 $S_O'$의 $(j, k)$ 성분은 $\ell$과 부호가 같고 절댓값이 $|\ell|/2$ 이상이다. 적분하면 $S_O(\tau)$와 $S_O(\tau_0)$의 $(j, k)$ 성분의 차이의 절댓값은 $(\tau - \tau_0)|\ell|/2$ 이상이고, 이것은 성분이 수렴한다는 것에 어긋난다. 따라서 $L = O$이다.

$\tilde P$가 양의 준정부호인 해이면, 값이 $\tilde P$인 상수함수는 $S' = A^TS + SA - SGS + Q$, $S(0) = \tilde P$의 해이므로 리카티 (4)의 기호로 $S_{\tilde P}(\tau) = \tilde P$이다. 리카티 (3)을 $Q_1 = Q_2 = Q$, $F_1 = O$, $F_2 = \tilde P$로 쓰면 모든 $\tau \ge 0$에서 $\tilde P - S_O(\tau)$는 양의 준정부호이다. $\tau$를 $\infty$로 보내면 $\tilde P - P_*$가 양의 준정부호이다.

**(3)** $u$가 $[0, \infty)$ 위의 제어이고 $x$가 그 궤적이라 하자. 모든 $\tau > 0$에서
$$
\begin{aligned}
&J_\infty(x_0, u) \\
&\quad \ge \int_0^\tau \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\quad \ge \langle S_O(\tau)x_0, x_0 \rangle
\end{aligned}
$$
이므로 $J_\infty(x_0, u) \ge \langle P_*x_0, x_0 \rangle$이다.

(2)에 의해 상수함수 $P_*$는 리카티 미분방정식의 대칭인 해이다. $w = u + R^{-1}B^TP_*x$라 하면 리카티 (2)에 의해 모든 $T > 0$에서
$$
\begin{aligned}
&\int_0^T \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\quad = \langle P_*x_0, x_0 \rangle - \langle P_*x(T), x(T) \rangle \\
&\qquad + \int_0^T \langle Rw, w \rangle\,dt
\end{aligned}
$$
이다.

*이루는 제어.* $x(t) = \exp(t(A - GP_*))x_0$, $u = -R^{-1}B^TP_*x$라 하면 $x$는 $u$의 궤적이고 $w = 0$이다. 위의 식의 오른쪽은 $\langle P_*x_0, x_0 \rangle$ 이하이므로 $J_\infty(x_0, u) \le \langle P_*x_0, x_0 \rangle$이고, 앞의 부등식과 함께 등호가 성립한다.

*하나뿐이라는 것.* $J_\infty(x_0, u) = \langle P_*x_0, x_0 \rangle$라 하자. $T > 0$일 때 시각을 $T$만큼 옮긴 제어와 궤적([[linear-control-system|선형 제어계]]의 (4))에 앞의 부등식을 쓰면 $T$ 뒤의 비용은 $\langle P_*x(T), x(T) \rangle$ 이상이다. 따라서
$$
\begin{aligned}
&J_\infty(x_0, u) \\
&\quad \ge \int_0^T \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\qquad + \langle P_*x(T), x(T) \rangle \\
&\quad = \langle P_*x_0, x_0 \rangle + \int_0^T \langle Rw, w \rangle\,dt
\end{aligned}
$$
이고 $\int_0^T \langle Rw, w \rangle\,dt = 0$이다. $R$가 양의 정부호이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 $[0, T]$에서 유한 개의 시각을 빼고 $w = 0$이다. 그러면 $x$는 연속인 제어 $-R^{-1}B^TP_*x$의 궤적이고 $x' = (A - GP_*)x$, $x(0) = x_0$이므로 $x(t) = \exp(t(A - GP_*))x_0$이다. $T$는 임의이다.
:::

## 예시와 반례

:::example[상태가 하나인 경우]
$x' = ax + u$, $Q = R = 1$이라 합시다. 대수 리카티 방정식은 $2aP - P^2 + 1 = 0$이고 $P = a \pm \sqrt{a^2 + 1}$입니다. 양의 준정부호, 곧 $0$ 이상인 것은 $P_* = a + \sqrt{a^2 + 1}$ 하나입니다. 최적 되먹임은 $u = -P_*x$이고 닫힌 계는 $x' = -\sqrt{a^2 + 1}\,x$입니다. $a = 0$이면 $S_O(\tau) = \tanh \tau$이고 $\tau$가 커질 때의 극한은 $P_* = 1$입니다.
:::

:::counterexample[비용은 0 이지만 상태가 멀어지는 경우]
$x' = x + u$, $Q = 0$, $R = 1$을 봅시다. $u = 0$이면 비용이 $0$이므로 $P_* = 0$이고 최적제어는 $u = 0$입니다. 이때 상태 $e^tx_0$은 $x_0 \ne 0$이면 한없이 커집니다. 대수 리카티 방정식 $2P - P^2 = 0$의 양의 준정부호인 해는 $0$과 $2$의 둘이고, (2)대로 작은 쪽이 $P_*$입니다. 다른 해 $2$의 되먹임 $u = -2x$는 $x' = -x$를 만들어 상태를 $0$으로 보내지만 비용은 $2x_0^2$으로 더 큽니다.
:::

:::counterexample[안정화가능하지 않은 경우]
$B$가 영행렬인 $x' = x$, $Q = 1$이면 어떤 제어를 써도 비용은 $\int_0^T e^{2t}x_0^2\,dt$이고 $S_O(\tau) = (e^{2\tau} - 1)/2$는 수렴하지 않습니다. 대수 리카티 방정식 $2P + 1 = 0$의 해 $-1/2$은 양의 준정부호가 아닙니다.
:::

## 확인 질문

:::check[Q 가 영행렬이면 P_* 는 무엇인가요?]
$u = 0$의 비용이 $0$이므로 $P_* = O$입니다. $P = O$가 대수 리카티 방정식의 해라는 것도 바로 보입니다. 상태가 어떻게 움직이든 벌점이 없으므로 최적제어는 아무것도 하지 않는 것입니다.
:::

:::check[R 를 100 으로 키우면 x′ = u, Q = 1 에서 최적 되먹임은 어떻게 되나요?]
$G = 1/100$이므로 방정식은 $-P^2/100 + 1 = 0$이고 $P_* = 10$입니다. 되먹임은 $u = -\tfrac{1}{100} \cdot 10x = -x/10$입니다. $R = 1$일 때의 $u = -x$보다 약하고, 상태는 $e^{-t/10}$으로 천천히 줄어듭니다.
:::
