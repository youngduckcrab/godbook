---
title: 행렬 리카티 미분방정식
title_en: The Matrix Riccati Differential Equation
aliases: [리카티 방정식, 리카티 미분방정식, Riccati differential equation, RDE]
kind: theorem
field: control-theory
msc: ["34A34", "49N10"]
level: undergrad
summary: 이차 비용의 최적제어에 나오는 행렬 리카티 미분방정식은 끝 시각의 값이 양의 준정부호이면 그 앞의 모든 시각에서 해가 정확히 하나 있고, 그 값은 늘 양의 준정부호이다. 해를 쓰면 비용이 처음 상태만의 항과 제곱의 적분으로 갈라진다.
requires: [linear-control-system, piecewise-c1-function, positive-definite-matrix, invertible-matrix, matrix-valued-functions, matrix-exponential, continuously-differentiable-maps-are-locally-lipschitz, maximal-solution, maximal-solution-leaves-compact-sets, linear-system-existence-and-uniqueness, extreme-value-theorem]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "2.3.2 소절 Linear quadratic theory, Theorem 12 와 식 (2.19) (p.44)"
    checked: original
    note: "출처의 (2.19)는 E = −P 로 적은 방정식이다. 출처는 해가 [0, T] 전체에서 있다는 것이 자명하지 않다고 적고 증명은 하지 않는다(p.44). 이 항목은 (2)의 항등식으로 해의 크기를 어림하여 그 존재를 증명한다. 해가 대칭인 것을 유일성으로 보이는 방법은 출처와 같다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§10.3 A solution to the LQR problem, 식 (10.12) (p.173), 식 (10.13), Theorem 10.2 (p.174)"
    checked: original
    note: "방정식의 부호와 끝 시각의 조건이 이 항목과 같다. 출처는 해가 하나 있다고 적고 그 증명은 싣지 않으며, 해가 대칭이라는 것은 전치한 행렬도 같은 방정식을 만족한다는 것으로 설명한다(p.174)."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "§9, Corollary 9.1 (p.39), Remark 9.3 (p.40), Theorem 9.2의 증명 (p.42)"
    checked: original
    note: "출처는 R = I 이고 Q = CᵀC 인 경우를 다룬다. 출처는 최소 비용으로 행렬 PT(t)를 먼저 정하고 그것이 방정식을 만족함을 보이며, 방정식만으로는 해가 [0, T]에서 있다는 것이 자명하지 않다고 적는다(Remark 9.3). (4)의 단조성은 끝의 벌점이 0일 때 최소 비용이 구간의 길이에 따라 커진다는 p.42의 문장과 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬이다. $Q$와 $F$는 [[positive-definite-matrix|양의 준정부호]]인 $n \times n$ 행렬, $R$는 양의 정부호인 $m \times m$ 행렬이다. 양의 정부호와 양의 준정부호는 대칭행렬에만 쓰는 말이다. $R$는 가역이고
$$
G = BR^{-1}B^T
$$
라 하면 $G$는 양의 준정부호인 $n \times n$ 행렬이다. 제어와 궤적은 [[linear-control-system|선형 제어계]] $x' = Ax + Bu$의 것이다. $T$는 실수이다.

**리카티 미분방정식.** 구간 $I$에서 미분가능한 $n \times n$ [[matrix-valued-functions|행렬값 함수]] $P$에 관한 방정식
$$
\begin{aligned}
P' = {}&-A^TP - PA \\
&+ PGP - Q
\end{aligned}
$$
를 **리카티 미분방정식**(Riccati differential equation)이라 한다. 다음이 성립한다.

1. (해의 존재와 유일성) $P(T) = F$인 $(-\infty, T]$ 위의 해 $P$가 정확히 하나 있다. 모든 $t \le T$에서 $P(t)$는 양의 준정부호이다.
2. (비용의 항등식) $t_0 < t_1$이고 $P$가 $[t_0, t_1]$ 위의 리카티 미분방정식의 해이며 $P(t)$가 모두 대칭행렬이라 하자. $u$가 $[t_0, t_1]$ 위의 제어이고 $x$가 $u$의 궤적이면, $w(t) = u(t) + R^{-1}B^TP(t)x(t)$라 할 때
   $$
   \begin{aligned}
   &\int_{t_0}^{t_1} \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
   &\quad + \langle P(t_1)x(t_1), x(t_1) \rangle \\
   &= \langle P(t_0)x(t_0), x(t_0) \rangle \\
   &\quad + \int_{t_0}^{t_1} \langle Rw, w \rangle\,dt
   \end{aligned}
   $$
   이다.
