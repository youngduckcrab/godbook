---
title: 쌍대 문제
title_en: Dual Linear Program
aliases: [쌍대 선형계획 문제, dual problem, dual linear program, dual LP]
kind: definition
field: optimization
msc: ["90C05", "90C46"]
level: undergrad
summary: 부등식 꼴, 대칭 꼴, 등식 꼴로 적은 최대화 문제마다 조건 하나에 변수 하나, 변수 하나에 조건 하나를 맞바꾼 최소화 문제인 쌍대 문제를 정의한다. 꼴을 바꾸어 적은 뒤 쌍대 문제를 만들어도 값의 집합이 같고, 쌍대 문제의 쌍대 문제가 처음 문제임을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-vector-product, transpose, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, polyhedron, linear-program]
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, (2), p.5; (7)–(8), p.6"
    checked: original
    note: "출처의 (2)가 이 항목의 대칭 꼴의 쌍대 문제이다. 출처는 yᵀA ≥ cᵀ 로 쓰고 Aᵀy ≥ c 로 써도 같다고 적는다. p.6 은 (7)을 general form(등식 조건과 부호 제한이 없는 변수가 있는 꼴)의 문제라 부르고 (8)을 그 쌍대 문제로 든다. 이 항목의 다른 두 꼴도 등식 조건에는 부호 제한이 없는 변수가 맞서는 같은 모양이다."
  - ref: allamigeon-katz-convex-polyhedra
    loc: "2. Polyhedra, Linear Programming and Duality, DualLP(A, b, c)와 (1), p.4"
    checked: original
    note: "출처의 DualLP(A, b, c)는 max ⟨b, u⟩, 조건 Aᵀu = c, u ≥ 0 이고, 최소화 문제 min ⟨c, x⟩, 조건 Ax ≥ b 의 쌍대 문제이다. 이 항목의 부등식 꼴의 쌍대 문제에서 최대화와 최소화를 맞바꾼 것이다. 쌍대 문제의 조건을 블록 행렬의 부등식 하나로 고쳐 쓰는 (1)과, 목적함수의 부호를 바꾸는 말이 같은 쪽에 있다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. 부등식 꼴, 대칭 꼴, 등식 꼴, 가능한 점, 값의 집합, 최적해는 [[linear-program|선형계획 문제]]의 것이고, $A^T$는 [[transpose|전치행렬]], 벡터 사이의 순서는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다.

**쌍대 문제.** $A$, $b$, $c$로 적은 최대화 문제의 **쌍대 문제**(dual problem)를 꼴마다 다음 최소화 문제로 정한다. 쌍대 문제의 변수는 $y \in \mathbb{R}^m$이다. 쌍대 문제와 나란히 말할 때 처음의 최대화 문제를 **주어진 문제**(primal problem)라 한다.

- 주어진 문제가 부등식 꼴(조건 $Ax \le b$)이면
  $$
  \begin{aligned}
  &\text{최소화} && \langle b, y \rangle \\
  &\text{조건} && A^T y = c,\ y \ge 0
  \end{aligned}
  $$
- 주어진 문제가 대칭 꼴(조건 $Ax \le b$, $x \ge 0$)이면
  $$
  \begin{aligned}
  &\text{최소화} && \langle b, y \rangle \\
  &\text{조건} && A^T y \ge c,\ y \ge 0
  \end{aligned}
  $$
- 주어진 문제가 등식 꼴(조건 $Ax = b$, $x \ge 0$)이면
  $$
  \begin{aligned}
  &\text{최소화} && \langle b, y \rangle \\
  &\text{조건} && A^T y \ge c
  \end{aligned}
  $$

셋 다 다면체 위의 최소화 문제이므로 선형계획 문제이다. 쌍대 문제는 다면체와 목적함수가 아니라 꼴과 $A$, $b$, $c$에 대하여 정해진다. 같은 문제를 다른 $A$, $b$로 적으면 쌍대 문제의 변수의 개수부터 달라질 수 있다.

다음이 성립한다.

