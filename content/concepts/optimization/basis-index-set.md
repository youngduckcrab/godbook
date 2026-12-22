---
title: 기저 번호 집합과 그것이 정하는 점
title_en: Bases of a Linear Program and Their Basic Points
aliases: [기저 번호 집합, 가능한 기저 번호 집합, 기저해, basis of a linear program, basic point, basic feasible solution, feasible basis, reduced cost]
kind: definition
field: optimization
msc: ["90C05"]
level: undergrad
summary: 조건 Ax ≤ b 의 행 가운데 일차독립인 n 개의 번호를 모은 집합을 기저 번호 집합이라 한다. 기저 번호 집합 B 는 그 행들이 등호가 되는 하나뿐인 점과, 목적함수의 벡터 c 를 그 행들의 일차결합으로 쓰는 하나뿐인 계수를 정한다. 점이 가능하고 계수가 모두 0 이상이면 그 점은 최적해이고 계수는 쌍대 문제의 최적해를 준다.
requires: [finite-set, number-of-elements-is-unique, number-of-subsets-of-given-size, sum-over-a-finite-set-in-an-abelian-group, vector-space-over-a-field, order-properties-of-reals, matrix, matrix-vector-product, transpose, invertible-matrix, one-sided-inverse-of-square-matrix, rank-of-a-matrix, standard-inner-product, inner-product-space, componentwise-order-on-rn, polyhedron, extreme-point, extreme-points-of-a-polyhedron, linear-program, dual-linear-program, weak-duality-theorem, strong-duality-theorem, complementary-slackness]
sources:
  - ref: allamigeon-katz-convex-polyhedra
    loc: "3.1. Bases and Basic Points, p.5; 3.2. Reduced Costs, pp.5–6; 되돌아옴에 관한 문단 3.3, p.7; Figure 2, p.8; 5.2. Effective Definition of Feasibility, and Farkas’ Lemma, p.12"
    checked: original
    note: "출처는 조건을 Ax ≥ b 로 적고 최소화한다. 원소가 n 개이고 그 행들의 부분행렬이 가역인 번호의 집합을 basis, 그것이 정하는 점을 basic point, 이 항목의 u_B 에 해당하는 벡터를 reduced cost vector 라 부른다. x_B 와 u_B 를 부분행렬의 역행렬로 적은 두 식은 p.5 에 있다. (4)와 (5)의 (i)에 해당하는 것이 3.2절에 있다. 여러 basis 가 한 점에 대응할 수 있다는 말은 p.7 에 있고, 사각뿔의 꼭대기가 네 basis 에 대응하는 그림이 p.8 의 Figure 2 이다. 예시 '사각뿔의 꼭대기'는 그 그림과 같은 발상이다. 조건에 x ≥ 0 이 있을 때 단위행렬의 행들의 번호를 기저로 잡는 것이 p.12 에 있다."
  - ref: forsgren-wright-lp-optimality
    loc: "4. Vertices and their properties, p.5; Proposition 5.1, p.7; 6. Optimality at a degenerate vertex, Definition 6.1 과 그 아래, p.7"
    checked: original
    note: "Proposition 5.1 은 등호가 되는 행이 꼭 n 개인 vertex 에서 최적이라는 것과 계수가 모두 0 이상이라는 것이 같다는 명제이고, (5)의 (i)과 (ii)를 합친 것에 해당한다. 출처는 가역인 부분행렬로 방향을 만들어 증명하고, 이 항목은 (ii)를 강 쌍대성과 상보 여유 조건으로 증명한다. 출처에는 등식 조건도 있어서 부등식에 붙은 계수만 0 이상인지 본다. vertex 마다 등호가 되는 일차독립인 행 n 개를 골라 가역행렬을 만들 수 있고 그것이 계수 벡터를 하나로 정한다는 말이 Definition 6.1(working set) 아래에 있다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. $r_j$는 $A$의 $j$번째 행, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], 벡터 사이의 순서는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이고 $P = \{x \in \mathbb{R}^n : Ax \le b\}$이다. 주어진 문제는 $P$ 위에서 $\langle c, x \rangle$를 최대화하는 부등식 꼴의 [[linear-program|선형계획 문제]]이다. "행들이 일차독립", 등호가 되는 번호 집합 $I(x)$, $A_h$, $b_h$는 [[extreme-points-of-a-polyhedron|다면체의 극점]]의 것이고, 합 $\sum_{i \in B}$는 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.

