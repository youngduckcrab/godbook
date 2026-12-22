---
title: 상보 여유 조건
title_en: Complementary Slackness
aliases: [상보 여유성, 상보성 조건, complementary slackness, complementarity]
kind: theorem
field: optimization
msc: ["90C05", "90C46"]
level: undergrad
summary: 주어진 문제의 가능한 점 x 와 쌍대 문제의 가능한 점 y 가 모두 최적해인 것은 정확히, 부등식마다 등호가 성립하거나 맞은편 변수가 0 일 때이다. 이것으로 한쪽 최적해를 알 때 다른 쪽 최적해를 모두 구하고, 가능한 점 하나가 최적해인지를 판정한다.
requires: [real-number-arithmetic, matrix, transpose, standard-inner-product, componentwise-order-on-rn, linear-program, dual-linear-program, weak-duality-theorem, strong-duality-theorem]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "7 Proving Tucker’s Theorem from Gordan’s Theorem, (47)과 (48), p.17"
    checked: original
    note: "출처는 대칭 꼴에서 x, y 가 최적해인 것은 cᵀx = yᵀAx = yᵀb 일 때이고 그것이 (47), 성분으로 쓰면 (48)이라고 적는다. (1)의 (ii)가 이것이다. 출처의 Proposition 10 은 자리마다 정확히 한쪽만 0 인 최적해의 쌍이 있다는 것이고, 이 항목은 그것을 다루지 않는다."
  - ref: forsgren-wright-lp-optimality
    loc: "3. Multipliers and optimality, Proposition 3.2, p.4; complementarity 의 정의와 Proposition 3.3, p.5"
    checked: original
    note: "출처의 Proposition 3.2 는 조건을 만족하는 λ 가 있으면 최적해라는 것(이 항목의 (2)의 한 방향)이고, Proposition 3.3 은 λᵀb 가 최적값일 때 가능한 점이 최적해인 것은 정확히 조건이 성립할 때라는 것((3)의 (i))이다. 출처의 문제는 등식 조건과 부등식 조건이 섞인 최소화 문제이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. 주어진 문제는 $A$, $b$, $c$의 부등식 꼴, 대칭 꼴, 등식 꼴 가운데 하나의 최대화 문제([[linear-program|선형계획 문제]])이고, 그 [[dual-linear-program|쌍대 문제]]를 함께 생각한다. 벡터 $v$의 $i$번째 값을 $(v)_i$로도 쓴다.

**상보 여유 조건.** $x$가 주어진 문제의 가능한 점이고 $y$가 쌍대 문제의 가능한 점이라 하자. 다음 두 조건을 생각한다.

- 모든 $i \in \{1, \dots, m\}$에서 $y_i = 0$이거나 $(Ax)_i = b_i$이다.
- 모든 $k \in \{1, \dots, n\}$에서 $x_k = 0$이거나 $(A^T y)_k = c_k$이다.

이 두 조건이 모두 성립할 때 $x$와 $y$가 **상보 여유 조건**(complementary slackness)을 만족한다고 한다. 부등식 꼴에서는 둘째 조건이, 등식 꼴에서는 첫째 조건이 늘 성립하므로 나머지 하나만 확인하면 된다.

다음은 세 꼴 모두에서 성립한다.

1. (최적해의 쌍) $x$가 주어진 문제의 가능한 점이고 $y$가 쌍대 문제의 가능한 점이면, $x$와 $y$가 모두 최적해인 것은 정확히 $x$와 $y$가 상보 여유 조건을 만족할 때이다. 꼴마다 적으면 조건은 다음과 같다.
   - (i) 부등식 꼴: 모든 $i$에서 $y_i = 0$이거나 $(Ax)_i = b_i$이다.
   - (ii) 대칭 꼴: 모든 $i$에서 $y_i = 0$이거나 $(Ax)_i = b_i$이고, 모든 $k$에서 $x_k = 0$이거나 $(A^T y)_k = c_k$이다.
   - (iii) 등식 꼴: 모든 $k$에서 $x_k = 0$이거나 $(A^T y)_k = c_k$이다.
