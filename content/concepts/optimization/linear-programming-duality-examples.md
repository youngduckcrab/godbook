---
title: 선형계획법의 쌍대성의 예
title_en: Examples of Linear Programming Duality
aliases: [쌍대성의 예, 선형계획 문제의 예, examples of LP duality, linear programming examples]
kind: proposition
field: optimization
msc: ["90C05", "90C46"]
level: undergrad
summary: 네 문제의 최적해를 쌍대 문제로 모두 구한다. 두 변수의 대칭 꼴 문제, 조건이 부등식 하나인 문제, 합이 1 인 0 이상의 수들 위에서 일차식의 최댓값, 세 수까지의 거리 가운데 가장 큰 것을 가장 작게 하는 문제를 다룬다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, upper-bound-and-supremum, maximum-of-finite-set, standard-basis, matrix, matrix-vector-product, transpose, standard-inner-product, componentwise-order-on-rn, linear-program, dual-linear-program, weak-duality-theorem, complementary-slackness]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, (3), p.5; (6), p.6"
    checked: original
    note: "네 문제를 푸는 데 쓰는 약 쌍대성이 (3)이다. (3)의 등식 꼴 문제와 그 쌍대 문제의 최적값이 같다는 것은, 합이 1 인 0 이상의 벡터 위에서 일차식의 최댓값이 가장 큰 성분이고 그것이 그 성분들의 상계 가운데 가장 작은 수라는 출처의 (6)과 같은 내용이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
가능한 점, 최적해, 최적값은 [[linear-program|선형계획 문제]]의 것이고 [[dual-linear-program|쌍대 문제]]는 해당 항목의 것이다. 벡터 사이의 순서는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이고, 유한 개의 수의 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값]]이다.

1. (두 변수의 대칭 꼴) $x \in \mathbb{R}^2$에 대한 문제
   $$
   \begin{aligned}
   &\text{최대화} && 3x_1 + 2x_2 \\
   &\text{조건} && x_1 + x_2 \le 4, \\
   & && 2x_1 + x_2 \le 6,\ x \ge 0
   \end{aligned}
   $$
   의 최적해는 $(2, 2)$ 하나이고 최적값은 $10$이다. 쌍대 문제의 최적해는 $(1, 1)$ 하나이다.
2. (부등식 하나) $n$이 자연수이고 $a, c \in \mathbb{R}^n$, $a > 0$이며 $\beta \ge 0$인 실수가 있다고 하자.
   $$
   \mu = \max\left\{0, \frac{c_1}{a_1}, \dots, \frac{c_n}{a_n}\right\}
   $$
   으로 두면, 조건 $\langle a, x \rangle \le \beta$, $x \ge 0$에서 $\langle c, x \rangle$를 최대화하는 문제는 최적해를 갖고 최적값은 $\beta\mu$이다. $\mu = 0$이면 $x = 0$이 최적해이고, $\mu > 0$이면 $\frac{c_k}{a_k} = \mu$인 모든 $k$에서 $\frac{\beta}{a_k}e_k$가 최적해이다.
3. (합이 $1$인 $0$ 이상의 수들) $n$이 자연수이고 $c \in \mathbb{R}^n$이라 하자. $M = \max\{c_1, \dots, c_n\}$으로 두면, 조건 $x_1 + \cdots + x_n = 1$, $x \ge 0$에서 $\langle c, x \rangle$를 최대화하는 문제의 최적값은 $M$이고, 가능한 점 $x$가 최적해인 것은 정확히 $c_k < M$인 모든 $k$에서 $x_k = 0$일 때이다. 이것을 등식 꼴로 적은 것의 쌍대 문제의 최적해는 $Me_1 \in \mathbb{R}^1$ 하나이다.
4. (가장 먼 거리를 가장 작게) $x \in \mathbb{R}^2$에 대한 문제
   $$
   \begin{aligned}
   &\text{최소화} && x_2 \\
   &\text{조건} && |x_1 - 0| \le x_2, \\
   & && |x_1 - 1| \le x_2, \\
   & && |x_1 - 5| \le x_2
   \end{aligned}
   $$
   는 선형계획 문제이고, 최적해는 $(\frac{5}{2}, \frac{5}{2})$ 하나이다. 곧 세 수 $0$, $1$, $5$까지의 거리 가운데 가장 큰 것은 수 $\frac{5}{2}$에서 가장 작고, 그 값은 $\frac{5}{2}$이다.
:::

:::english
Feasible points, optimal solutions and optimal values are those of the entry on linear programs, and dual problems are those of the entry on them. The order between vectors is the componentwise order on $\mathbb{R}^n$, and the maximum of finitely many numbers is that of the entry on maxima of finite sets.