3. (단조성) $Q_1$, $Q_2$, $F_1$, $F_2$가 양의 준정부호이고 $Q_2 - Q_1$과 $F_2 - F_1$도 양의 준정부호라 하자. $A$, $B$, $R$가 같고 $Q$, $F$가 각각 $Q_1$, $F_1$과 $Q_2$, $F_2$인 (1)의 해를 $P_1$, $P_2$라 하면, 모든 $t \le T$에서 $P_2(t) - P_1(t)$는 양의 준정부호이다.
4. (남은 시간으로 쓴 꼴) $[0, \infty)$에서 미분가능하고
   $$
   \begin{aligned}
   S' &= A^TS + SA - SGS + Q, \\
   S(0) &= F
   \end{aligned}
   $$
   인 행렬값 함수 $S$가 정확히 하나 있다. 이것을 $S_F$로 쓰면 (1)의 해는 $P(t) = S_F(T - t)$이다. $F = O$이면 $0 \le \tau \le \tau'$일 때 $S_O(\tau') - S_O(\tau)$는 양의 준정부호이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix and $B$ a real $n \times m$ matrix. Let $Q$ and $F$ be positive semidefinite $n \times n$ matrices and $R$ a positive definite $m \times m$ matrix. The words positive definite and positive semidefinite are used only for symmetric matrices. $R$ is invertible, and
$$
G = BR^{-1}B^T
$$
is a positive semidefinite $n \times n$ matrix. Controls and trajectories are those of the linear control system $x' = Ax + Bu$. $T$ is a real number.

**The Riccati differential equation.** The equation
$$
\begin{aligned}
P' = {}&-A^TP - PA \\
&+ PGP - Q
\end{aligned}
$$
for a differentiable $n \times n$ matrix-valued function $P$ on an interval $I$ is called the **Riccati differential equation**. The following hold.

1. (Existence and uniqueness) There is exactly one solution $P$ on $(-\infty, T]$ with $P(T) = F$. For all $t \le T$ the matrix $P(t)$ is positive semidefinite.
2. (Cost identity) Let $t_0 < t_1$ and let $P$ be a solution of the Riccati differential equation on $[t_0, t_1]$ such that all $P(t)$ are symmetric. If $u$ is a control on $[t_0, t_1]$ and $x$ is a trajectory of $u$, then with $w(t) = u(t) + R^{-1}B^TP(t)x(t)$ we have
   $$
   \begin{aligned}
   &\int_{t_0}^{t_1} \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
   &\quad + \langle P(t_1)x(t_1), x(t_1) \rangle \\
   &= \langle P(t_0)x(t_0), x(t_0) \rangle \\
   &\quad + \int_{t_0}^{t_1} \langle Rw, w \rangle\,dt.
   \end{aligned}
   $$