1. (대칭 꼴과 부등식 꼴) $A$, $b$, $c$의 대칭 꼴의 문제를 선형계획 문제 항목의 (3)의 (i)로 부등식 꼴로 고치고 그 쌍대 문제를 만들자. 변수는 $y \frown w$ ($y \in \mathbb{R}^m$, $w \in \mathbb{R}^n$)이다. $y \frown w$가 이 문제의 가능한 점인 것은 정확히 $y$가 대칭 꼴의 쌍대 문제의 가능한 점이고 $w = A^T y - c$일 때이고, 이때 두 문제에서의 값은 모두 $\langle b, y \rangle$이다. 따라서 두 쌍대 문제의 값의 집합은 같다.
2. (등식 꼴과 부등식 꼴) $A$, $b$, $c$의 등식 꼴의 문제를 선형계획 문제 항목의 (3)의 (ii)로 부등식 꼴로 고치고 그 쌍대 문제를 만들자. 변수는 $(u \frown v) \frown w$ ($u, v \in \mathbb{R}^m$, $w \in \mathbb{R}^n$)이다. $(u \frown v) \frown w$가 가능한 점이면 $y = u - v$는 등식 꼴의 쌍대 문제의 가능한 점이고 값이 같다. 등식 꼴의 쌍대 문제의 가능한 점은 모두 이렇게 얻어진다. 따라서 두 쌍대 문제의 값의 집합은 같다.
3. (쌍대 문제의 쌍대 문제) 쌍대 문제를 목적함수의 부호를 바꾸어 최대화 문제로 고치고 그 쌍대 문제를 만들면 주어진 문제가 나온다. 자세히는 다음과 같다.
   - (i) 부등식 꼴의 쌍대 문제를 고친 "$\langle -b, y \rangle$를 최대화, 조건 $A^T y = c$, $y \ge 0$"은 $A^T$, $c$, $-b$의 등식 꼴의 문제이고, 그 쌍대 문제는 "$\langle c, z \rangle$를 최소화, 조건 $Az \ge -b$"이다. $z$가 이 문제의 가능한 점인 것은 정확히 $x = -z$가 주어진 문제의 가능한 점일 때이고 $\langle c, z \rangle = -\langle c, x \rangle$이다. $z$가 최적해인 것은 정확히 $-z$가 주어진 문제의 최적해일 때이다.
   - (ii) 대칭 꼴의 쌍대 문제를 고친 "$\langle -b, y \rangle$를 최대화, 조건 $(-A^T)y \le -c$, $y \ge 0$"은 $-A^T$, $-c$, $-b$의 대칭 꼴의 문제이고, 그 쌍대 문제는 "$\langle -c, x \rangle$를 최소화, 조건 $Ax \le b$, $x \ge 0$"이다. 이 문제는 주어진 문제와 가능한 점이 같고 최적해가 같다.
   - (iii) 등식 꼴의 쌍대 문제를 고친 "$\langle -b, y \rangle$를 최대화, 조건 $(-A^T)y \le -c$"는 $-A^T$, $-c$, $-b$의 부등식 꼴의 문제이고, 그 쌍대 문제는 "$\langle -c, x \rangle$를 최소화, 조건 $Ax = b$, $x \ge 0$"이다. 이 문제는 주어진 문제와 가능한 점이 같고 최적해가 같다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. Inequality form, symmetric form, equality form, feasible points, sets of values and optimal solutions are those of the entry on linear programs, $A^T$ is the transpose, the order between vectors is the componentwise order on $\mathbb{R}^n$, and $\langle \cdot, \cdot \rangle$ is the standard inner product.

**The dual problem.** The **dual problem** of a maximization problem written with $A$, $b$, $c$ is defined, for each form, to be the following minimization problem. The variable of the dual problem is $y \in \mathbb{R}^m$. When speaking of it together with its dual problem, the original maximization problem is called the **primal problem**.

- If the primal problem is in inequality form (condition $Ax \le b$),
  $$
  \begin{aligned}
  &\text{minimize} && \langle b, y \rangle \\
  &\text{subject to} && A^T y = c,\ y \ge 0
  \end{aligned}
  $$
- If the primal problem is in symmetric form (conditions $Ax \le b$, $x \ge 0$),
  $$
  \begin{aligned}
  &\text{minimize} && \langle b, y \rangle \\
  &\text{subject to} && A^T y \ge c,\ y \ge 0
  \end{aligned}
  $$
- If the primal problem is in equality form (conditions $Ax = b$, $x \ge 0$),
  $$
  \begin{aligned}
  &\text{minimize} && \langle b, y \rangle \\
  &\text{subject to} && A^T y \ge c
  \end{aligned}
  $$

All three are minimization problems over polyhedra, hence linear programs. The dual problem is determined not by the polyhedron and the objective function but by the form and $A$, $b$, $c$. If the same problem is written with a different $A$ and $b$, even the number of variables of the dual problem may change.

