---
title: 약 쌍대성
title_en: Weak Duality
aliases: [약 쌍대성 정리, 약한 쌍대성, weak duality theorem, weak LP duality]
kind: theorem
field: optimization
msc: ["90C05", "90C46"]
level: undergrad
summary: 주어진 최대화 문제의 가능한 점에서의 값은 쌍대 문제의 가능한 점에서의 값보다 클 수 없다. 두 값의 차이를 내적으로 정확히 적고, 두 값이 같은 가능한 점의 쌍은 둘 다 최적해임과, 한 문제가 가능하면 다른 문제의 값이 유계임을 세 꼴에서 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, matrix, transpose, standard-inner-product, componentwise-order-on-rn, linear-program, dual-linear-program]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, (3), p.5"
    checked: original
    note: "출처는 대칭 꼴에서 cᵀx ≤ yᵀAx ≤ yᵀb 로 (3)을 보이고, 두 값이 같으면 둘 다 최적해라고 말한다. (1)의 대칭 꼴과 (2)가 그것이다. 쌍대 문제가 가능하면 주어진 문제가 위로 유계라는 (3)의 논법은 p.8 의 Proposition 2 의 증명 안에서 쓰인다."
  - ref: forsgren-wright-lp-optimality
    loc: "3. Multipliers and optimality, Proposition 3.1, p.4"
    checked: original
    note: "출처의 명제는 등식 조건과 부등식 조건이 섞인 최소화 문제에서 cᵀx − λᵀb = λᵀ(Ax − b) ≥ 0 이라는 것이다. (1)의 부등식 꼴의 등식 ⟨b, y⟩ − ⟨c, x⟩ = ⟨b − Ax, y⟩ 가 이것에 해당한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. 주어진 문제는 $A$, $b$, $c$의 부등식 꼴, 대칭 꼴, 등식 꼴 가운데 하나의 최대화 문제([[linear-program|선형계획 문제]])이고, 그 [[dual-linear-program|쌍대 문제]]를 함께 생각한다. 다음은 세 꼴 모두에서 성립한다.

1. (값의 비교) $x$가 주어진 문제의 가능한 점이고 $y$가 쌍대 문제의 가능한 점이면
   $$
   \langle c, x \rangle \le \langle b, y \rangle
   $$
   이다. 두 값의 차이는 꼴에 따라 다음과 같고, 오른쪽의 각 내적은 $0$ 이상이다.
   - (i) 부등식 꼴이면 $\langle b, y \rangle - \langle c, x \rangle = \langle b - Ax, y \rangle$이다.
   - (ii) 대칭 꼴이면 $\langle b, y \rangle - \langle c, x \rangle = \langle b - Ax, y \rangle + \langle x, A^T y - c \rangle$이다.
   - (iii) 등식 꼴이면 $\langle b, y \rangle - \langle c, x \rangle = \langle x, A^T y - c \rangle$이다.
2. (값이 같으면 최적해) $x$가 주어진 문제의 가능한 점이고 $y$가 쌍대 문제의 가능한 점이며 $\langle c, x \rangle = \langle b, y \rangle$이면, $x$는 주어진 문제의 최적해이고 $y$는 쌍대 문제의 최적해이며 두 최적값은 같다.
3. (유계) 쌍대 문제가 가능하면 주어진 문제는 위로 유계이고, 쌍대 문제의 가능한 점에서의 값은 모두 주어진 문제의 값의 집합의 상계이다. 주어진 문제가 가능하면 쌍대 문제는 아래로 유계이고, 주어진 문제의 가능한 점에서의 값은 모두 쌍대 문제의 값의 집합의 하계이다. 따라서 주어진 문제가 위로 유계가 아니면 쌍대 문제는 불가능하고, 쌍대 문제가 아래로 유계가 아니면 주어진 문제는 불가능하다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. The primal problem is a maximization problem in one of the inequality, symmetric and equality forms for $A$, $b$, $c$, and we consider its dual problem together with it. The following hold for all three forms.

1. (Comparison of values) If $x$ is a feasible point of the primal problem and $y$ is a feasible point of the dual problem, then
   $$
   \langle c, x \rangle \le \langle b, y \rangle.
   $$
   The difference of the two values is as follows, depending on the form, and each inner product on the right is at least $0$.
   - (i) In inequality form, $\langle b, y \rangle - \langle c, x \rangle = \langle b - Ax, y \rangle$.
   - (ii) In symmetric form, $\langle b, y \rangle - \langle c, x \rangle = \langle b - Ax, y \rangle + \langle x, A^T y - c \rangle$.
   - (iii) In equality form, $\langle b, y \rangle - \langle c, x \rangle = \langle x, A^T y - c \rangle$.