2. (가능한 점 하나의 판정) 주어진 문제의 가능한 점 $x$가 최적해인 것은 정확히 $x$와 함께 상보 여유 조건을 만족하는 쌍대 문제의 가능한 점 $y$가 있을 때이다. 쌍대 문제의 가능한 점 $y$가 최적해인 것은 정확히 $y$와 함께 상보 여유 조건을 만족하는 주어진 문제의 가능한 점 $x$가 있을 때이다.
3. (한쪽 최적해를 알 때)
   - (i) $y^*$가 쌍대 문제의 최적해이면, 주어진 문제의 가능한 점 $x$가 최적해인 것은 정확히 $x$와 $y^*$가 상보 여유 조건을 만족할 때이다.
   - (ii) $x^*$가 주어진 문제의 최적해이면, 쌍대 문제의 가능한 점 $y$가 최적해인 것은 정확히 $x^*$와 $y$가 상보 여유 조건을 만족할 때이다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. The primal problem is a maximization problem in one of the inequality, symmetric and equality forms for $A$, $b$, $c$, and we consider its dual problem together with it. The $i$-th value of a vector $v$ is also written $(v)_i$.

**Complementary slackness.** Let $x$ be a feasible point of the primal problem and $y$ a feasible point of the dual problem. Consider the following two conditions.

- For every $i \in \{1, \dots, m\}$, $y_i = 0$ or $(Ax)_i = b_i$.
- For every $k \in \{1, \dots, n\}$, $x_k = 0$ or $(A^T y)_k = c_k$.

When both conditions hold, $x$ and $y$ are said to satisfy **complementary slackness**. In inequality form the second condition always holds, and in equality form the first always holds, so only the other one needs to be checked.

The following hold for all three forms.

1. (Pairs of optimal solutions) If $x$ is a feasible point of the primal problem and $y$ a feasible point of the dual problem, then both $x$ and $y$ are optimal solutions exactly when $x$ and $y$ satisfy complementary slackness. For each form the condition reads as follows.
   - (i) Inequality form: for every $i$, $y_i = 0$ or $(Ax)_i = b_i$.
   - (ii) Symmetric form: for every $i$, $y_i = 0$ or $(Ax)_i = b_i$, and for every $k$, $x_k = 0$ or $(A^T y)_k = c_k$.
   - (iii) Equality form: for every $k$, $x_k = 0$ or $(A^T y)_k = c_k$.
2. (Testing a single feasible point) A feasible point $x$ of the primal problem is an optimal solution exactly when there is a feasible point $y$ of the dual problem that satisfies complementary slackness together with $x$. A feasible point $y$ of the dual problem is an optimal solution exactly when there is a feasible point $x$ of the primal problem that satisfies complementary slackness together with $y$.
3. (When an optimal solution of one problem is known)
   - (i) If $y^*$ is an optimal solution of the dual problem, a feasible point $x$ of the primal problem is an optimal solution exactly when $x$ and $y^*$ satisfy complementary slackness.
   - (ii) If $x^*$ is an optimal solution of the primal problem, a feasible point $y$ of the dual problem is an optimal solution exactly when $x^*$ and $y$ satisfy complementary slackness.
:::

## 직관

[[weak-duality-theorem|약 쌍대성]]의 (1)은 두 값의 차이가 부등식마다 남은 여유에 맞은편 변수를 곱해 더한 것이라고 말합니다. 더하는 수가 모두 $0$ 이상이므로 합이 $0$이려면 하나하나가 $0$이어야 합니다. 여유가 있으면 맞은편 변수가 $0$이고, 맞은편 변수가 양수이면 여유가 없습니다. 이것이 상보 여유 조건입니다.

재료의 값으로 읽으면 남아도는 재료의 값은 $0$이고, 값이 매겨진 재료는 남김없이 쓰입니다. 또 만드는 데 드는 재료의 값이 이익보다 큰 물건은 만들지 않습니다.

계산에서는 부등식 문제를 연립방정식으로 바꾸어 줍니다. 쌍대 문제의 최적해 $y^*$를 알면, $y^*_i > 0$인 $i$마다 등식 $(Ax)_i = b_i$를 얻습니다. 여기에 가능한 점이라는 조건을 더하면 주어진 문제의 최적해가 모두 나옵니다.