The following hold.

1. (Symmetric and inequality forms) Rewrite the problem in symmetric form for $A$, $b$, $c$ in inequality form by (3)(i) of the entry on linear programs, and take its dual problem. Its variable is $y \frown w$ ($y \in \mathbb{R}^m$, $w \in \mathbb{R}^n$). The vector $y \frown w$ is a feasible point of this problem exactly when $y$ is a feasible point of the dual problem of the symmetric form and $w = A^T y - c$, and then the value in both problems is $\langle b, y \rangle$. Hence the two dual problems have the same set of values.
2. (Equality and inequality forms) Rewrite the problem in equality form for $A$, $b$, $c$ in inequality form by (3)(ii) of the entry on linear programs, and take its dual problem. Its variable is $(u \frown v) \frown w$ ($u, v \in \mathbb{R}^m$, $w \in \mathbb{R}^n$). If $(u \frown v) \frown w$ is a feasible point, then $y = u - v$ is a feasible point of the dual problem of the equality form with the same value. Every feasible point of the dual problem of the equality form is obtained in this way. Hence the two dual problems have the same set of values.
3. (The dual problem of the dual problem) If the dual problem is turned into a maximization problem by changing the sign of the objective function and the dual problem of that is taken, the primal problem results. In detail:
   - (i) The dual problem of the inequality form becomes "maximize $\langle -b, y \rangle$ subject to $A^T y = c$, $y \ge 0$", which is the problem in equality form for $A^T$, $c$, $-b$, and its dual problem is "minimize $\langle c, z \rangle$ subject to $Az \ge -b$". A vector $z$ is a feasible point of this problem exactly when $x = -z$ is a feasible point of the primal problem, and $\langle c, z \rangle = -\langle c, x \rangle$. The vector $z$ is an optimal solution exactly when $-z$ is an optimal solution of the primal problem.
   - (ii) The dual problem of the symmetric form becomes "maximize $\langle -b, y \rangle$ subject to $(-A^T)y \le -c$, $y \ge 0$", which is the problem in symmetric form for $-A^T$, $-c$, $-b$, and its dual problem is "minimize $\langle -c, x \rangle$ subject to $Ax \le b$, $x \ge 0$". This problem has the same feasible points and the same optimal solutions as the primal problem.
   - (iii) The dual problem of the equality form becomes "maximize $\langle -b, y \rangle$ subject to $(-A^T)y \le -c$", which is the problem in inequality form for $-A^T$, $-c$, $-b$, and its dual problem is "minimize $\langle -c, x \rangle$ subject to $Ax = b$, $x \ge 0$". This problem has the same feasible points and the same optimal solutions as the primal problem.
:::

## 직관

최대화 문제의 최적값이 얼마나 클 수 있는지 위에서 누르고 싶다고 합시다. 조건 $Ax \le b$의 각 부등식에 $0$ 이상인 수 $y_1, \dots, y_m$을 곱해 더하면 $\langle A^T y, x \rangle \le \langle b, y \rangle$라는 새 부등식이 나옵니다. 왼쪽이 마침 $\langle c, x \rangle$이면, 곧 $A^T y = c$이면 $\langle b, y \rangle$가 목적함수의 상계입니다. 이런 상계 가운데 가장 작은 것을 찾는 문제가 부등식 꼴의 쌍대 문제입니다.

나머지 두 꼴도 같은 물음에서 나옵니다. $x \ge 0$을 알고 있으면 왼쪽의 계수가 $c$보다 커도 상계로 쓸 수 있으므로 $A^T y = c$가 $A^T y \ge c$로 느슨해집니다. 조건이 등식 $Ax = b$이면 음수를 곱해도 등식이 유지되므로 $y \ge 0$이 필요 없습니다. 정리하면 다음과 같습니다.

| 주어진 문제 | 쌍대 문제 |
|---|---|
| 조건 $(Ax)_i \le b_i$ | 변수 $y_i \ge 0$ |
| 조건 $(Ax)_i = b_i$ | 변수 $y_i$에 부호 제한 없음 |
| 변수 $x_k \ge 0$ | 조건 $(A^T y)_k \ge c_k$ |
| 변수 $x_k$에 부호 제한 없음 | 조건 $(A^T y)_k = c_k$ |

