---
title: 준정부호 계획의 쌍대성이 어긋나는 문제들
title_en: Semidefinite Programs with Failing Duality
aliases: [쌍대 틈이 있는 준정부호 계획, 약하게 불가능한 준정부호 계획, 최적값이 도달되지 않는 준정부호 계획, duality gap example, weakly infeasible semidefinite program, unattained optimum]
kind: proposition
field: optimization
msc: ["90C22", "90C46"]
level: undergrad
summary: "준정부호 계획에서는 선형계획과 달리 두 문제의 최적값이 다를 수 있고, 값의 상한이나 하한이 도달되지 않을 수 있으며, 쌍대 문제에 최적해가 있어도 주어진 문제가 불가능할 수 있다. 2×2 와 3×3 행렬의 문제 넷에서 가능한 점, 값, 최적해를 모두 계산해 보인다. 계산은 대각성분이 0 인 준정부호 행렬의 행은 0 이라는 사실 하나로 된다."
requires: [set, real-number-arithmetic, real-order-axioms, square-root-exists, upper-bound-and-supremum, matrix, standard-inner-product, quadratic-form, positive-definite-matrix, archimedean-property, linear-program, dual-linear-program, strong-duality-theorem, cone-of-positive-semidefinite-matrices, semidefinite-program, strong-duality-for-semidefinite-programs]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "Appendix C 의 Example C.4 (A positive gap, weak infeasibility, and nonattainment), p.53; 6.6 Strong conic duality and facial reduction, Property 6.19, p.22; Property 6.21, pp.22–23"
    checked: original
    note: "(1), (2), (4)는 출처 Example C.4 의 세 문제와 같다. (4)의 둘째 등식은 출처의 X₁₂ = 1 을 이 항목의 등식 꼴에 맞추어 두 배 해 적었고, 출처의 여유 행렬에는 y₂ 자리에 y₂/2 가 있다. 세 문제가 저마다 무엇의 예인지는 Property 6.19 에 있다. 출처는 (4)와 같은 문제를 'weakly infeasible' 이라 부르고, 등식을 만족하는 행렬 전체에서 거리 t 안에 준정부호 행렬이 있다고 적는다. (3)에 쓰는 행렬 (t 1; 1 1/t) 는 Example C.4 가 (4)의 문제에서 쓰는 것이다. Property 6.19 는 최적값이 다르면 어느 쪽도 엄격히 가능하지 않다는 것과, 쌍대 문제가 엄격히 가능해도 쌍대 문제의 상한이 도달되지 않을 수 있다는 것을 적는다. (1)과 (2)의 경우이다. 또 (4)와 같은 경우에는 Property 6.21 의 뜻의 불가능의 증거가 없다고 적는다. (4)에 대한 확인 질문이 이것을 계산으로 본다. 계산은 출처의 것을 풀어 썼고, (3)과 (4)에서 어느 쪽이 엄격히 가능한지와 (4)의 쌍대 문제의 가능한 점 전체는 이 항목에서 계산했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문제 (P)와 쌍대 문제 (D), 여유 행렬 $Z(y)$, 값의 집합 $E_P$와 $E_D$, 최적해와 최적값, 쌍대 틈은 [[semidefinite-program|준정부호 계획과 쌍대 문제]]의 것이고, 엄격히 가능하다는 말은 [[strong-duality-for-semidefinite-programs|준정부호 계획의 강 쌍대성]]의 것이다. $X$의 $(j, k)$ 성분을 $x_{j,k}$로 쓴다. 다음 네 문제에서 $n$은 $3$이거나 $2$이고 $X \in \mathrm{Sym}_n(\mathbb{R})$이며 $m$은 등식의 개수이다. 목적함수와 등식의 왼쪽은 모두 $X$의 성분의 일차식이므로 $C$와 $A_i$가 하나씩 정해진다.

1. (쌍대 틈이 $1$인 문제) $n = 3$, $m = 2$이고
   $$
   \begin{aligned}
   &\text{최소화} && x_{2,2} \\
   &\text{조건} && x_{1,1} = 0, \\
   & && x_{2,2} + 2x_{1,3} = 1, \\
   & && X \succeq O
   \end{aligned}
   $$
   이면
   $$
   Z(y) = \begin{pmatrix} -y_1 & 0 & -y_2 \\ 0 & 1 - y_2 & 0 \\ -y_2 & 0 & 0 \end{pmatrix}
   $$
   이다. (P)의 최적값은 $1$이고 (D)의 최적값은 $0$이다. 두 문제가 모두 최적해를 갖는데도 쌍대 틈은 $1$이다. (P)도 (D)도 엄격히 가능하지 않다.