1. (Symmetric form in two variables) For $x \in \mathbb{R}^2$, the problem
   $$
   \begin{aligned}
   &\text{maximize} && 3x_1 + 2x_2 \\
   &\text{subject to} && x_1 + x_2 \le 4, \\
   & && 2x_1 + x_2 \le 6,\ x \ge 0
   \end{aligned}
   $$
   has the single optimal solution $(2, 2)$ and optimal value $10$. The only optimal solution of the dual problem is $(1, 1)$.
2. (A single inequality) Let $n$ be a natural number, let $a, c \in \mathbb{R}^n$ with $a > 0$, and let $\beta \ge 0$ be a real number. Put
   $$
   \mu = \max\left\{0, \frac{c_1}{a_1}, \dots, \frac{c_n}{a_n}\right\}.
   $$
   Then the problem of maximizing $\langle c, x \rangle$ subject to $\langle a, x \rangle \le \beta$, $x \ge 0$ has an optimal solution, and its optimal value is $\beta\mu$. If $\mu = 0$, then $x = 0$ is an optimal solution, and if $\mu > 0$, then $\frac{\beta}{a_k}e_k$ is an optimal solution for every $k$ with $\frac{c_k}{a_k} = \mu$.
3. (Nonnegative numbers with sum $1$) Let $n$ be a natural number and $c \in \mathbb{R}^n$. Put $M = \max\{c_1, \dots, c_n\}$. The problem of maximizing $\langle c, x \rangle$ subject to $x_1 + \cdots + x_n = 1$, $x \ge 0$ has optimal value $M$, and a feasible point $x$ is an optimal solution exactly when $x_k = 0$ for every $k$ with $c_k < M$. When this problem is written in equality form, the only optimal solution of its dual problem is $Me_1 \in \mathbb{R}^1$.
4. (Making the largest distance smallest) For $x \in \mathbb{R}^2$, the problem
   $$
   \begin{aligned}
   &\text{minimize} && x_2 \\
   &\text{subject to} && |x_1 - 0| \le x_2, \\
   & && |x_1 - 1| \le x_2, \\
   & && |x_1 - 5| \le x_2
   \end{aligned}
   $$
   is a linear program, and its only optimal solution is $(\frac{5}{2}, \frac{5}{2})$. That is, the largest of the distances to the three numbers $0$, $1$, $5$ is smallest at the number $\frac{5}{2}$, and its value there is $\frac{5}{2}$.
:::

## 직관

네 문제를 푸는 순서는 같습니다. 그럴듯한 $x$를 하나 짐작하고, 값이 같은 쌍대 문제의 가능한 점 $y$를 찾습니다. 찾으면 [[weak-duality-theorem|약 쌍대성]]에 의해 끝입니다. 최적해가 더 있는지는 [[complementary-slackness|상보 여유 조건]]이 알려 줍니다.

(2)는 배낭에 가루를 담는 문제로 읽을 수 있습니다. $k$번째 가루는 한 단위의 무게가 $a_k$, 값이 $c_k$이고 배낭은 무게 $\beta$까지 견딥니다. 가루는 얼마든지 나누어 담을 수 있으므로, 값이 양수인 가루가 있으면 무게당 값 $\frac{c_k}{a_k}$가 가장 큰 가루 하나로 채우면 됩니다. 없으면 아무것도 담지 않습니다. 쌍대 문제의 변수는 무게 한 단위의 값이고 $\beta > 0$일 때 최적해는 바로 그 가장 큰 비(양수인 비가 없으면 $0$)입니다.

(3)은 확률벡터 $x$로 평균을 내면 가장 큰 성분을 넘을 수 없고, 넘지 않으면서 같아지려면 가장 큰 성분에만 확률을 주어야 한다는 말입니다.

(4)는 절댓값이 든 문제도 변수를 하나 늘려 일차부등식으로 고칠 수 있음을 보여 줍니다. $|x_1 - 5| \le x_2$는 $x_1 - 5 \le x_2$와 $5 - x_1 \le x_2$라는 두 일차부등식입니다.

## 증명

:::idea
문제마다 가능한 점 $x$와 쌍대 문제의 가능한 점 $y$를 값이 같도록 적는다. 약 쌍대성의 (2)로 둘 다 최적해이고, 다른 최적해는 상보 여유 조건의 (3)으로 찾는다.
:::

:::hint
(4)를 $-x_2$를 최대화하는 부등식 꼴의 문제로 고치면 부등식은 여섯 개입니다. $x = (\frac{5}{2}, \frac{5}{2})$에서 등호가 되는 것은 어느 둘입니까?
:::

