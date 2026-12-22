---
title: 극점에서의 최적해
title_en: Optimal Extreme Points
aliases: [최적 극점, 꼭짓점에서의 최적해, optimal vertex, optimal extreme point, vertex solution]
kind: theorem
field: optimization
msc: ["90C05", "52B05"]
level: undergrad
summary: 다면체 {x | Ax ≤ b} 에서 A 의 계수가 n 이고 일차식을 최대화하는 문제에 최적해가 있으면 최적해 가운데 극점이 있다. 다면체가 유계가 아니어도 되고, 최적값은 극점에서의 값 가운데 가장 큰 것이다. x ≥ 0 이라는 조건이 있는 대칭 꼴과 등식 꼴에서는 계수에 관한 가정이 저절로 성립한다.
requires: [finite-set, image-of-finite-set, maximum-of-finite-set, matrix, rank-of-a-matrix, standard-inner-product, componentwise-order-on-rn, rn-identifications-and-concatenation, inner-product-space, upper-bound-and-supremum, polyhedron, extreme-point, extreme-points-of-a-polyhedron, linear-program, strong-duality-theorem]
proof: full
sources:
  - ref: forsgren-wright-lp-optimality
    loc: "4. Vertices and their properties, Definition 4.1 뒤의 예, p.5; Lemma 4.4 와 증명, pp.6–7"
    checked: original
    note: "출처는 등식 A_E x = b_E 와 부등식 A_I x ≥ b_I 를 함께 둔 조건에서 최소화하는 문제로 적는다. Lemma 4.4 는 가능하고 행렬의 계수가 n 일 때 값이 가장 작은 vertex 가 있거나, 가능한 쪽으로 값이 끝없이 줄어드는 방향 p 가 있다는 것이고, (1)의 마지막 문장과 (2)가 이에 해당한다. 출처의 증명은 아무 가능한 점에서나 출발해 값을 늘리지 않으면서 등호가 되는 행의 계수를 늘려 vertex 에 이르고, vertex 가 유한 개라는 것을 쓴다. 이 항목은 최적해 전체의 집합이 다면체라는 것에 다면체의 극점의 (5)를 쓴다. 예 '최적해는 있지만 최적 극점은 없는 문제'는 p.5 의 x₁ + x₂ ≥ 1 에서 x₁ + x₂ 를 최소화하는 예와 같은 발상이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고, $P = \{x \in \mathbb{R}^n : Ax \le b\}$이다. 최적해, 최적값, 위로 유계는 [[linear-program|선형계획 문제]]의 것이고 $\operatorname{ext} P$는 [[extreme-point|극점]] 전체의 집합이다. $P$ 위에서 $\langle c, x \rangle$를 최대화하는 문제를 생각한다.

1. (최적해 전체의 극점) 이 문제에 최적해가 있다고 하고 최적해 전체의 집합을 $F$라 하자. $F$는 [[polyhedron|다면체]]이고 $\operatorname{ext} F = F \cap \operatorname{ext} P$이다. $\operatorname{rank} A = n$이면 $\operatorname{ext} F \ne \emptyset$이다. 곧 $P$의 극점인 최적해가 있다.
2. (최적값) $\operatorname{rank} A = n$이고 문제가 가능하고 위로 유계이면, $\operatorname{ext} P$는 공집합이 아닌 유한집합이고 최적해가 있으며 최적값은
   $$
   \max\{\langle c, v \rangle : v \in \operatorname{ext} P\}
   $$
   이다.
3. (최소화 문제) $P$ 위에서 $\langle c, x \rangle$를 최소화하는 문제에서도, 위로 유계를 아래로 유계로, $\max$를 $\min$으로 바꾸어 (1), (2)가 성립한다.
4. ($x \ge 0$이 있는 꼴) $A$, $b$, $c$의 대칭 꼴이나 등식 꼴의 문제에 최적해가 있으면, $\operatorname{rank} A$가 무엇이든 가능한 점 전체의 집합의 극점인 최적해가 있다.
5. (계수가 모자라는 경우) $\operatorname{rank} A < n$이면 $P$에는 극점이 없으므로, 최적해가 있더라도 극점인 최적해는 없다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. The relation $\le$ between vectors is the componentwise order, $\langle \cdot, \cdot \rangle$ is the standard inner product, and $P = \{x \in \mathbb{R}^n : Ax \le b\}$. Optimal solutions, optimal values and boundedness above are those of linear programs, and $\operatorname{ext} P$ is the set of all extreme points. Consider the problem of maximizing $\langle c, x \rangle$ over $P$.