2. (쌍대 문제가 최적해를 갖지 않는 문제) $n = 2$, $m = 2$이고
   $$
   \begin{aligned}
   &\text{최소화} && 2x_{1,2} \\
   &\text{조건} && x_{1,1} = 0,\ x_{2,2} = 1, \\
   & && X \succeq O
   \end{aligned}
   $$
   이면 $Z(y) = \begin{pmatrix} -y_1 & 1 \\ 1 & -y_2 \end{pmatrix}$이다. (P)의 가능한 점은 $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ 하나이고 최적값은 $0$이다. $\sup E_D = 0$이지만 (D)에는 최적해가 없다. (D)는 엄격히 가능하고 (P)는 엄격히 가능하지 않다.
3. (주어진 문제가 최적해를 갖지 않는 문제) $n = 2$, $m = 1$이고
   $$
   \begin{aligned}
   &\text{최소화} && x_{1,1} \\
   &\text{조건} && 2x_{1,2} = 2, \\
   & && X \succeq O
   \end{aligned}
   $$
   이면 $Z(y) = \begin{pmatrix} 1 & -y_1 \\ -y_1 & 0 \end{pmatrix}$이다. $E_P$는 양수 전체의 집합이다. 따라서 $\inf E_P = 0$이고 (P)에는 최적해가 없다. (D)의 가능한 점은 $y_1 = 0$ 하나이고 최적값은 $0$이다. (P)는 엄격히 가능하고 (D)는 엄격히 가능하지 않다.
4. (쌍대 문제에 최적해가 있는데 불가능한 문제) $n = 2$, $m = 2$이고
   $$
   \begin{aligned}
   &\text{최소화} && 0 \\
   &\text{조건} && x_{1,1} = 0,\ 2x_{1,2} = 2, \\
   & && X \succeq O
   \end{aligned}
   $$
   이면 $Z(y) = \begin{pmatrix} -y_1 & -y_2 \\ -y_2 & 0 \end{pmatrix}$이다. (P)는 불가능하다. 그러나 모든 양수 $t$에 대하여, 두 등식을 만족하는 $Y_t \in \mathrm{Sym}_2(\mathbb{R})$와 $X_t \succeq O$가 있어 $\lVert X_t - Y_t \rVert_F = t$이다. (D)의 가능한 점은 $y_1 \le 0$이고 $y_2 = 0$인 $y$ 전체이고, 이들은 모두 최적해이며 최적값은 $0$이다.

선형계획 문제에서는 이런 일이 일어나지 않는다. [[strong-duality-theorem|강 쌍대성 정리]]의 (1)에 의해, 선형계획의 한쪽 문제가 가능하고 유계이면 두 문제가 모두 최적해를 갖고 최적값이 같다.
:::

:::english
The problem (P), the dual problem (D), the slack matrix $Z(y)$, the sets of values $E_P$ and $E_D$, optimal solutions and values, and the duality gap are as in the entry on semidefinite programs, and strictly feasible is as in the entry on strong duality for semidefinite programs. The $(j, k)$ entry of $X$ is written $x_{j,k}$. In the following four problems $n$ is $3$ or $2$, $X \in \mathrm{Sym}_n(\mathbb{R})$, and $m$ is the number of equations. The objective functions and the left-hand sides of the equations are all linear expressions in the entries of $X$, so $C$ and the $A_i$ are determined.

1. (A problem with duality gap $1$) If $n = 3$, $m = 2$ and the problem is
   $$
   \begin{aligned}
   &\text{minimize} && x_{2,2} \\
   &\text{subject to} && x_{1,1} = 0, \\
   & && x_{2,2} + 2x_{1,3} = 1, \\
   & && X \succeq O,
   \end{aligned}
   $$
   then
   $$
   Z(y) = \begin{pmatrix} -y_1 & 0 & -y_2 \\ 0 & 1 - y_2 & 0 \\ -y_2 & 0 & 0 \end{pmatrix}.
   $$
   The optimal value of (P) is $1$ and the optimal value of (D) is $0$. Although both problems have optimal solutions, the duality gap is $1$. Neither (P) nor (D) is strictly feasible.