3. (Monotonicity) Let $Q_1$, $Q_2$, $F_1$, $F_2$ be positive semidefinite, and let $Q_2 - Q_1$ and $F_2 - F_1$ be positive semidefinite as well. If $P_1$, $P_2$ are the solutions of (1) with the same $A$, $B$, $R$ and with $Q_1$, $F_1$ and $Q_2$, $F_2$ in place of $Q$, $F$, then $P_2(t) - P_1(t)$ is positive semidefinite for all $t \le T$.
4. (In terms of the remaining time) There is exactly one matrix-valued function $S$, differentiable on $[0, \infty)$, with
   $$
   \begin{aligned}
   S' &= A^TS + SA - SGS + Q, \\
   S(0) &= F.
   \end{aligned}
   $$
   Writing it as $S_F$, the solution of (1) is $P(t) = S_F(T - t)$. If $F = O$, then $S_O(\tau') - S_O(\tau)$ is positive semidefinite for $0 \le \tau \le \tau'$.
:::

## 직관

상태가 원점에서 멀면 벌점 $\langle Qx, x \rangle$를 물고, 제어를 세게 쓰면 벌점 $\langle Ru, u \rangle$를 문다고 합시다. 끝나는 시각 $T$에는 상태에 따라 $\langle Fx, x \rangle$를 한 번 더 냅니다. 시각 $t$에 상태가 $x$일 때 앞으로 낼 벌점의 최솟값을 $\langle P(t)x, x \rangle$로 적을 수 있다면, $P$가 어떤 방정식을 따라야 할지 짐작할 수 있습니다. 그것이 리카티 방정식이고, (2)는 이 짐작이 맞음을 보여 주는 식입니다. 벌점의 합은 "처음 상태로 정해지는 몫"과 "$u$를 잘못 골라서 더 낸 몫"으로 갈라집니다.

방정식에 $PGP$라는 이차항이 있으므로 해가 유한한 시간에 폭발할 수도 있습니다. 실제로 $x' = -x^2$ 같은 방정식은 처음 값이 음수이면 폭발합니다. 끝의 값이 양의 준정부호이면 그런 일이 없습니다. $\langle P(t)x, x \rangle$는 앞으로 낼 벌점이므로 $0$ 이상이고, 제어를 전혀 하지 않았을 때의 벌점보다 크지 않기 때문입니다. 아래위로 눌린 해는 폭발할 수 없습니다.

끝의 조건이 주어지므로 이 방정식은 시간을 거꾸로 풉니다. (4)는 남은 시간 $\tau = T - t$로 바꾸어 앞으로 푸는 꼴로 적은 것입니다. 남은 시간이 길수록 낼 벌점이 많으므로 $S_O$는 커집니다.

## 증명

:::idea
(2)는 $\langle P(t)x(t), x(t) \rangle$를 미분하여 완전제곱을 만드는 계산이다. (1)은 국소해에서 시작한다. (2)에 닫힌 되먹임을 넣으면 해가 양의 준정부호임을, 제어 $0$을 넣으면 위에서 눌림을 얻고, 유계인 해는 멈추지 않는다.
:::

:::hint
$\langle Rw, w \rangle$를 전개하면 $\langle Ru, u \rangle + 2\langle B^TPx, u \rangle + \langle PGPx, x \rangle$입니다. $\tfrac{d}{dt}\langle Px, x \rangle$와 견주세요.
:::

:::hint
양의 준정부호 행렬의 성분은 대각성분으로 눌립니다. $\langle Px, y \rangle^2 \le \langle Px, x \rangle\langle Py, y \rangle$에 표준기저의 벡터를 넣으세요.
:::

:::proof
$R$가 양의 정부호이므로 가역이고([[positive-definite-matrix|양의 정부호 행렬]]의 (6)), $R^{-1}$은 대칭이다. $\langle R^{-1}y, y \rangle = \langle R(R^{-1}y), R^{-1}y \rangle \ge 0$이므로 $\langle Gx, x \rangle = \langle R^{-1}B^Tx, B^Tx \rangle \ge 0$이다. 곧 $G$는 양의 준정부호이다. "조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. 이 증명에서 $e^{tA}$는 $\exp(tA)$이다.

**(2)** $V(t) = \langle P(t)x(t), x(t) \rangle$라 하자. [[linear-control-system|선형 제어계]]의 (1)에 의해 유한 개의 $t$를 빼고 $x' = Ax + Bu$이고, $P$는 미분가능하며 방정식에 의해 도함수가 연속이므로 $V$는 조각마다 연속미분가능하다. $P$가 대칭이므로 유한 개의 $t$를 빼고
$$
\begin{aligned}
V' &= \langle P'x, x \rangle + 2\langle Px, Ax + Bu \rangle \\
&= \langle (P' + A^TP + PA)x, x \rangle \\
&\quad + 2\langle B^TPx, u \rangle \\
&= \langle PGPx, x \rangle - \langle Qx, x \rangle \\
&\quad + 2\langle B^TPx, u \rangle
\end{aligned}
$$
이다. 한편 $R$와 $R^{-1}$이 대칭이므로
$$
\begin{aligned}
&\langle Rw, w \rangle \\
&\quad = \langle Ru + B^TPx,\ u + R^{-1}B^TPx \rangle \\
&\quad = \langle Ru, u \rangle + 2\langle B^TPx, u \rangle \\
&\qquad + \langle PGPx, x \rangle
\end{aligned}
$$
이다. 두 식을 견주면 $V' + \langle Qx, x \rangle + \langle Ru, u \rangle = \langle Rw, w \rangle$이다. $[t_0, t_1]$에서 적분하고 조각 (6)을 쓰면 (2)이다.

**(4)의 존재와 유일성.** $n \times n$ 행렬의 성분 $n^2$개를 늘어놓아 $\mathbb{R}^{n^2}$의 벡터로 보면 (4)의 방정식은 연립 1계 미분방정식이다. 오른쪽의 성분은 $S$의 성분의 다항식이므로 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 함수는 국소 립시츠이다]]의 (3)에 의해 상태 변수에 대하여 국소 립시츠이다. 따라서 $S(0) = F$인 최대 해 $S : J \to M_{n \times n}$이 있고 $J$는 $0$을 품는 열린구간이다([[maximal-solution|최대 해]]의 (3)). 구간 위의 다른 해는 모두 이 최대 해의 제한이므로, $J$가 $[0, \infty)$를 포함함을 보이면 존재와 유일성이 함께 나온다.