**기저 번호 집합.** $B \subseteq \{1, \dots, m\}$이 $A$의 **기저 번호 집합**(basis)인 것은 정확히 $|B| = n$이고 $B$의 행들이 일차독립일 때이다. $B$가 기저 번호 집합이면 다면체의 극점의 (1)의 (iii)에 의해 다음이 하나씩 정해진다.

- $x_B$는 모든 $i \in B$에서 $\langle r_i, x \rangle = b_i$인 하나뿐인 $x \in \mathbb{R}^n$이다. $x_B$를 $B$가 **정하는 점**(basic point)이라 한다.
- $u_B$는 $c = \sum_{i \in B} u(i)\,r_i$인 하나뿐인 함수 $u : B \to \mathbb{R}$이다.
- $y_B \in \mathbb{R}^m$은 $i \in B$이면 $i$번째 값이 $u_B(i)$이고, $i \notin B$이면 $i$번째 값이 $0$인 벡터이다.

$x_B \in P$일 때 $B$를 **가능한** 기저 번호 집합(feasible basis)이라 한다. $x_B$는 $A$, $b$, $B$로, $u_B$와 $y_B$는 $A$, $c$, $B$로 정해진다.

다음이 성립한다.

1. (있을 조건) $A$의 기저 번호 집합이 있는 것은 정확히 $\operatorname{rank} A = n$일 때이고, 그 개수는 $C(m, n)$ 이하이다.
2. (행렬로 적기) $B$가 기저 번호 집합이고 $h : \{1, \dots, n\} \to B$가 전단사이면 $A_h$는 가역이고, $x_B = A_h^{-1}b_h$이며, $\bigl(u_B(h(1)), \dots, u_B(h(n))\bigr) = \bigl((A_h)^T\bigr)^{-1}c$이다.
3. (극점) $\operatorname{ext} P = \{x_B : B\text{는 가능한 기저 번호 집합}\}$이다. $P \ne \emptyset$이고 $\operatorname{rank} A = n$이면 가능한 기저 번호 집합이 있다.
4. (쌍대 문제의 점) 모든 기저 번호 집합 $B$에서 $A^T y_B = c$이고 $\langle b, y_B \rangle = \langle c, x_B \rangle$이다. $y_B$가 [[dual-linear-program|쌍대 문제]]의 가능한 점인 것은 정확히 모든 $i \in B$에서 $u_B(i) \ge 0$일 때이다.
5. (최적성의 판정) $B$가 가능한 기저 번호 집합이라 하자.
   - (i) 모든 $i \in B$에서 $u_B(i) \ge 0$이면, $x_B$는 주어진 문제의 최적해이고 $y_B$는 쌍대 문제의 최적해이다.
   - (ii) $I(x_B) = B$이고 $x_B$가 주어진 문제의 최적해이면, 모든 $i \in B$에서 $u_B(i) \ge 0$이다.
6. (한 점을 여러 집합이 정할 수 있다) $m = 2$, $n = 1$이고 $A$의 두 행이 $e_1$, $-e_1 \in \mathbb{R}^1$, $b = 0$, $c = e_1$이면 $\{1\}$과 $\{2\}$는 모두 가능한 기저 번호 집합이고 $x_{\{1\}} = x_{\{2\}} = 0$은 최적해이다. $u_{\{1\}}(1) = 1$이지만 $u_{\{2\}}(2) = -1 < 0$이다. 따라서 (5)의 (ii)에서 $I(x_B) = B$라는 가정을 뺄 수 없다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. Let $r_j$ be the $j$-th row of $A$, let $\langle \cdot, \cdot \rangle$ be the standard inner product, take the componentwise order between vectors, and put $P = \{x \in \mathbb{R}^n : Ax \le b\}$. The given problem is the linear program in inequality form that maximizes $\langle c, x \rangle$ over $P$. Linear independence of the rows of an index set, the set $I(x)$ of active indices, $A_h$ and $b_h$ are those of the entry on extreme points of a polyhedron, and $\sum_{i \in B}$ is a sum over a finite set.