2. (A problem whose dual has no optimal solution) If $n = 2$, $m = 2$ and the problem is
   $$
   \begin{aligned}
   &\text{minimize} && 2x_{1,2} \\
   &\text{subject to} && x_{1,1} = 0,\ x_{2,2} = 1, \\
   & && X \succeq O,
   \end{aligned}
   $$
   then $Z(y) = \begin{pmatrix} -y_1 & 1 \\ 1 & -y_2 \end{pmatrix}$. The only feasible point of (P) is $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ and the optimal value is $0$. We have $\sup E_D = 0$, but (D) has no optimal solution. (D) is strictly feasible and (P) is not.
3. (A problem that has no optimal solution itself) If $n = 2$, $m = 1$ and the problem is
   $$
   \begin{aligned}
   &\text{minimize} && x_{1,1} \\
   &\text{subject to} && 2x_{1,2} = 2, \\
   & && X \succeq O,
   \end{aligned}
   $$
   then $Z(y) = \begin{pmatrix} 1 & -y_1 \\ -y_1 & 0 \end{pmatrix}$. $E_P$ is the set of all positive numbers. Hence $\inf E_P = 0$ and (P) has no optimal solution. The only feasible point of (D) is $y_1 = 0$ and the optimal value is $0$. (P) is strictly feasible and (D) is not.
4. (An infeasible problem whose dual has an optimal solution) If $n = 2$, $m = 2$ and the problem is
   $$
   \begin{aligned}
   &\text{minimize} && 0 \\
   &\text{subject to} && x_{1,1} = 0,\ 2x_{1,2} = 2, \\
   & && X \succeq O,
   \end{aligned}
   $$
   then $Z(y) = \begin{pmatrix} -y_1 & -y_2 \\ -y_2 & 0 \end{pmatrix}$. (P) is infeasible. However, for every positive $t$ there are $Y_t \in \mathrm{Sym}_2(\mathbb{R})$ satisfying both equations and $X_t \succeq O$ with $\lVert X_t - Y_t \rVert_F = t$. The feasible points of (D) are exactly the $y$ with $y_1 \le 0$ and $y_2 = 0$, all of them are optimal solutions, and the optimal value is $0$.

This does not happen for linear programs. By (1) of the strong duality theorem, if one of the two problems of a linear program is feasible and bounded, both have optimal solutions and the optimal values are equal.
:::

## 직관

네 문제는 모두 같은 자리에서 어긋납니다. 양의 준정부호 행렬의 대각성분 하나가 $0$이면 그 행과 열이 통째로 $0$이 됩니다. $x_{1,1} = 0$이라는 등식 하나가 $x_{1,2}$나 $x_{1,3}$까지 $0$으로 묶는 것입니다. 이 묶임은 $x_{1,1} = 0$이 정확히 성립할 때에만 생깁니다. $x_{1,1}$이 아주 작은 양수 $t$이면 $x_{2,2}$를 $\tfrac{1}{t}$만큼 크게 잡아 $x_{1,2} = 1$로 만들 수 있습니다.

쌍대 문제는 등식을 조금 어긴 점까지 보고 하계를 만듭니다. (1)에서 $x_{1,1}$이 작은 양수여도 된다면 $x_{1,3} = \tfrac{1}{2}$로 잡아 $x_{2,2}$를 $0$까지 내릴 수 있습니다. 쌍대 문제의 최적값 $0$은 이 어긴 문제의 값이고, 진짜 문제의 값은 $1$입니다. (4)에서도 (P)는 불가능하지만 아주 조금만 어기면 가능해지므로, 쌍대 문제는 불가능하다는 증거를 찾지 못합니다.

(2)와 (3)은 뿔이 휘어 있어서 생기는 일입니다. 조건 $x_{1,1}x_{2,2} \ge 1$의 경계는 쌍곡선이고, 쌍곡선은 축에 한없이 다가가지만 닿지 않습니다.

## 증명

:::idea
$x_{j,j} = 0$이면 $X$의 $j$번째 행이 $0$이라는 사실을 $X$와 $Z(y)$에 되풀이해 쓴다. 최적해가 없다는 것은 값이 $0$으로 다가가는 가능한 점들과, 값이 $0$일 수 없다는 것으로 보인다.
:::

:::hint
(1)에서는 $X$의 $(1, 1)$ 성분과 $Z(y)$의 $(3, 3)$ 성분이 $0$입니다.
:::

:::hint
양수 $t$에서 $\begin{pmatrix} t & 1 \\ 1 & 1/t \end{pmatrix}$의 이차형식은 $\tfrac{1}{t}(tx_1 + x_2)^2$입니다.
:::