(가) *대칭.* $Q$, $G$, $F$가 대칭이므로 $S^T$도 같은 방정식과 같은 처음 조건을 만족한다. 유일성에 의해 $S^T = S$이다.

(나) *양의 준정부호.* $\tau \in J$, $\tau > 0$이라 하고 $x_0 \in \mathbb{R}^n$이라 하자. $0 \le t \le \tau$에서 $P(t) = S(\tau - t)$라 하면 $P$는 $[0, \tau]$ 위의 대칭인 리카티 미분방정식의 해이고 $P(0) = S(\tau)$, $P(\tau) = F$이다. $t$에서의 값이 $A - GP(t)$인 행렬값 함수는 연속이므로 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)에 의해 $x' = (A - GP(t))x$, $x(0) = x_0$의 해 $x$가 $[0, \tau]$에서 있다. $u(t) = -R^{-1}B^TP(t)x(t)$라 하면 $u$는 연속인 제어이고 $Ax + Bu = (A - GP)x$이므로 $x$는 $u$의 궤적이며 (2)의 $w$는 $0$이다. 따라서 (2)에 의해
$$
\begin{aligned}
&\langle S(\tau)x_0, x_0 \rangle \\
&\quad = \int_0^\tau \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\qquad + \langle Fx(\tau), x(\tau) \rangle \ge 0
\end{aligned}
$$
이다.

(다) *위에서 누르기.* 같은 $P$에 제어 $0$을 쓰자. 궤적은 $e^{tA}x_0$이고 $\langle Rw, w \rangle \ge 0$이므로 (2)에 의해
$$
\begin{aligned}
&\langle S(\tau)x_0, x_0 \rangle \\
&\quad \le \int_0^\tau \langle Qe^{tA}x_0, e^{tA}x_0 \rangle\,dt \\
&\qquad + \langle Fe^{\tau A}x_0, e^{\tau A}x_0 \rangle
\end{aligned}
$$
이다. 오른쪽은 $\tau \in [0, \infty)$의 연속함수이다.

(라) *$J$는 위로 유계가 아니다.* $\beta = \sup J$가 실수라고 하자. $x_0$을 표준기저의 벡터 $e_1, \dots, e_n$으로 잡으면, (나), (다)와 [[extreme-value-theorem|최대·최소 정리]]에 의해 실수 $M$이 있어 $0 \le \tau < \beta$에서 $S(\tau)$의 대각성분은 $0$ 이상 $M$ 이하이다. $S(\tau)$는 양의 준정부호이므로 양의 정부호 행렬의 (5)의 (i)에 의해 $\langle S(\tau)e_k, e_j \rangle^2 \le M^2$이고, 모든 성분의 절댓값이 $M$ 이하이다. 이것은 $J$가 위로 유계이면 $S(\tau)$의 크기가 $\beta$의 왼쪽에서 한없이 커진다는 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (4)의 (i)에 어긋난다. 따라서 $J$는 $[0, \infty)$를 포함한다.

**(1)** $P$가 $(-\infty, T]$에서 리카티 미분방정식을 만족하고 $P(T) = F$인 것은 정확히 $\tau \ge 0$에서 $S(\tau) = P(T - \tau)$로 정한 $S$가 (4)의 조건을 만족할 때이다. 따라서 해는 $P(t) = S_F(T - t)$ 하나이고, (나)에 의해 $P(t)$는 양의 준정부호이다($t = T$에서는 $P(T) = F$이다).