조건은 "적어도 한쪽이 $0$"이고 "정확히 한쪽이 $0$"이 아닙니다. 여유와 맞은편 변수가 함께 $0$이어도 됩니다.

## 증명

:::idea
[[strong-duality-theorem|강 쌍대성 정리]]의 (2)에 의해 둘 다 최적해라는 것은 두 값의 차이가 $0$이라는 것이다. 그 차이는 $0$ 이상인 벡터끼리의 내적이고, 이런 내적이 $0$인 것은 자리마다 적어도 한쪽이 $0$일 때이다.
:::

:::hint
$b - Ax \ge 0$이고 $y \ge 0$일 때 $\langle b - Ax, y \rangle = 0$은 성분마다 무엇을 말합니까? [[componentwise-order-on-rn|성분별 순서]]의 (5)를 보세요.
:::

:::proof
**(1)의 증명.** 부등식 꼴이면 $A^T y = c$이므로 둘째 조건이 늘 성립하고, 등식 꼴이면 $Ax = b$이므로 첫째 조건이 늘 성립한다. 따라서 상보 여유 조건을 꼴마다 적은 것이 (i), (ii), (iii)이다.

강 쌍대성 정리의 (2)에 의해 $x$와 $y$가 모두 최적해인 것은 정확히 $\langle b, y \rangle - \langle c, x \rangle = 0$일 때이다. 약 쌍대성의 (1)에 의해 이 차이는 부등식 꼴에서 $\langle b - Ax, y \rangle$, 등식 꼴에서 $\langle x, A^T y - c \rangle$, 대칭 꼴에서 두 내적의 합이고, 각 내적은 $0$ 이상이다. $0$ 이상인 두 수의 합이 $0$인 것은 정확히 두 수가 모두 $0$일 때이므로, 대칭 꼴에서도 차이가 $0$인 것은 정확히 두 내적이 모두 $0$일 때이다.

부등식 꼴과 대칭 꼴에서는 $b - Ax \ge 0$이고 $y \ge 0$이므로, 성분별 순서의 (5)의 (i)에 의해 $\langle b - Ax, y \rangle = 0$인 것은 정확히 모든 $i$에서 $b_i - (Ax)_i = 0$이거나 $y_i = 0$일 때이다. 대칭 꼴과 등식 꼴에서는 $x \ge 0$이고 $A^T y - c \ge 0$이므로, $\langle x, A^T y - c \rangle = 0$인 것은 정확히 모든 $k$에서 $x_k = 0$이거나 $(A^T y)_k = c_k$일 때이다. 이로써 (1)이 증명된다.

**(2)의 증명.** $x$와 함께 조건을 만족하는 $y$가 있으면 (1)에 의해 $x$는 최적해이다. 거꾸로 $x$가 최적해이면 강 쌍대성 정리의 (1)에 의해 쌍대 문제에 최적해 $y$가 있고, (1)에 의해 $x$와 $y$는 조건을 만족한다. 둘째 문장도 두 문제의 구실을 바꾸어 같은 방법으로 보인다.

**(3)의 증명.** (i) $y^*$가 최적해이므로, $x$가 최적해인 것은 $x$와 $y^*$가 모두 최적해인 것과 같은 말이다. (1)을 쓴다. (ii)도 같다.
:::

## 예시와 반례

:::example[쌍대 문제를 그림으로 풀고 주어진 문제의 최적해 얻기]
조건 $x_1 + x_2 + x_3 \le 2$, $x_1 + 2x_2 + 4x_3 \le 5$, $x \ge 0$에서 $2x_1 + 3x_2 + 4x_3$을 최대화합시다. 변수가 셋이라 평면에 그릴 수 없지만 쌍대 문제의 변수는 둘입니다. 쌍대 문제는 조건
$$
\begin{gathered}
y_1 + y_2 \ge 2, \quad y_1 + 2y_2 \ge 3, \\
y_1 + 4y_2 \ge 4, \quad y \ge 0
\end{gathered}
$$
에서 $2y_1 + 5y_2$를 최소화하는 문제입니다. $y^* = (2, \frac{1}{2})$이 가능한 점이고 값은 $\frac{13}{2}$입니다. 이것이 최적해인지 (2)로 확인합시다.