1. (Extreme points of the set of optimal solutions) Suppose that the problem has an optimal solution, and let $F$ be the set of all optimal solutions. Then $F$ is a polyhedron and $\operatorname{ext} F = F \cap \operatorname{ext} P$. If $\operatorname{rank} A = n$, then $\operatorname{ext} F \ne \emptyset$; that is, there is an optimal solution that is an extreme point of $P$.
2. (Optimal value) If $\operatorname{rank} A = n$ and the problem is feasible and bounded above, then $\operatorname{ext} P$ is a nonempty finite set, there is an optimal solution, and the optimal value is
   $$
   \max\{\langle c, v \rangle : v \in \operatorname{ext} P\}.
   $$
3. (Minimization) For the problem of minimizing $\langle c, x \rangle$ over $P$, (1) and (2) hold with bounded above replaced by bounded below and $\max$ replaced by $\min$.
4. (Forms with $x \ge 0$) If a problem in symmetric form or in equality form given by $A$, $b$, $c$ has an optimal solution, then, whatever $\operatorname{rank} A$ is, there is an optimal solution that is an extreme point of the set of feasible points.
5. (Deficient rank) If $\operatorname{rank} A < n$, then $P$ has no extreme points, so no optimal solution is an extreme point even when optimal solutions exist.
:::

## 직관

다각형 모양의 탁자를 한쪽으로 기울이고 구슬을 놓으면 구슬은 가장 낮은 곳으로 굴러가 멈춥니다. 그곳은 대개 꼭짓점이고, 기울어진 방향이 어느 변과 꼭 맞으면 변 전체가 가장 낮습니다. 변 전체가 가장 낮을 때도 변의 끝에는 꼭짓점이 있습니다. (1)은 이 마지막 문장을 다면체로 적은 것입니다.

가장 좋은 점들의 집합 $F$ 자체가 다면체라는 것이 핵심입니다. $F$는 $P$에 "$\langle c, x \rangle$가 최적값 이상이다"라는 부등식 하나를 더한 것이기 때문입니다. $F$에 극점이 있으면 그 점은 $P$에서도 극점입니다. $P$의 두 점을 잇는 선분의 안쪽에 $F$의 점이 놓이면, 목적함수의 값이 더 커질 수 없으므로 두 끝점도 $F$에 들어야 하기 때문입니다.

$\operatorname{rank} A = n$이라는 가정은 $F$에 극점이 있다는 데에만 쓰입니다. 가정이 없으면 $P$가 어떤 직선을 통째로 품어 모서리가 없는 띠나 반평면이 될 수 있습니다.

(2)는 최댓값을 찾는 일을 유한 개의 점을 비교하는 일로 바꾸어 줍니다. 다만 위로 유계라는 것을 먼저 알아야 합니다. 극점에서의 값만 보아서는 그 밖에서 값이 끝없이 커지는지 알 수 없습니다.

## 증명

:::idea
최적해 전체의 집합 $F$를 정하는 일차부등식계의 행렬에는 $A$의 모든 행이 들어 있으므로 그 계수도 $n$이다. 그래서 $F$에 극점이 있고, 그 극점은 $P$의 극점이다.
:::

:::hint
$F = \{x \in P : \langle -c, x \rangle \le -\beta\}$로 쓰고($\beta$는 최적값) 이 다면체에 극점이 있는지 다면체의 극점의 (5)로 확인해 보자.
:::

:::proof
**(1)의 증명.** 최적값을 $\beta$라 하면 $F = \{x \in P : \langle c, x \rangle = \beta\}$이고, 모든 $x \in P$에서 $\langle c, x \rangle \le \beta$이다. $x$를 $\langle c, x \rangle$에 보내는 함수는 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 선형사상이므로 [[extreme-point|볼록집합의 극점]]의 (4)의 (ii)에 의해 $\operatorname{ext} F = F \cap \operatorname{ext} P$이다. [[linear-program|선형계획 문제]]의 (4)에 의해 $F$는 행렬 $M = \begin{pmatrix} A \\ -c \end{pmatrix}$과 우변 $b \frown (-\beta)e_1$로 적은 다면체이다.

$\operatorname{rank} A = n$이라 하자. $Md = 0$이면 [[polyhedron|다면체]]의 (1)의 (ii)에 의해 $Ad \frown \langle -c, d \rangle e_1 = 0$이므로 $Ad = 0$이고, [[rank-of-a-matrix|행렬의 계수]]의 (2)에 의해 $d = 0$이다. 같은 (2)에 의해 $\operatorname{rank} M = n$이다. $F \ne \emptyset$이므로 [[extreme-points-of-a-polyhedron|다면체의 극점]]의 (5)에 의해 $\operatorname{ext} F \ne \emptyset$이다.

**(2)의 증명.** [[strong-duality-theorem|강 쌍대성 정리]]의 (3)에 의해 값의 집합 $\{\langle c, x \rangle : x \in P\}$는 최댓값을 가지므로 선형계획 문제의 (1)에 의해 최적해가 있다. (1)에 의해 최적해인 $v_0 \in \operatorname{ext} P$가 있다. $\operatorname{ext} P$는 다면체의 극점의 (4)에 의해 유한집합이므로 $\{\langle c, v \rangle : v \in \operatorname{ext} P\}$는 [[image-of-finite-set|유한집합]]이고 공집합이 아니며, [[maximum-of-finite-set|최댓값]]을 갖는다. 모든 $v \in \operatorname{ext} P \subseteq P$에서 $\langle c, v \rangle \le \langle c, v_0 \rangle$이므로 그 최댓값은 $\langle c, v_0 \rangle$, 곧 최적값이다.