**Bases.** A set $B \subseteq \{1, \dots, m\}$ is a **basis** of $A$ exactly when $|B| = n$ and the rows of $B$ are linearly independent. If $B$ is a basis, the following are uniquely determined.

- $x_B$ is the only $x \in \mathbb{R}^n$ with $\langle r_i, x \rangle = b_i$ for every $i \in B$. It is called the **basic point** of $B$.
- $u_B$ is the only function $u : B \to \mathbb{R}$ with $c = \sum_{i \in B} u(i)\,r_i$.
- $y_B \in \mathbb{R}^m$ is the vector whose $i$-th value is $u_B(i)$ if $i \in B$ and $0$ if $i \notin B$.

If $x_B \in P$, then $B$ is called a **feasible basis**. The point $x_B$ is determined by $A$, $b$, $B$, and $u_B$ and $y_B$ are determined by $A$, $c$, $B$.

The following hold.

1. (Existence) $A$ has a basis exactly when $\operatorname{rank} A = n$, and the number of bases is at most $C(m, n)$.
2. (In terms of matrices) If $B$ is a basis and $h : \{1, \dots, n\} \to B$ is a bijection, then $A_h$ is invertible, $x_B = A_h^{-1}b_h$, and $\bigl(u_B(h(1)), \dots, u_B(h(n))\bigr) = \bigl((A_h)^T\bigr)^{-1}c$.
3. (Extreme points) $\operatorname{ext} P = \{x_B : B\text{ is a feasible basis}\}$. If $P \ne \emptyset$ and $\operatorname{rank} A = n$, there is a feasible basis.
4. (A point for the dual problem) For every basis $B$ we have $A^T y_B = c$ and $\langle b, y_B \rangle = \langle c, x_B \rangle$. The vector $y_B$ is a feasible point of the dual problem exactly when $u_B(i) \ge 0$ for every $i \in B$.
5. (Optimality) Let $B$ be a feasible basis.
   - (i) If $u_B(i) \ge 0$ for every $i \in B$, then $x_B$ is an optimal solution of the given problem and $y_B$ is an optimal solution of the dual problem.
   - (ii) If $I(x_B) = B$ and $x_B$ is an optimal solution of the given problem, then $u_B(i) \ge 0$ for every $i \in B$.
6. (Several bases may determine one point) Let $m = 2$, $n = 1$, let the two rows of $A$ be $e_1$, $-e_1 \in \mathbb{R}^1$, and let $b = 0$, $c = e_1$. Then $\{1\}$ and $\{2\}$ are both feasible bases and $x_{\{1\}} = x_{\{2\}} = 0$ is an optimal solution. We have $u_{\{1\}}(1) = 1$ but $u_{\{2\}}(2) = -1 < 0$. Hence the assumption $I(x_B) = B$ cannot be dropped in (5)(ii).
:::

여기서 "기저"는 벡터공간의 [[basis|기저]]를 이루는 행들의 **번호**를 모은 것이라는 뜻입니다. 같은 벡터가 $A$의 두 행에 나오면 번호가 다르므로 서로 다른 기저 번호 집합이 생길 수 있습니다.

## 직관

평면에서 다각형의 꼭짓점을 말하려면 그곳에서 만나는 두 변을 대면 됩니다. 기저 번호 집합은 "이 $n$개의 벽이 만나는 구석"이라고 구석을 부르는 방법입니다. 점은 끝없이 많지만 번호의 집합은 유한 개뿐이므로 차례로 살펴볼 수 있습니다. 다만 벽이 많이 모인 구석은 이름이 여럿일 수 있고, 벽들이 만나는 곳이 방 밖일 수도 있습니다. 앞의 것이 (6)이고, 뒤의 것이 가능하지 않은 기저 번호 집합입니다.

$u_B$는 $c$ 쪽으로 가려는 힘을 구석의 벽들이 어떻게 막고 있는지를 나타냅니다. $c$를 벽에 수직인 벡터 $r_i$들의 일차결합으로 썼을 때 계수가 모두 $0$ 이상이면 벽들이 힘을 온전히 받아 내므로 더 나아갈 수 없습니다. 계수가 음인 벽이 있으면 그 벽에서 떨어지는 쪽으로 움직여 값을 키울 수 있을지 모릅니다.