**(3)** $t_0 < T$이고 $x_0 \in \mathbb{R}^n$이라 하자. (나)에서처럼 $P_2$로 만든 되먹임을 쓰면 $[t_0, T]$ 위의 제어 $u$와 $x(t_0) = x_0$인 궤적 $x$가 있어 $P_2$에 대한 (2)의 $w$가 $0$이다. $Q_2 - Q_1$과 $F_2 - F_1$이 양의 준정부호이므로
$$
\begin{aligned}
&\langle P_2(t_0)x_0, x_0 \rangle \\
&\quad = \int_{t_0}^{T} \bigl(\langle Q_2x, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\qquad + \langle F_2x(T), x(T) \rangle \\
&\quad \ge \int_{t_0}^{T} \bigl(\langle Q_1x, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\qquad + \langle F_1x(T), x(T) \rangle \\
&\quad \ge \langle P_1(t_0)x_0, x_0 \rangle
\end{aligned}
$$
이다. 마지막 부등식은 $P_1$에 대한 (2)이다. $t_0 = T$이면 $P_2(T) - P_1(T) = F_2 - F_1$이다.

**(4)의 단조성.** $0 < \tau < \tau'$이라 하자. $\tau = 0$이면 $S_O(0) = O$이므로 (나)이고, $\tau = \tau'$이면 분명하다. $P(t) = S_O(\tau' - t)$로 (나)의 되먹임을 만들면 $[0, \tau']$ 위의 제어 $u$와 $x(0) = x_0$인 궤적 $x$에 대하여
$$
\begin{aligned}
&\langle S_O(\tau')x_0, x_0 \rangle \\
&\quad = \int_0^{\tau'} \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\quad \ge \int_0^{\tau} \bigl(\langle Qx, x \rangle + \langle Ru, u \rangle\bigr)\,dt \\
&\quad \ge \langle S_O(\tau)x_0, x_0 \rangle
\end{aligned}
$$
이다. 마지막 부등식은 $[0, \tau]$에서 $S_O(\tau - t)$를 써서 (2)를 적용한 것이다. 이때 끝의 항은 $S_O(0) = O$이므로 $0$이다.
:::

## 예시와 반례

:::example[상태가 하나인 경우]
$x' = u$, $R = 1$이라 합시다. $G = 1$이고 $A = 0$입니다.

- $Q = 0$, $F = f \ge 0$이면 $S' = -S^2$, $S(0) = f$이므로 $S_F(\tau) = f/(1 + f\tau)$입니다. 남은 시간이 길면 천천히 움직여 비용을 얼마든지 줄일 수 있어서 $\tau$가 커지면 $0$으로 갑니다.
- $Q = 1$, $F = 0$이면 $S' = 1 - S^2$, $S(0) = 0$이므로 $S_O(\tau) = \tanh \tau$입니다. $\tau$가 커지면 증가하며 $1$로 갑니다.

둘째는 (4)의 단조성을 보여 주고, 첫째는 $F \ne O$이면 $S_F$가 감소할 수도 있음을 보여 줍니다.
:::

:::counterexample[F 가 양의 준정부호가 아닌 경우]
같은 $x' = u$, $R = 1$, $Q = 0$에서 $F = -1$로 두면 $S(\tau) = -1/(1 - \tau)$입니다. $\tau$가 $1$에 다가가면 $-\infty$로 발산하므로 $[0, \infty)$ 위의 해가 없습니다. 남은 시간이 $1$보다 길면 $x(T)$를 아주 크게 만들어 벌점을 한없이 작은 음수로 만들 수 있기 때문입니다. (1)에서 $F$에 대한 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[Q 와 F 가 모두 영행렬이면 P 는 무엇인가요?]
$P = O$입니다. 영행렬은 방정식과 끝의 조건을 만족하고, (1)에 의해 해는 하나뿐입니다. 벌점이 제어에만 있으므로 아무것도 하지 않는 것이 가장 좋고 비용은 $0$입니다.
:::

:::check[B 가 영행렬이면 리카티 방정식은 어떤 방정식이 되나요?]
$G = O$이므로 이차항이 사라지고 $P' = -A^TP - PA - Q$라는 선형 방정식이 됩니다. 제어가 상태에 영향을 주지 못하므로 (1)의 증명 (다)의 부등식이 등식이 되고, $\langle P(0)x_0, x_0 \rangle$는 $e^{tA}x_0$을 따라 낸 벌점입니다.
:::