:::proof
**(1)의 증명.** 쌍대 문제는 조건 $y_1 + 2y_2 \ge 3$, $y_1 + y_2 \ge 2$, $y \ge 0$에서 $4y_1 + 6y_2$를 최소화하는 문제이다. $(2, 2)$는 $2 + 2 = 4$, $4 + 2 = 6$이므로 주어진 문제의 가능한 점이고 값은 $10$이다. $(1, 1)$은 $1 + 2 = 3$, $1 + 1 = 2$이므로 쌍대 문제의 가능한 점이고 값은 $10$이다. 약 쌍대성의 (2)에 의해 둘 다 최적해이다.

$x$가 주어진 문제의 최적해이면, $(1, 1)$의 두 성분이 $0$이 아니므로 상보 여유 조건의 (3)의 (i)에 의해 $x_1 + x_2 = 4$, $2x_1 + x_2 = 6$이고, 따라서 $x = (2, 2)$이다. $y$가 쌍대 문제의 최적해이면, $(2, 2)$의 두 성분이 $0$이 아니므로 (3)의 (ii)에 의해 $y_1 + 2y_2 = 3$, $y_1 + y_2 = 2$이고, 따라서 $y = (1, 1)$이다.

**(2)의 증명.** $A$를 행이 $a$ 하나인 $1 \times n$ 행렬이라 하면 $Ax = \langle a, x \rangle e_1$이고 실수 $t$에서 $A^T(te_1) = ta$이다. 문제는 $A$, $\beta e_1$, $c$의 대칭 꼴이고, 쌍대 문제는 $y = te_1$로 쓰면 조건 $ta \ge c$, $t \ge 0$에서 $\beta t$를 최소화하는 문제이다. 모든 $k$에서 $\mu \ge \frac{c_k}{a_k}$이고 $a_k > 0$이므로 $\mu a \ge c$이고, $\mu \ge 0$이다. 따라서 $\mu e_1$은 쌍대 문제의 가능한 점이고 값은 $\beta\mu$이다.

$\mu = 0$이면 $x = 0$은 $0 \le \beta$이므로 가능한 점이고 값이 $0 = \beta\mu$이다. $\mu > 0$이면 최댓값 $\mu$는 $0$이 아니므로 $\frac{c_k}{a_k} = \mu$인 $k$가 있다. 그런 $k$마다 $x = \frac{\beta}{a_k}e_k$는 $x \ge 0$이고 $\langle a, x \rangle = \beta$이므로 가능한 점이며 값은 $\frac{\beta}{a_k}c_k = \beta\mu$이다. 어느 경우든 약 쌍대성의 (2)에 의해 최적해이다.

**(3)의 증명.** $A$를 모든 성분이 $1$인 $1 \times n$ 행렬이라 하면 문제는 $A$, $e_1$, $c$의 등식 꼴이고, 쌍대 문제는 $y = te_1$로 쓰면 모든 $k$에서 $t \ge c_k$라는 조건에서 $t$를 최소화하는 문제이다. 이 조건은 $t \ge M$과 같은 말이므로(유한집합의 최댓값의 (5)) 최적해는 $Me_1$ 하나이고 최적값은 $M$이다. $c_k = M$인 $k$를 하나 잡으면 $e_k$는 주어진 문제의 가능한 점이고 값이 $M$이므로, 약 쌍대성의 (2)에 의해 주어진 문제의 최적값도 $M$이다. 상보 여유 조건의 (3)의 (i)에 의해, 가능한 점 $x$가 최적해인 것은 정확히 모든 $k$에서 $x_k = 0$이거나 $M = c_k$일 때이다. $c_k \le M$이므로 이것은 $c_k < M$인 모든 $k$에서 $x_k = 0$이라는 말이다.

**(4)의 증명.** 실수 $u$, $v$에서 $|u| \le v$는 $u \le v$이고 $-u \le v$라는 것과 같은 말이다([[absolute-value|절댓값]]). 따라서 조건은 다음 여섯 부등식과 같다.
$$
\begin{aligned}
x_1 - x_2 &\le 0, & -x_1 - x_2 &\le 0, \\
x_1 - x_2 &\le 1, & -x_1 - x_2 &\le -1, \\
x_1 - x_2 &\le 5, & -x_1 - x_2 &\le -5
\end{aligned}
$$
이 여섯을 $x_1 - x_2 \le 0$, $x_1 - x_2 \le 1$, $x_1 - x_2 \le 5$, $-x_1 - x_2 \le 0$, $-x_1 - x_2 \le -1$, $-x_1 - x_2 \le -5$의 차례로 놓은 것을 $Ax \le b$라 하자. 선형계획 문제 항목의 (2)에 의해 $c = (0, -1)$로 두고 $\langle c, x \rangle = -x_2$를 최대화하는 부등식 꼴의 문제를 풀면 된다.