2. (Equal values imply optimality) If $x$ is a feasible point of the primal problem, $y$ is a feasible point of the dual problem and $\langle c, x \rangle = \langle b, y \rangle$, then $x$ is an optimal solution of the primal problem, $y$ is an optimal solution of the dual problem, and the two optimal values are equal.
3. (Boundedness) If the dual problem is feasible, the primal problem is bounded above, and the value at every feasible point of the dual problem is an upper bound of the set of values of the primal problem. If the primal problem is feasible, the dual problem is bounded below, and the value at every feasible point of the primal problem is a lower bound of the set of values of the dual problem. Hence if the primal problem is not bounded above, the dual problem is infeasible, and if the dual problem is not bounded below, the primal problem is infeasible.
:::

## 직관

쌍대 문제는 주어진 문제의 목적함수를 위에서 누르는 수를 찾도록 만들어졌습니다. 그래서 쌍대 문제의 가능한 점을 아무거나 하나 잡아도 주어진 문제의 값이 넘을 수 없는 벽이 하나 생깁니다. 약 쌍대성은 이 만든 방법을 다시 읽은 것이고, 증명도 두 줄이면 됩니다.

그래도 쓸모가 큽니다. 어떤 $x$가 최적해임을 보이려면 원래는 다른 모든 가능한 점과 비교해야 합니다. 값이 같은 $y$를 하나 찾으면 그 비교가 한꺼번에 끝납니다. $y$는 $x$가 가장 좋다는 증명서이고, 증명서를 확인하는 데는 행렬의 곱과 내적 몇 번이면 충분합니다.

(1)의 차이의 식은 두 값이 어디에서 벌어지는지 말해 줍니다. $b - Ax$는 주어진 문제의 부등식마다 남은 여유이고, $A^T y - c$는 쌍대 문제의 부등식마다 남은 여유입니다. 남은 여유에 맞은편 변수를 곱해 모두 더한 것이 두 값의 차이입니다.

약 쌍대성은 값이 같은 $x$, $y$가 실제로 있다고는 말하지 않습니다.

## 증명

:::idea
$\langle A^T y, x \rangle = \langle y, Ax \rangle$를 사이에 넣어 두 값의 차이를 두 내적으로 나눈다. $0$ 이상인 두 벡터의 내적은 $0$ 이상이다.
:::

:::hint
$\langle b, y \rangle - \langle c, x \rangle$에 $\langle Ax, y \rangle$를 빼고 $\langle x, A^T y \rangle$를 더해 보세요. 두 수는 같습니다.
:::

:::proof
**(1)의 증명.** $x \in \mathbb{R}^n$, $y \in \mathbb{R}^m$이 무엇이든 [[standard-inner-product|표준내적]]의 (4)에 의해 $\langle Ax, y \rangle = \langle x, A^T y \rangle$이므로
$$
\begin{aligned}
&\langle b, y \rangle - \langle c, x \rangle \\
&\quad = (\langle b, y \rangle - \langle Ax, y \rangle) \\
&\qquad + (\langle x, A^T y \rangle - \langle x, c \rangle) \\
&\quad = \langle b - Ax, y \rangle + \langle x, A^T y - c \rangle
\end{aligned}
$$
이다. $x$와 $y$가 가능한 점이라 하자. 부등식 꼴이면 $A^T y - c = 0$이므로 뒤의 항이 $0$이고, 등식 꼴이면 $b - Ax = 0$이므로 앞의 항이 $0$이다. 이로써 (i), (ii), (iii)의 식을 얻는다.

부등식 꼴과 대칭 꼴에서는 $b - Ax \ge 0$이고 $y \ge 0$이며, 대칭 꼴과 등식 꼴에서는 $x \ge 0$이고 $A^T y - c \ge 0$이다. 따라서 [[componentwise-order-on-rn|성분별 순서]]의 (4)에 의해 (i)–(iii)의 오른쪽에 있는 내적은 모두 $0$ 이상이고, $\langle c, x \rangle \le \langle b, y \rangle$이다.