(4)의 등식 $\langle b, y_B \rangle = \langle c, x_B \rangle$는 $B$가 가능하지 않아도 성립합니다. 그래서 (5)의 (i)은 두 가능성, 곧 $x_B \in P$와 $u_B \ge 0$만 확인하면 끝납니다.

(3)은 가능한 기저 번호 집합이 있다는 것만 말합니다. 그것을 실제로 어떻게 찾는지, 곧 심플렉스 방법을 시작할 첫 집합을 계산하는 방법은 이 강의에서 다루지 않습니다.

## 증명

**(1)의 증명.** 다면체의 극점의 (1)의 (iv)를 $J = \{1, \dots, m\}$에 쓰면 첫 문장이 나온다. 기저 번호 집합은 $\{1, \dots, m\}$의 원소 $n$개인 부분집합이므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(m, n)$개 이하이다.

**(2)의 증명.** $A_h$는 다면체의 극점의 (1)의 (ii)에 의해 [[invertible-matrix|가역]]이다. $A_hx = b_h$인 것은 정확히 모든 $i \in B$에서 $\langle r_i, x \rangle = b_i$일 때이므로 $x_B = A_h^{-1}b_h$이다. $w = \bigl(u_B(h(1)), \dots, u_B(h(n))\bigr)$이라 하면, [[transpose|전치행렬]] $(A_h)^T$의 열이 $r_{h(1)}, \dots, r_{h(n)}$이므로 $(A_h)^T w = \sum_{i \in B} u_B(i)\,r_i = c$이고(유한집합 위의 합의 정의와 [[vector-space-over-a-field|체 위의 벡터공간]]의 (5)), 그 열은 일차독립이어서 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]에 의해 $(A_h)^T$도 가역이므로 $w = \bigl((A_h)^T\bigr)^{-1}c$이다.

**(3)의 증명.** 첫 문장은 다면체의 극점의 (3)이다. $P \ne \emptyset$이고 $\operatorname{rank} A = n$이면 다면체의 극점의 (5)에 의해 $P$에 극점이 있고, 첫 문장에 의해 그 극점을 정하는 가능한 기저 번호 집합이 있다.

**(4)의 증명.** $A^T$의 $j$번째 열은 $r_j$이므로 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $A^T y_B = \sum_{j \in \{1, \dots, m\}} (y_B)_j\,r_j$이고, $j \notin B$인 항은 $0$이므로 유한집합 위의 합의 (7)의 (iii)에 의해 이것은 $\sum_{i \in B} u_B(i)\,r_i = c$이다. 같은 방법으로
$$
\begin{aligned}
\langle b, y_B \rangle &= \sum_{i \in B} u_B(i)\,b_i \\
&= \sum_{i \in B} u_B(i)\langle r_i, x_B \rangle \\
&= \Bigl\langle \sum_{i \in B} u_B(i)\,r_i,\ x_B \Bigr\rangle \\
&= \langle c, x_B \rangle
\end{aligned}
$$
이다. 셋째 등호는 $\langle \cdot, x_B \rangle$이 선형사상이라는 것([[inner-product-space|내적과 내적공간]]의 (1))과 유한집합 위의 합의 (5)의 (i)이다. 부등식 꼴의 쌍대 문제의 조건은 $A^T y = c$, $y \ge 0$이고 첫째 조건은 늘 성립하므로, $y_B$가 가능한 점인 것은 정확히 $y_B \ge 0$, 곧 모든 $i \in B$에서 $u_B(i) \ge 0$일 때이다.

**(5)의 증명.** (i) $x_B \in P$이고 (4)에 의해 $y_B$는 쌍대 문제의 가능한 점이며 두 값이 같으므로 [[weak-duality-theorem|약 쌍대성]]의 (2)를 쓴다.

(ii) [[strong-duality-theorem|강 쌍대성 정리]]의 (1)에 의해 쌍대 문제의 최적해 $y$가 있고, [[complementary-slackness|상보 여유 조건]]의 (1)의 (i)에 의해 $i \notin I(x_B) = B$이면 $y_i = 0$이다. $A^T y = c$이므로 (4)의 증명처럼 $c = \sum_{i \in B} y_i\,r_i$이다. $u_B$가 하나뿐이므로 모든 $i \in B$에서 $u_B(i) = y_i \ge 0$이다.