**(3)의 증명.** 선형계획 문제의 (2)에 의해 이 문제는 $\langle -c, x \rangle$를 최대화하는 문제와 최적해가 같고, 최적값은 부호만 다르다. (1), (2)를 $-c$에 쓴다.

**(4)의 증명.** 선형계획 문제의 (3)의 (i), (ii)에 의해 대칭 꼴과 등식 꼴의 문제는 각각 행렬 $\begin{pmatrix} A \\ -I_n \end{pmatrix}$, $\begin{pmatrix} A \\ -A \\ -I_n \end{pmatrix}$인 부등식 꼴의 문제와 가능한 점이 같고 목적함수도 같다. 두 행렬은 어떤 행렬 아래에 $-I_n$을 쌓은 것이므로 다면체의 극점의 (6)의 (i)에 의해 계수가 $n$이다. (1)을 쓴다.

**(5)의 증명.** $P$에 극점이 있으면 $P \ne \emptyset$이고 다면체의 극점의 (5)에 의해 $\operatorname{rank} A = n$이다.
:::

## 예시와 반례

:::example[유계가 아닌 다면체에서 극점을 비교해 구한 최적값]
$P = \{x \in \mathbb{R}^2 : x_1 + x_2 \ge 2,\ x \ge 0\}$에서 $\langle c, x \rangle = -x_1 - 3x_2$를 최대화합시다. $P$는 유계가 아닙니다. $x \ge 0$이고 $x_1 + x_2 \ge 2$이면 $-x_1 - 3x_2 \le -(x_1 + x_2) \le -2$이므로 문제는 위로 유계입니다.

두 부등식이 등호가 되는 점 가운데 $P$에 드는 것은 $(2, 0)$과 $(0, 2)$이고, 원점은 $P$에 들지 않습니다. 두 극점에서의 값은 $-2$와 $-6$이므로 (2)에 의해 최적값은 $-2$이고 $(2, 0)$이 최적해입니다.
:::

:::example[최적해가 극점이 아닐 수도 있는 문제]
$0 \le x_1 \le 1$, $0 \le x_2 \le 1$인 정사각형에서 $x_1$을 최대화하면 최적해 전체의 집합은 선분 $F = \{(1, t) : 0 \le t \le 1\}$입니다. $(1, \tfrac{1}{2})$은 최적해이지만 극점이 아닙니다. $F$의 두 극점 $(1, 0)$, $(1, 1)$은 정사각형의 극점입니다. (1)은 모든 최적해가 극점이라는 말이 아니라 극점인 최적해가 적어도 하나 있다는 말입니다.
:::

:::counterexample[최적해는 있지만 최적 극점은 없는 문제]
$P = \{x \in \mathbb{R}^2 : x_1 \le 1\}$에서 $x_1$을 최대화하면 최적값은 $1$이고 모든 $(1, t)$가 최적해입니다. 그러나 $\operatorname{rank} A = 1 < 2$이므로 $P$에는 극점이 없습니다.
:::

:::counterexample[극점에서의 값에는 최댓값이 있지만 위로 유계가 아닌 문제]
$P = \{x \in \mathbb{R}^2 : x \ge 0\}$에서 $x_1$을 최대화합시다. $\operatorname{ext} P = \{(0, 0)\}$이고 극점에서의 값의 최댓값은 $0$입니다. 그러나 $(s, 0) \in P$에서의 값 $s$는 얼마든지 커지므로 최적해가 없습니다. (2)에서 위로 유계라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$c = 0$이면 (1)은 무엇을 말합니까?]
$P \ne \emptyset$이면 모든 가능한 점이 최적해이므로 $F = P$입니다. 그래서 (1)은 $\operatorname{rank} A = n$인 공집합이 아닌 다면체에 극점이 있다는 말이 되고, 이것은 다면체의 극점의 (5)의 한 방향입니다.
:::

:::check[최적해가 하나뿐이고 $\operatorname{rank} A = n$이면 그 최적해는 극점입니까?]
그렇습니다. (1)에 의해 극점인 최적해가 있는데 최적해가 하나뿐이므로 그것이 극점입니다. 계수에 관한 가정도 따로 필요하지 않습니다. $F$가 한 점 $\{a\}$이면 $\operatorname{ext} F = \{a\}$이고, 첫 문장의 $\operatorname{ext} F = F \cap \operatorname{ext} P$에서 $a \in \operatorname{ext} P$가 나옵니다.
:::