$x^* = (\frac{5}{2}, \frac{5}{2})$에서 $x_1 - x_2 = 0$, $-x_1 - x_2 = -5$이므로 $x^*$는 가능한 점이고 값은 $-\frac{5}{2}$이다. $y^* = \frac{1}{2}e_1 + \frac{1}{2}e_6 \in \mathbb{R}^6$은 $y^* \ge 0$이고
$$
\begin{aligned}
A^T y^* &= \tfrac{1}{2}(1, -1) + \tfrac{1}{2}(-1, -1) \\
&= (0, -1) = c, \\
\langle b, y^* \rangle &= \tfrac{1}{2} \cdot 0 + \tfrac{1}{2} \cdot (-5) = -\tfrac{5}{2}
\end{aligned}
$$
이므로 쌍대 문제의 가능한 점이고 값이 같다. 약 쌍대성의 (2)에 의해 $x^*$와 $y^*$는 최적해이다. $x$가 최적해이면 상보 여유 조건의 (3)의 (i)에 의해 첫째와 여섯째 부등식이 등식이어야 하므로 $x_1 - x_2 = 0$, $x_1 + x_2 = 5$이고 $x = x^*$이다.

마지막 문장을 보이자. 실수 $s$에서 $0$, $1$, $5$까지의 거리 가운데 가장 큰 것을 $h(s)$라 하면 $(s, h(s))$는 가능한 점이므로 $h(s) \ge \frac{5}{2}$이다. 등호가 성립하면 $(s, h(s))$가 최적해이므로 $s = \frac{5}{2}$이고, 실제로 $h(\frac{5}{2}) = \max\{\frac{5}{2}, \frac{3}{2}, \frac{5}{2}\} = \frac{5}{2}$이다.
:::

## 예시와 반례

:::example[(1)에서 우변 $4$를 조금 바꾸었을 때]
실수 $\delta$에 대하여 첫 조건을 $x_1 + x_2 \le 4 + \delta$로 바꾸어 봅시다. 쌍대 문제의 조건은 그대로이므로 $(1, 1)$은 여전히 가능한 점이고 그 값은 $10 + \delta$입니다. 두 부등식이 모두 등호가 되는 점은 $(2 - \delta, 2 + 2\delta)$이고 값은 $3(2 - \delta) + 2(2 + 2\delta) = 10 + \delta$입니다. $-1 \le \delta \le 2$이면 이 점의 두 성분이 $0$ 이상이라 가능한 점이므로 최적값은 $10 + \delta$입니다. 이 범위에서 첫 재료를 $\delta$만큼 늘리면 최적값이 $y_1 = 1$의 $\delta$배만큼 늘어납니다.
:::

:::example[(2)의 두 경우]
$a = (2, 1, 4)$, $c = (6, 2, 8)$, $\beta = 10$이면 비는 $3$, $2$, $2$이므로 $\mu = 3$이고 최적해는 $5e_1$, 최적값은 $30$입니다. $c = (-1, 0, -3)$으로 바꾸면 $\mu = 0$이고 $x = 0$이 최적해입니다. 이때 $c_2 = 0$이므로 $x = te_2$ ($0 \le t \le 10$)도 모두 최적해입니다. (2)는 최적해를 적어도 하나씩 줄 뿐 모두 적지는 않습니다.
:::

:::counterexample[(2)에서 $a = (1, 0)$으로 두었을 때]
$a > 0$이 아니면 결론이 달라질 수 있습니다. $a = (1, 0)$, $c = (1, 1)$, $\beta = 1$이면 $0$ 이상인 모든 $t$에서 $(0, t)$가 가능한 점이고 값이 $t$이므로 문제는 위로 유계가 아닙니다. 쌍대 문제의 조건은 $t \ge 1$, $0 \ge 1$, $t \ge 0$이라 불가능합니다. 무게가 없는 가루를 끝없이 담는 경우입니다.
:::

## 확인 질문

:::check[(2)에서 $\beta = 0$이면 두 문제의 최적해는 무엇입니까?]
가능한 점은 $\langle a, x \rangle \le 0$, $x \ge 0$인 $x$이고, $a > 0$이므로 $x = 0$ 하나입니다. 최적값은 $0$입니다. 쌍대 문제의 목적함수는 $0 \cdot t$라 늘 $0$이므로 $t \ge \mu$인 모든 $te_1$이 최적해입니다.
:::

:::check[(4)에서 세 수 $0$, $1$, $5$ 가운데 $1$을 $2$로 바꾸면 최적해가 바뀝니까?]
바뀌지 않습니다. $(\frac{5}{2}, \frac{5}{2})$에서 $2$까지의 거리는 $\frac{1}{2}$이라 조건을 만족하고, $y^*$는 첫째와 여섯째 부등식만 쓰므로 그대로 쌍대 문제의 가능한 점이며 값도 같습니다. 세 수 가운데 가장 작은 것과 가장 큰 것만이 답을 정합니다.
:::