재료로 물건을 만드는 문제에서 $y_i$는 $i$번째 재료 한 단위에 매긴 값으로 읽을 수 있습니다. 조건 $A^T y \ge c$는 물건을 만드는 데 드는 재료의 값이 그 물건의 이익 이상이라는 것이고, 쌍대 문제는 가진 재료 전체의 값 $\langle b, y \rangle$를 이 조건 아래에서 가장 작게 매기는 문제입니다.

## 증명

**쌍대 문제가 선형계획 문제라는 것.** $A^T y \ge c$는 $(-A^T)y \le -c$와 같은 말이다(성분별 순서의 (2)의 (iii)). 따라서 [[polyhedron|다면체]]의 정의와 (4)의 (ii)에 의해 세 조건의 해집합은 $\mathbb{R}^m$의 다면체이다.

**(1)의 증명.** 고친 문제의 행렬은 $B = \begin{pmatrix} A \\ -I_n \end{pmatrix}$, 우변은 $b \frown 0$이다. 다면체의 (1)의 (iv)와 $(-I_n)^T w = -w$에 의해 $B^T(y \frown w) = A^T y - w$이고, 성분별 순서의 (7)에 의해 $y \frown w \ge 0$은 $y \ge 0$이고 $w \ge 0$이라는 말이다. 따라서 $y \frown w$가 가능한 점인 것은 정확히
$$
y \ge 0, \quad w \ge 0, \quad w = A^T y - c
$$
일 때, 곧 $y \ge 0$, $A^T y \ge c$이고 $w = A^T y - c$일 때이다. 값은 [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (iii)에 의해 $\langle b \frown 0, y \frown w \rangle = \langle b, y \rangle$이다.

**(2)의 증명.** 고친 문제의 행렬은 $B = \begin{pmatrix} A \\ -A \\ -I_n \end{pmatrix}$, 우변은 $(b \frown (-b)) \frown 0$이다. 다면체의 (1)의 (iv)를 두 번 쓰면
$$
B^T((u \frown v) \frown w) = A^T u - A^T v - w
$$
이므로, $(u \frown v) \frown w$가 가능한 점인 것은 정확히 $u, v, w \ge 0$이고 $A^T(u - v) - w = c$일 때이다. 이때 $y = u - v$는 $A^T y = c + w \ge c$를 만족하고, 값은 $\langle b, u \rangle - \langle b, v \rangle = \langle b, y \rangle$이다. 거꾸로 $A^T y \ge c$이면 성분별 순서의 (8)에 의해 $y = u - v$인 $u \ge 0$, $v \ge 0$이 있고, $w = A^T y - c \ge 0$으로 두면 $(u \frown v) \frown w$는 가능한 점이다.

**(3)의 증명.** 쌍대 문제를 목적함수의 부호를 바꾸어 최대화 문제로 고쳐도 가능한 점과 최적해가 같다는 것은 선형계획 문제 항목의 (2)이다. 전치행렬의 (1)에 의해 $(A^T)^T = A$이고 $(-A^T)^T = -A$이다.

(i) $A^T$, $c$, $-b$의 등식 꼴의 문제의 쌍대 문제는 정의에 의해 $\langle c, z \rangle$를 최소화하고 조건이 $(A^T)^T z \ge -b$, 곧 $Az \ge -b$인 문제이다. $x = -z$로 두면 $Az \ge -b$는 $Ax \le b$와 같은 말이고 $\langle c, z \rangle = -\langle c, x \rangle$이다. 따라서 $z$의 값이 가능한 점들의 값 가운데 가장 작은 것은 정확히 $x$의 값이 주어진 문제에서 가장 클 때이다.

(ii) $-A^T$, $-c$, $-b$의 대칭 꼴의 문제의 쌍대 문제는 $\langle -c, x \rangle$를 최소화하고 조건이 $(-A^T)^T x \ge -b$, $x \ge 0$인 문제이다. $-Ax \ge -b$는 $Ax \le b$와 같은 말이므로 가능한 점이 주어진 문제와 같다. $\langle -c, x \rangle$를 최소화하는 문제와 $\langle c, x \rangle$를 최대화하는 문제는 선형계획 문제 항목의 (2)에 의해 최적해가 같다.

(iii) $-A^T$, $-c$, $-b$의 부등식 꼴의 문제의 쌍대 문제는 $\langle -c, x \rangle$를 최소화하고 조건이 $(-A^T)^T x = -b$, $x \ge 0$인 문제이다. $-Ax = -b$는 $Ax = b$와 같은 말이므로 (ii)와 같이 결론을 얻는다.

## 예시와 반례

:::example[두 변수의 대칭 꼴 문제와 그 쌍대 문제]
조건 $x_1 + x_2 \le 4$, $2x_1 + x_2 \le 6$, $x \ge 0$에서 $3x_1 + 2x_2$를 최대화하는 문제는
$$
\begin{gathered}
A = \begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix}, \\
b = (4, 6), \quad c = (3, 2)
\end{gathered}
$$
의 대칭 꼴입니다. 쌍대 문제는 조건 $y_1 + 2y_2 \ge 3$, $y_1 + y_2 \ge 2$, $y \ge 0$에서 $4y_1 + 6y_2$를 최소화하는 문제입니다. $A$의 열이 쌍대 문제의 조건의 계수가 됩니다. 앞 문제의 조건에 $y_1 = 0$, $y_2 = 2$를 곱해 더하면 $4x_1 + 2x_2 \le 12$이고, $x_1 \ge 0$이므로 $3x_1 + 2x_2 \le 12$입니다. $y = (0, 2)$는 가능한 점이고 그 값이 $12$입니다.
:::