**(3)의 증명.** $y$가 쌍대 문제의 가능한 점이면 (1)에 의해 주어진 문제의 모든 가능한 점 $x$에서 $\langle c, x \rangle \le \langle b, y \rangle$이다. 곧 $\langle b, y \rangle$는 주어진 문제의 값의 집합의 상계이고, 주어진 문제는 위로 유계이다. $x$가 주어진 문제의 가능한 점이면 같은 부등식에 의해 $\langle c, x \rangle$는 쌍대 문제의 값의 집합의 하계이다. 마지막 문장은 이 두 가지의 대우이다.

**(2)의 증명.** (3)에 의해 $\langle c, x \rangle = \langle b, y \rangle$는 주어진 문제의 값의 집합의 원소이면서 상계이므로 그 최댓값이고, 쌍대 문제의 값의 집합의 원소이면서 하계이므로 그 최솟값이다. 선형계획 문제 항목의 (1)에 의해 $x$와 $y$는 각각 최적해이고, 최적값은 둘 다 이 수이다.
:::

## 예시와 반례

:::example[증명서 하나로 최적해임을 확인하기]
조건 $x_1 + 2x_2 \le 6$, $3x_1 + x_2 \le 8$, $x \ge 0$에서 $2x_1 + x_2$를 최대화합시다. $x = (2, 2)$는 가능한 점이고 값은 $6$입니다. 쌍대 문제는 조건 $y_1 + 3y_2 \ge 2$, $2y_1 + y_2 \ge 1$, $y \ge 0$에서 $6y_1 + 8y_2$를 최소화하는 문제이고, $y = (\frac{1}{5}, \frac{3}{5})$은
$$
\begin{gathered}
\tfrac{1}{5} + \tfrac{9}{5} = 2, \quad \tfrac{2}{5} + \tfrac{3}{5} = 1, \\
\tfrac{6}{5} + \tfrac{24}{5} = 6
\end{gathered}
$$
이므로 가능한 점이고 값이 $6$입니다. (2)에 의해 $x$와 $y$는 모두 최적해입니다. 다른 가능한 점을 살펴볼 필요가 없습니다.
:::

:::example[값이 다르면 차이는 여유에서 나온다]
위의 문제에서 $x = (1, 1)$과 $y = (1, 1)$도 각각 가능한 점입니다. 값은 $3$과 $14$이고 차이는 $11$입니다. 여유는 $b - Ax = (3, 4)$, $A^T y - c = (4, 3) - (2, 1) = (2, 2)$이므로 (1)의 (ii)의 오른쪽은 $3 + 4 + 2 + 2 = 11$입니다.
:::

:::counterexample[조건을 어긴 $y = (0, \frac{1}{2})$의 값 $4$]
첫 예의 문제에서 $y = (0, \frac{1}{2})$의 값은 $8 \cdot \frac{1}{2} = 4$입니다. 그런데 가능한 점 $x = (2, 2)$의 값은 $6$이므로 $4$는 상계가 아닙니다. $y_1 + 3y_2 = \frac{3}{2} < 2$라서 이 $y$는 쌍대 문제의 가능한 점이 아니고, (1)을 쓸 수 없습니다. 값을 비교하기 전에 두 점이 모두 가능한 점인지부터 확인해야 합니다.
:::

## 확인 질문

:::check[쌍대 문제가 불가능하면 주어진 문제가 위로 유계가 아니라고 (3)에서 결론지을 수 있습니까?]
없습니다. (3)이 말하는 것은 "주어진 문제가 위로 유계가 아니면 쌍대 문제가 불가능하다"이고, 물음은 그 역입니다. 역은 주어진 문제가 불가능할 때 깨질 수 있습니다. $m = n = 1$, $A = \begin{pmatrix} 0 \end{pmatrix}$, $b = -e_1$, $c = e_1$이면 부등식 꼴의 두 문제가 모두 불가능하고, 이때 주어진 문제의 값의 집합은 공집합이라 위로 유계입니다.
:::

:::check[$c = 0$이고 $b \ge 0$인 부등식 꼴의 문제에서 약 쌍대성만으로 두 문제의 최적해를 하나씩 찾아 보세요.]
$x = 0$은 $A0 = 0 \le b$이므로 가능한 점이고 $y = 0$은 $A^T 0 = 0 = c$이므로 쌍대 문제의 가능한 점입니다. 값이 둘 다 $0$이므로 (2)에 의해 둘 다 최적해입니다.
:::