:::proof
[[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 (6)의 (i)에 의해, $A \succeq O$이면 $a_{j,k}^2 \le a_{j,j}a_{k,k}$이고, $a_{j,j} = 0$이면 $A$의 $j$번째 행과 열은 $0$이다. 이 사실을 (가)라 하자. 특히 대각성분에 $0$이 있는 행렬은 $q_A(e_j) = 0$이므로 양의 정부호가 아니다. $t$가 양수이면
$$
X_t = \begin{pmatrix} t & 1 \\ 1 & 1/t \end{pmatrix}
$$
의 이차형식은 $tx_1^2 + 2x_1x_2 + \dfrac{1}{t}x_2^2 = \dfrac{1}{t}(tx_1 + x_2)^2 \ge 0$이므로 $X_t \succeq O$이다. 이것을 (나)라 하자. $(1, 2)$ 성분과 $(2, 1)$ 성분이 $1$이고 나머지가 $0$인 대칭행렬과 $X$의 내적은 $2x_{1,2}$이고, 다른 성분에서도 같으므로, 네 문제의 $Z(y)$는 진술에 적은 것과 같다.

**(1)의 증명.** $X$가 (P)의 가능한 점이면 $x_{1,1} = 0$이므로 (가)에 의해 $x_{1,3} = 0$이고 $x_{2,2} = 1$이다. 따라서 가능한 점에서의 값은 모두 $1$이다. $\operatorname{diag}(0, 1, 0)$은 가능한 점이므로 최적값은 $1$이다. $b = (0, 1)$이므로 (D)의 목적함수는 $y_2$이다. $Z(y) \succeq O$이면 $(3, 3)$ 성분이 $0$이므로 (가)에 의해 $y_2 = 0$이고 값은 $0$이다. $y = (0, 0)$이면 $Z(y) = \operatorname{diag}(0, 1, 0) \succeq O$이므로 (D)의 최적값은 $0$이다. (P)의 가능한 점은 $(1, 1)$ 성분이 $0$이고 모든 $Z(y)$는 $(3, 3)$ 성분이 $0$이므로 어느 쪽도 엄격히 가능하지 않다.

**(2)의 증명.** $X$가 (P)의 가능한 점이면 $x_{1,1} = 0$이므로 $x_{1,2} = 0$이고 $x_{2,2} = 1$이다. 이 점은 실제로 가능하고 값은 $0$이며, 양의 정부호가 아니다. $b = (0, 1)$이므로 (D)의 목적함수는 $y_2$이다. $Z(y) \succeq O$이면 $-y_2 \ge 0$이고, $y_2 = 0$이면 (가)에 의해 $(2, 1)$ 성분 $1$이 $0$이어야 하므로 $y_2 < 0$이다. 한편 $t > 0$이고 $y = (-t, -\tfrac{1}{t})$이면 $Z(y) = X_t \succeq O$이므로 $-\tfrac{1}{t} \in E_D$이다. $t$를 크게 하면 이 값은 $0$에 얼마든지 가까우므로 $\sup E_D = 0$이고, $0 \notin E_D$이므로 최적해가 없다. $y = (-2, -1)$이면 $Z(y) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$의 이차형식은 $x_1^2 + (x_1 + x_2)^2$이고 $x \ne 0$에서 양수이므로 (D)는 엄격히 가능하다.

**(3)의 증명.** $X$가 (P)의 가능한 점이면 $x_{1,2} = 1$이므로 (가)에 의해 $1 \le x_{1,1}x_{2,2}$이고, $x_{1,1} \ge 0$이므로 $x_{1,1} > 0$이다. 거꾸로 $t > 0$이면 (나)의 $X_t$가 값이 $t$인 가능한 점이다. 따라서 $E_P$는 양수 전체이고, 하한 $0$은 $E_P$에 들지 않는다. $\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$은 (2)의 증명에서 본 대로 양의 정부호이고 가능한 점이다. $Z(y) \succeq O$이면 $(2, 2)$ 성분이 $0$이므로 $y_1 = 0$이고, $y_1 = 0$이면 $Z(y) = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \succeq O$이다. 값은 $2y_1 = 0$이다. $Z(y)$의 $(2, 2)$ 성분은 늘 $0$이므로 (D)는 엄격히 가능하지 않다.

**(4)의 증명.** $X \succeq O$이고 $x_{1,1} = 0$이면 (가)에 의해 $x_{1,2} = 0$이므로 $x_{1,2} = 1$일 수 없다. 곧 (P)는 불가능하다. $t > 0$이면 $Y_t = \begin{pmatrix} 0 & 1 \\ 1 & 1/t \end{pmatrix}$은 두 등식을 만족하고, (나)의 $X_t$와의 차이는 $(1, 1)$ 성분 $t$뿐이므로 $\lVert X_t - Y_t \rVert_F = t$이다. $Z(y) \succeq O$이면 $(2, 2)$ 성분이 $0$이므로 $y_2 = 0$이고 $-y_1 \ge 0$이다. 거꾸로 $y_1 \le 0$, $y_2 = 0$이면 $Z(y)$의 이차형식은 $-y_1x_1^2 \ge 0$이다. $b = (0, 2)$이므로 가능한 점에서의 값은 모두 $2y_2 = 0$이다.
:::

## 예시와 반례

:::example[(1)의 등식을 조금 풀어 보기]
(1)의 $x_{1,1} = 0$을 $x_{1,1} = t$ ($t > 0$)로 바꾸어 봅시다. $x_{1,1} = t$, $x_{1,3} = \tfrac{1}{2}$, $x_{3,3} = \tfrac{1}{4t}$이고 나머지 성분이 $0$인 $X$의 이차형식은 $tx_1^2 + x_1x_3 + \tfrac{1}{4t}x_3^2 = t\bigl(x_1 + \tfrac{1}{2t}x_3\bigr)^2$이므로 $X \succeq O$이고, $x_{2,2} + 2x_{1,3} = 1$이며, 목적함수의 값은 $0$입니다. $x_{2,2} \ge 0$이므로 이것이 최적값입니다. 최적값은 $t > 0$에서 $0$이고 $t = 0$에서 $1$입니다. 등식의 오른쪽을 아주 조금 바꾸었는데 최적값이 $1$만큼 뜁니다.
:::

:::example[(2)와 (3)에서 강 쌍대성을 읽기]
(2)에서는 (D)가 엄격히 가능하고 $E_D$가 위로 유계이므로, 준정부호 계획의 강 쌍대성의 (2)에 의해 (P)에 최적해가 있고 $\min E_P = \sup E_D$입니다. 실제로 둘 다 $0$입니다. 이 정리가 말하지 않는 것, 곧 (D)의 최적해가 이 문제에는 없습니다. (3)은 역할을 바꾼 것입니다. 엄격히 가능한 쪽이 (P)이고, 최적해가 보장되는 쪽이 (D)입니다.
:::

:::counterexample[두 문제가 모두 최적해를 갖는 것만으로 최적값이 같다고 하면]
(1)에서 두 문제는 모두 최적해를 갖지만 최적값은 $1$과 $0$입니다. 이때 최적해 $X = \operatorname{diag}(0, 1, 0)$과 $y = (0, 0)$에서 $Z(y)X = \operatorname{diag}(0, 1, 0) \ne O$입니다. 최적해 둘을 찾았더라도 $Z(y)X = O$인지 보아야 두 값이 같다는 것을 압니다.
:::

## 확인 질문

:::check[(4)에서 $Z$ 대신 $-\sum_{i=1}^{2} y_iA_i \succeq O$이고 $\langle b, y \rangle > 0$인 $y$를 찾을 수 있다면 무엇을 알 수 있는가? 그런 $y$가 있는가?]
그런 $y$가 있으면 (P)는 불가능합니다. 가능한 점 $X$가 있다면 $0 \le \langle -\sum_{i=1}^{2} y_iA_i, X \rangle = -\langle b, y \rangle < 0$이 되기 때문입니다. (4)에서는 $C = O$이므로 이 조건은 $Z(y) \succeq O$이고, 가능한 $y$에서는 $\langle b, y \rangle = 2y_2 = 0$입니다. 그런 $y$는 없습니다. (P)가 불가능한데도 이 방법으로는 불가능하다는 증거를 얻지 못합니다.
:::

:::check[(1)의 행렬 가운데 어느 것이 대각행렬이 아니라서 선형계획과 다른 일이 생기는가?]
$C$와 $A_1$은 대각행렬이고, $A_2$는 $(2, 2)$ 성분과 $(1, 3)$, $(3, 1)$ 성분이 $1$인 행렬이라 대각행렬이 아닙니다. $C$, $A_1$, $A_2$가 모두 대각행렬이면 문제는 선형계획 문제와 같고, 두 문제가 모두 가능할 때 최적값이 같습니다.
:::