**(6)의 증명.** 조건은 $x_1 \le 0$과 $-x_1 \le 0$이므로 $P = \{0\}$이고 $0$이 최적해이다. $e_1$과 $-e_1$은 $0$이 아니므로 $\{1\}$, $\{2\}$는 기저 번호 집합이고, 두 집합 모두 $0$을 정한다. $c = e_1 = 1 \cdot r_1 = (-1) \cdot r_2$이므로 $u_{\{1\}}(1) = 1$, $u_{\{2\}}(2) = -1$이다.

## 예시와 반례

:::example[두 변수의 문제에서 한 기저 번호 집합이 정하는 것]
조건이 $x_1 + 2x_2 \le 4$, $x_1 - x_2 \le 1$, $-x_1 \le 0$, $-x_2 \le 0$이고 $x_1 + x_2$를 최대화한다고 합시다. $B = \{1, 2\}$이면 $x_1 + 2x_2 = 4$, $x_1 - x_2 = 1$에서 $x_B = (2, 1)$이고, $-2 \le 0$, $-1 \le 0$이므로 $B$는 가능합니다.

$(1, 1) = u(1)(1, 2) + u(2)(1, -1)$을 풀면 $u_B(1) = \tfrac{2}{3}$, $u_B(2) = \tfrac{1}{3}$입니다. 둘 다 $0$ 이상이므로 $(2, 1)$은 최적해이고, $y_B = (\tfrac{2}{3}, \tfrac{1}{3}, 0, 0)$은 쌍대 문제의 최적해입니다. 값은 $2 + 1 = 3$이고 $4 \cdot \tfrac{2}{3} + 1 \cdot \tfrac{1}{3} = 3$입니다.
:::

:::example[사각뿔의 꼭대기]
$\mathbb{R}^3$에서 $x_1 + x_3 \le 1$, $-x_1 + x_3 \le 1$, $x_2 + x_3 \le 1$, $-x_2 + x_3 \le 1$, $-x_3 \le 0$은 꼭대기가 $(0, 0, 1)$인 사각뿔입니다. 꼭대기에서는 앞의 네 부등식이 모두 등호입니다. 네 행 $(1, 0, 1)$, $(-1, 0, 1)$, $(0, 1, 1)$, $(0, -1, 1)$ 가운데 아무 셋을 골라도 일차독립이므로 $C(4, 3) = 4$개의 기저 번호 집합이 이 한 점을 정합니다.
:::

:::counterexample[계수가 모두 $0$ 이상이지만 가능하지 않은 기저 번호 집합]
$x_1 \le 1$, $x_2 \le 1$, $x_1 + x_2 \le 1$에서 $x_1 + x_2$를 최대화합시다. $B = \{1, 2\}$이면 $u_B(1) = u_B(2) = 1$이지만 $x_B = (1, 1)$은 $1 + 1 \le 1$을 만족하지 않습니다. $y_B = (1, 1, 0)$은 쌍대 문제의 가능한 점이고 값은 $2$이지만, $(0, 0, 1)$의 값이 $1$이므로 최적해가 아닙니다. (5)의 (i)에서 $B$가 가능하다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$c = 0$이면 $u_B$와 $y_B$는 무엇입니까?]
$0 = \sum_{i \in B} 0 \cdot r_i$이고 $u_B$는 하나뿐이므로 $u_B$의 값은 모두 $0$이고 $y_B = 0$입니다. $B$가 가능하면 (5)의 (i)에 의해 $x_B$는 최적해입니다.
:::

:::check[대칭 꼴의 문제를 부등식 꼴로 고치면 $\{m + 1, \dots, m + n\}$은 언제 가능한 기저 번호 집합입니까?]
이 번호의 행은 $-e_1, \dots, -e_n$이므로 늘 기저 번호 집합이고, 정하는 점은 $0$입니다. $0$이 가능한 점인 것은 정확히 $0 \le b$일 때이므로, $b \ge 0$이면 가능하고 그렇지 않으면 가능하지 않습니다.
:::