$y^*_1, y^*_2 > 0$이므로 함께 조건을 만족하는 $x$는 두 부등식을 등호로 만족해야 합니다. $y_1^* + y_2^* = \frac{5}{2} > 2$이므로 $x_1 = 0$이어야 합니다. 그러면 $x_2 + x_3 = 2$, $2x_2 + 4x_3 = 5$에서 $x_2 = \frac{3}{2}$, $x_3 = \frac{1}{2}$이고, 이 $x = (0, \frac{3}{2}, \frac{1}{2})$은 $0$ 이상이므로 가능한 점입니다. 나머지 조건 $2 + 2 \cdot \frac{1}{2} = 3$, $2 + 4 \cdot \frac{1}{2} = 4$도 맞습니다. 따라서 $x$와 $y^*$는 모두 최적해이고, 최적값은 $3 \cdot \frac{3}{2} + 4 \cdot \frac{1}{2} = \frac{13}{2}$입니다. (3)의 (i)에 의해 주어진 문제의 최적해는 이 $x$ 하나뿐입니다.
:::

:::example[최적해가 아님을 확인하기]
같은 문제에서 $x = (1, 1, 0)$은 가능한 점입니다. $1 + 1 = 2$이고 $1 + 2 = 3 < 5$입니다. 함께 조건을 만족하는 $y$가 있다면 둘째 부등식에 여유가 있으므로 $y_2 = 0$이고, $x_1$과 $x_2$가 $0$이 아니므로 $y_1 + y_2 = 2$, $y_1 + 2y_2 = 3$이어야 합니다. $y_2 = 0$이면 $y_1 = 2$이면서 $y_1 = 3$이어야 하므로 그런 $y$는 없습니다. (2)에 의해 $x$는 최적해가 아닙니다. 실제로 값이 $5 < \frac{13}{2}$입니다.
:::

:::counterexample[조건 $x_1 \le 1$, $2x_1 \le 2$에서 $x_1$을 최대화할 때의 $y = (1, 0)$]
부등식 꼴로 보면 $A$의 두 행은 $(1)$, $(2)$이고 $b = (1, 2)$, $c = e_1$입니다. 최적해는 $x_1 = 1$이고, $y = (1, 0)$은 $y_1 + 2y_2 = 1$이므로 가능한 점이며 값이 $1$이라 최적해입니다. 둘째 부등식에는 여유가 없는데 $y_2$도 $0$입니다. 여유가 없다고 해서 맞은편 변수가 양수인 것은 아닙니다. 쌍대 문제의 다른 최적해 $(\frac{1}{3}, \frac{1}{3})$에서는 두 자리 모두에서 정확히 한쪽만 $0$입니다.
:::

## 확인 질문

:::check[조건을 만족하는 $x$와 $y$를 찾았는데 $y$가 쌍대 문제의 가능한 점이 아니면 어떻게 됩니까?]
아무 결론도 얻지 못합니다. 조건 $x_1 \le 1$에서 $-x_1$을 최대화하는 부등식 꼴의 문제에서 $x_1 = 1$과 $y_1 = -1$은 $(Ax)_1 = b_1$이고 $A^T y = c$이지만, $y \ge 0$이 아니므로 가능한 점이 아닙니다. 이 문제는 위로 유계가 아니라서 $x_1 = 1$은 최적해가 아닙니다.
:::

:::check[부등식 꼴의 문제에서 $x$가 모든 부등식을 엄격하게, 곧 $Ax < b$로 만족하면서 최적해일 수 있습니까?]
$c = 0$일 때만 그렇습니다. $x$가 최적해이면 (2)의 $y$가 있고, 모든 $i$에서 $(Ax)_i < b_i$이므로 $y = 0$이며 $c = A^T y = 0$입니다. 거꾸로 $c = 0$이면 모든 가능한 점이 최적해입니다.
:::