:::example[부등식을 한 번 더 적었을 때]
$n = 1$이고 조건 $x_1 \le 1$에서 $x_1$을 최대화하는 부등식 꼴의 문제를 생각합시다. 쌍대 문제는 조건 $y_1 = 1$, $y_1 \ge 0$에서 $y_1$을 최소화하는 문제이고 가능한 점은 하나입니다. 같은 부등식을 두 번 적으면 가능한 점은 그대로이지만, 쌍대 문제는 조건 $y_1 + y_2 = 1$, $y \ge 0$에서 $y_1 + y_2$를 최소화하는 문제가 되고 가능한 점은 선분 하나를 이룹니다. 쌍대 문제가 가능한 점의 집합만으로 정해지지 않는 예입니다. 두 쌍대 문제의 최적값은 모두 $1$입니다.
:::

:::counterexample[대칭 꼴에서 $x \ge 0$을 빼먹고 만든 쌍대 문제]
$m = n = 1$, $A = \begin{pmatrix} 1 \end{pmatrix}$, $b = 0$, $c = -e_1$이라 합시다. 대칭 꼴의 문제는 $x_1 \le 0$, $x_1 \ge 0$에서 $-x_1$을 최대화하는 것이라 최적값이 $0$이고, 쌍대 문제 "조건 $y_1 \ge -1$, $y_1 \ge 0$에서 $0$을 최소화"는 가능합니다. 부등식 꼴의 규칙을 잘못 써서 조건을 $y_1 = -1$, $y_1 \ge 0$으로 적으면 불가능한 문제가 됩니다. $x \ge 0$이 빠진 문제, 곧 $x_1 \le 0$에서 $-x_1$을 최대화하는 문제는 위로 유계가 아닌 다른 문제입니다.
:::

## 확인 질문

:::check[$A$의 $i$번째 행이 영벡터이면 부등식 꼴의 쌍대 문제에서 $y_i$는 어떤 구실을 합니까?]
$A^T$의 $i$번째 열이 영벡터이므로 조건 $A^T y = c$에 $y_i$가 나타나지 않고, $y_i$에는 $y_i \ge 0$만 남습니다. 목적함수에서는 $b_i y_i$로 나타납니다. $b_i \ge 0$이면 $y_i = 0$으로 두는 것이 가장 작고, $b_i < 0$이면 가능한 점이 하나라도 있을 때 $y_i$를 키워 값을 끝없이 작게 할 수 있습니다. $b_i < 0$인 경우는 주어진 문제에 $0 \le b_i$라는 거짓인 조건이 있는 경우입니다.
:::

:::check[등식 꼴의 문제에서 조건 $Ax = b$의 $i$번째 등식의 양변에 $-1$을 곱하면 쌍대 문제는 어떻게 바뀝니까?]
$A$의 $i$번째 행과 $b_i$의 부호가 바뀌므로 쌍대 문제에서는 $y_i$가 있던 자리마다 $-y_i$가 놓입니다. $y$의 $i$번째 값의 부호를 바꾸는 것이 두 쌍대 문제의 가능한 점을 값이 같도록 짝지어 줍니다. $y_i$에 부호 제한이 없으므로 이렇게 바꾸어도 됩니다. 부등식 꼴에서는 $y_i \ge 0$이라 같은 일을 할 수 없고, 실제로 부등식에 $-1$을 곱하면 방향이 바뀌어 다른 조건이 됩니다.
:::
