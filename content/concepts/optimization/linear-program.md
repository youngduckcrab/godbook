---
title: 선형계획 문제
title_en: Linear Program
aliases: [선형계획법, 최적해, 최적값, 목적함수, linear programming, LP, optimal solution, feasible point]
kind: definition
field: optimization
msc: ["90C05"]
level: undergrad
summary: 다면체의 점 가운데 ⟨c, x⟩ 가 가장 큰 것이나 가장 작은 것을 찾는 선형계획 문제를 정의한다. 가능한 점, 위로 유계, 최적해와 최적값의 뜻을 정하고, 최소화와 최대화, 조건을 적는 세 꼴을 서로 바꾸는 방법과 최적해 전체의 집합이 다면체임을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, matrix, matrix-vector-product, system-of-linear-equations, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, convex-set, closed-set, polyhedron]
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, (1), p.4"
    checked: original
    note: "출처의 (1)은 이 항목의 대칭 꼴이고 'A linear program (LP) in inequality form' 이라 불린다. 이 항목의 부등식 꼴은 x ≥ 0 이 없는 것이라 이름의 뜻이 다르다. feasible, infeasible, unbounded 의 정의를 이 출처에서 가져왔다."
  - ref: allamigeon-katz-convex-polyhedra
    loc: "2. Polyhedra, Linear Programming and Duality, LP(A, b, c), p.4"
    checked: original
    note: "다면체 위에서 일차식을 최적화하는 문제라는 정의와 feasible point, objective function, optimal value, optimal solution 이라는 낱말이 여기 있다. 출처는 최적값을 하한으로 정하고 ±∞ 를 허락한다. 이 항목은 최적해가 있을 때만 최적값을 말한다. 최대화 문제를 목적함수의 부호를 바꾸어 최소화 문제로 고친다는 말도 같은 쪽에 있다."
  - ref: forsgren-wright-lp-optimality
    loc: "1. Introduction, (1.1)–(1.3), p.2; 2. Notation, definitions, and background results, p.3"
    checked: original
    note: "(1.1)은 등식 꼴의 최소화판(출처의 이름은 standard form 이고, m ≤ n 과 A 의 계수가 m 이라는 가정이 붙는다), (1.2)는 부등식 꼴의 최소화판(all-inequality form)이다. 출처는 p.2 에서 두 꼴을 서로 바꿀 수 있다고 말한다. (3)이 그 바꾸는 방법을 적은 것이다. p.3 은 c ≠ 0, A ≠ 0 을 가정하는데 이 항목은 가정하지 않는다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "9 Discussion and related work, 첫 문단, p.24"
    checked: original
    note: "출처의 예는 조건 x₂ ≤ 1, x ≥ 0 에서 x₂ 를 최대화하면 모든 (x₁, 1) (x₁ ≥ 0)이 최적해이고, 목적함수를 εx₁ + x₂ 로 바꾸면 유계가 아니게 된다는 것이다. 예시 '가능한 점의 집합은 유계가 아니지만 최적해가 있는 문제' 가 이 예의 앞부분과 같은 종류이다."
  - ref: forsgren-wright-lp-optimality
    loc: "4. Vertices and their properties, p.5"
    checked: original
    note: "x₁ + x₂ ≥ 1 에서 x₁ + x₂ 를 최소화하는 예가 있다. 이것도 가능한 점의 집합이 유계가 아니고 최적해 전체가 직선 x₁ + x₂ = 1 인 문제이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수라 하자. [[polyhedron|다면체]]와 위아래로 쌓은 행렬은 다면체 항목의 것이고, 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. 상계, 최댓값, 위로 유계 등은 [[upper-bound-and-supremum|상계와 상한 항목]]의 것이다.

**선형계획 문제.** $P$가 $\mathbb{R}^n$의 다면체이고 $c \in \mathbb{R}^n$이라 하자. $x \in P$ 가운데 $\langle c, x \rangle$가 가장 큰 것을 찾는 **최대화 문제**와 가장 작은 것을 찾는 **최소화 문제**를 통틀어 **선형계획 문제**(linear program)라 한다. 용어는 다음과 같다.

- $P$의 원소를 이 문제의 **가능한 점**(feasible point)이라 한다. $P \ne \emptyset$이면 문제가 **가능하다**(feasible), $P = \emptyset$이면 **불가능하다**(infeasible)고 한다.
- $x \in P$에서의 값이 $\langle c, x \rangle$인 함수 $P \to \mathbb{R}$를 **목적함수**(objective function)라 하고, $E = \{\langle c, x \rangle : x \in P\}$를 이 문제의 **값의 집합**이라 한다.
- 최대화 문제가 **위로 유계**인 것은 정확히 $E$가 위로 유계일 때이고, 최소화 문제가 **아래로 유계**인 것은 정확히 $E$가 아래로 유계일 때이다.
- 가능한 점 $x^*$가 최대화 문제의 **최적해**(optimal solution)인 것은 정확히 모든 $x \in P$에서 $\langle c, x \rangle \le \langle c, x^* \rangle$일 때이고, 최소화 문제의 최적해인 것은 정확히 모든 $x \in P$에서 $\langle c, x^* \rangle \le \langle c, x \rangle$일 때이다. 최적해 $x^*$가 있을 때 $\langle c, x^* \rangle$를 이 문제의 **최적값**(optimal value)이라 한다. 최적해가 없는 문제에는 최적값을 정하지 않는다.

**세 꼴.** $A$가 $m \times n$ [[matrix|행렬]]이고 $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$일 때, 최대화 문제를 적는 다음 세 꼴에 이름을 붙인다.

- **부등식 꼴**(inequality form)
  $$
  \begin{aligned}
  &\text{최대화} && \langle c, x \rangle \\
  &\text{조건} && Ax \le b
  \end{aligned}
  $$
- **대칭 꼴**(symmetric form)
  $$
  \begin{aligned}
  &\text{최대화} && \langle c, x \rangle \\
  &\text{조건} && Ax \le b,\ x \ge 0
  \end{aligned}
  $$
- **등식 꼴**(equality form)
  $$
  \begin{aligned}
  &\text{최대화} && \langle c, x \rangle \\
  &\text{조건} && Ax = b,\ x \ge 0
  \end{aligned}
  $$

가능한 점은 조건을 모두 만족하는 $x \in \mathbb{R}^n$이고, 그 전체는 다면체의 정의와 (4)의 (ii)에 의해 다면체이다. $A$, $b$, $c$ 가운데 영행렬이나 영벡터가 있어도 되고, $A$의 행이나 열이 영벡터여도 된다.

다음이 성립한다. $P$는 $\mathbb{R}^n$의 다면체이고 $c \in \mathbb{R}^n$이다.

1. (최적해와 최댓값) $P$ 위에서 $\langle c, x \rangle$를 최대화하는 문제의 가능한 점 $x^*$가 최적해인 것은 정확히 $\langle c, x^* \rangle$가 값의 집합 $E$의 최댓값일 때이다. 따라서 최적해가 있는 것은 정확히 $\max E$가 있을 때이고, 이때 최적값은 $\max E$이며 어느 최적해로 구해도 같다. 최적해가 있으면 문제는 가능하고 위로 유계이다. 최소화 문제에서도 최댓값과 위로 유계를 최솟값과 아래로 유계로 바꾸어 같은 말이 성립한다.
2. (최소화를 최대화로) $P$ 위에서 $\langle c, x \rangle$를 최소화하는 문제와 $\langle -c, x \rangle$를 최대화하는 문제는 가능한 점이 같고 최적해가 같다. 앞 문제가 아래로 유계인 것은 정확히 뒤 문제가 위로 유계일 때이고, 최적해가 있으면 두 최적값은 서로 부호만 다르다.
3. (꼴 바꾸기) 다음에서 처음 문제와 고친 문제는 값의 집합이 같다. 따라서 한쪽이 가능한 것, 위로 유계인 것, 최적해가 있는 것은 각각 다른 쪽도 그런 것과 같은 말이고, 최적해가 있으면 최적값이 같다.
   - (i) (대칭 꼴을 부등식 꼴로) $A$, $b$, $c$의 대칭 꼴의 문제는, 행렬 $\begin{pmatrix} A \\ -I_n \end{pmatrix}$, 우변 $b \frown 0$, 목적함수의 벡터 $c$인 부등식 꼴의 문제와 가능한 점이 같다. 여기서 $0 \in \mathbb{R}^n$이다.
   - (ii) (등식 꼴을 부등식 꼴로) $A$, $b$, $c$의 등식 꼴의 문제는, 행렬 $\begin{pmatrix} A \\ -A \\ -I_n \end{pmatrix}$, 우변 $(b \frown (-b)) \frown 0$, 목적함수의 벡터 $c$인 부등식 꼴의 문제와 가능한 점이 같다.
   - (iii) (부등식 꼴을 등식 꼴로) $A$, $b$, $c$의 부등식 꼴의 문제에 대하여, 변수가 $p, q \in \mathbb{R}^n$과 $s \in \mathbb{R}^m$이고
     $$
     \begin{aligned}
     &\text{최대화} && \langle c, p - q \rangle \\
     &\text{조건} && Ap - Aq + s = b, \\
     & && p \ge 0,\ q \ge 0, \\
     & && s \ge 0
     \end{aligned}
     $$
     인 문제는 $x = (p \frown q) \frown s$에 대한 등식 꼴의 문제이다. 이 문제의 가능한 점에서 $p - q$는 $Ax \le b$의 해이고, $Ax \le b$의 모든 해는 이렇게 얻어진다.
4. (최적해 전체의 집합) 선형계획 문제의 최적해 전체의 집합은 다면체이고, 따라서 [[convex-set|볼록집합]]이고 [[closed-set|닫힌집합]]이다. 특히 $A$, $b$, $c$의 부등식 꼴의 문제에 최적해가 있고 최적값이 $\beta$이면, $B = \begin{pmatrix} A \\ -c \end{pmatrix}$로 둘 때 최적해 전체의 집합은
   $$
   \begin{aligned}
   &\{x : Ax \le b,\ \langle -c, x \rangle \le -\beta\} \\
   &= \{x : Bx \le b \frown (-\beta)e_1 \}
   \end{aligned}
   $$
   이다.
5. (특별한 경우)
   - (i) $c = 0$이고 $P \ne \emptyset$이면 모든 가능한 점이 최적해이고 최적값은 $0$이다.
   - (ii) $P = \{a\}$이면 최적해는 $a$ 하나이고 최적값은 $\langle c, a \rangle$이다.
   - (iii) $A$가 영행렬인 부등식 꼴의 문제가 가능한 것은 정확히 $b \ge 0$일 때이다. $b \ge 0$이면 모든 $x \in \mathbb{R}^n$이 가능한 점이고, 최적해가 있는 것은 정확히 $c = 0$일 때이며, $c \ne 0$이면 위로 유계가 아니다.
:::

:::english
Let $m$, $n$ be natural numbers. Polyhedra and stacked matrices are those of the entry on polyhedra, $\le$ between vectors is the componentwise order on $\mathbb{R}^n$, and $\langle \cdot, \cdot \rangle$ is the standard inner product. Upper bounds, maxima, boundedness above and so on are those of the entry on upper bounds and suprema.

**Linear programs.** Let $P$ be a polyhedron in $\mathbb{R}^n$ and let $c \in \mathbb{R}^n$. The **maximization problem** of finding $x \in P$ for which $\langle c, x \rangle$ is largest and the **minimization problem** of finding $x \in P$ for which it is smallest are both called **linear programs**. The terminology is as follows.

- The elements of $P$ are the **feasible points** of the problem. The problem is **feasible** if $P \ne \emptyset$ and **infeasible** if $P = \emptyset$.
- The function $P \to \mathbb{R}$ whose value at $x \in P$ is $\langle c, x \rangle$ is the **objective function**, and $E = \{\langle c, x \rangle : x \in P\}$ is the **set of values** of the problem.
- A maximization problem is **bounded above** exactly when $E$ is bounded above, and a minimization problem is **bounded below** exactly when $E$ is bounded below.
- A feasible point $x^*$ is an **optimal solution** of the maximization problem exactly when $\langle c, x \rangle \le \langle c, x^* \rangle$ for all $x \in P$, and an optimal solution of the minimization problem exactly when $\langle c, x^* \rangle \le \langle c, x \rangle$ for all $x \in P$. When an optimal solution $x^*$ exists, $\langle c, x^* \rangle$ is the **optimal value** of the problem. No optimal value is assigned to a problem without an optimal solution.

**Three forms.** Let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. We name the following three ways of writing a maximization problem.

- **Inequality form**
  $$
  \begin{aligned}
  &\text{maximize} && \langle c, x \rangle \\
  &\text{subject to} && Ax \le b
  \end{aligned}
  $$
- **Symmetric form**
  $$
  \begin{aligned}
  &\text{maximize} && \langle c, x \rangle \\
  &\text{subject to} && Ax \le b,\ x \ge 0
  \end{aligned}
  $$
- **Equality form**
  $$
  \begin{aligned}
  &\text{maximize} && \langle c, x \rangle \\
  &\text{subject to} && Ax = b,\ x \ge 0
  \end{aligned}
  $$

The feasible points are the $x \in \mathbb{R}^n$ satisfying all the conditions, and by the definition of a polyhedron and its (4)(ii) they form a polyhedron. Some of $A$, $b$, $c$ may be a zero matrix or a zero vector, and rows or columns of $A$ may be zero vectors.

The following hold. Here $P$ is a polyhedron in $\mathbb{R}^n$ and $c \in \mathbb{R}^n$.

1. (Optimal solutions and maxima) A feasible point $x^*$ of the problem of maximizing $\langle c, x \rangle$ over $P$ is an optimal solution exactly when $\langle c, x^* \rangle$ is the maximum of the set of values $E$. Hence an optimal solution exists exactly when $\max E$ exists, and then the optimal value is $\max E$, whichever optimal solution is used. If an optimal solution exists, the problem is feasible and bounded above. For minimization problems the same holds with maxima and boundedness above replaced by minima and boundedness below.
2. (From minimization to maximization) The problem of minimizing $\langle c, x \rangle$ over $P$ and the problem of maximizing $\langle -c, x \rangle$ over $P$ have the same feasible points and the same optimal solutions. The former is bounded below exactly when the latter is bounded above, and if there is an optimal solution, the two optimal values differ only in sign.
3. (Changing the form) In each of the following the original problem and the rewritten problem have the same set of values. Hence feasibility, boundedness above and existence of an optimal solution for one are equivalent to the same for the other, and if there are optimal solutions, the optimal values are equal.
   - (i) (Symmetric form to inequality form) The problem in symmetric form for $A$, $b$, $c$ has the same feasible points as the problem in inequality form with matrix $\begin{pmatrix} A \\ -I_n \end{pmatrix}$, right side $b \frown 0$ and objective vector $c$. Here $0 \in \mathbb{R}^n$.
   - (ii) (Equality form to inequality form) The problem in equality form for $A$, $b$, $c$ has the same feasible points as the problem in inequality form with matrix $\begin{pmatrix} A \\ -A \\ -I_n \end{pmatrix}$, right side $(b \frown (-b)) \frown 0$ and objective vector $c$.
   - (iii) (Inequality form to equality form) For the problem in inequality form for $A$, $b$, $c$, the problem with variables $p, q \in \mathbb{R}^n$ and $s \in \mathbb{R}^m$
     $$
     \begin{aligned}
     &\text{maximize} && \langle c, p - q \rangle \\
     &\text{subject to} && Ap - Aq + s = b, \\
     & && p \ge 0,\ q \ge 0, \\
     & && s \ge 0
     \end{aligned}
     $$
     is a problem in equality form for $x = (p \frown q) \frown s$. At its feasible points $p - q$ is a solution of $Ax \le b$, and every solution of $Ax \le b$ is obtained in this way.
4. (The set of optimal solutions) The set of all optimal solutions of a linear program is a polyhedron, hence a convex set and a closed set. In particular, if the problem in inequality form for $A$, $b$, $c$ has an optimal solution and its optimal value is $\beta$, then, with $B = \begin{pmatrix} A \\ -c \end{pmatrix}$, the set of all optimal solutions is
   $$
   \begin{aligned}
   &\{x : Ax \le b,\ \langle -c, x \rangle \le -\beta\} \\
   &= \{x : Bx \le b \frown (-\beta)e_1 \}.
   \end{aligned}
   $$
5. (Special cases)
   - (i) If $c = 0$ and $P \ne \emptyset$, every feasible point is an optimal solution and the optimal value is $0$.
   - (ii) If $P = \{a\}$, then $a$ is the only optimal solution and the optimal value is $\langle c, a \rangle$.
   - (iii) A problem in inequality form with $A$ the zero matrix is feasible exactly when $b \ge 0$. If $b \ge 0$, every $x \in \mathbb{R}^n$ is a feasible point, an optimal solution exists exactly when $c = 0$, and if $c \ne 0$ the problem is not bounded above.
:::

## 직관

재료의 양이 정해져 있을 때 이익을 가장 크게 하는 생산량을 정하는 문제를 생각해 봅시다. 생산량 $x$를 정하면 쓰는 재료의 양은 $Ax$이고 이익은 $\langle c, x \rangle$입니다. 재료가 $b$만큼 있으니 $Ax \le b$이고, 생산량이므로 $x \ge 0$입니다. 대칭 꼴이 바로 이 문제입니다.

최적해가 있다는 말에는 서로 다른 두 가지가 들어 있습니다. 값이 위로 막혀 있다는 것과, 그 막힌 끝에 실제로 닿는 점이 있다는 것입니다. 앞의 것은 "위로 유계", 뒤의 것은 "최댓값이 있다"입니다. 정의에서는 둘을 나누어 적었고, 위로 유계이기만 하면 최댓값이 있다는 것은 증명이 필요한 정리입니다. 불가능한 문제는 값의 집합이 공집합이라 위로 유계이기는 하지만 최적해가 없다는 점도 조심해야 합니다.

세 꼴은 같은 문제를 적는 세 가지 방법입니다. 부등식 꼴은 다면체의 정의와 꼭 맞고, 대칭 꼴은 양을 나타내는 변수에 자연스럽고, 등식 꼴은 [[system-of-linear-equations|연립일차방정식]]의 계산을 쓰기 좋습니다. (3)의 (iii)에서 $s = b - Ax$는 재료가 남은 양입니다. 부등식을 "남은 양이 $0$ 이상인 등식"으로 읽는 것입니다.

## 증명

**(1)의 증명.** $\langle c, x^* \rangle \in E$이므로, $x^*$가 최대화 문제의 최적해라는 것은 $\langle c, x^* \rangle$가 $E$의 상계라는 것, 곧 $E$의 최댓값이라는 것과 같은 말이다. $\max E$가 있으면 $E$의 원소이므로 $\max E = \langle c, x^* \rangle$인 $x^* \in P$가 있고, 이 $x^*$가 최적해이다. 최댓값은 있으면 하나뿐이므로(상계와 상한 항목의 (1)) 최적값은 최적해를 고르는 데 따르지 않는다. 최적해가 있으면 $P \ne \emptyset$이고 $\max E$가 $E$의 상계이다. 최소화 문제에서도 부등호의 방향을 바꾸어 같은 방법으로 보인다.

**(2)의 증명.** $\langle -c, x \rangle = -\langle c, x \rangle$이므로 $\langle c, x^* \rangle \le \langle c, x \rangle$는 $\langle -c, x \rangle \le \langle -c, x^* \rangle$와 같은 말이다([[order-properties-of-reals|실수의 순서]]의 (3)의 (iii)). 따라서 최적해가 같고 최적값은 부호만 다르다. 뒤 문제의 값의 집합은 $-E = \{-t : t \in E\}$이므로 유계에 관한 말은 [[infimum-exists|하한의 존재]]의 (1)이다.

**(3)의 증명.** 값의 집합이 같으면 가능한 것은 그 집합이 공집합이 아니라는 것, 위로 유계인 것은 그 집합이 위로 유계라는 것, 최적해가 있는 것은 (1)에 의해 그 집합에 최댓값이 있다는 것이므로 뒤의 말들이 따라온다. 값의 집합이 같음을 보이면 된다.

(i), (ii) 다면체의 (2)의 (ii), (iii)에 의해 $Ax \le b$이고 $x \ge 0$인 것은 정확히 $\begin{pmatrix} A \\ -I_n \end{pmatrix} x \le b \frown 0$일 때이고, $Ax = b$이고 $x \ge 0$인 것은 정확히 $\begin{pmatrix} A \\ -A \\ -I_n \end{pmatrix} x \le (b \frown (-b)) \frown 0$일 때이다. 가능한 점이 같고 목적함수도 같으므로 값의 집합이 같다.

(iii) $M = ((A \mid -A) \mid I_m)$은 $m \times (2n + m)$ 행렬이고, 다면체의 (1)의 (iii)과 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3), (4)에 의해
$$
M((p \frown q) \frown s) = Ap - Aq + s
$$
이다. 성분별 순서의 (7)에 의해 $(p \frown q) \frown s \ge 0$인 것은 정확히 $p \ge 0$, $q \ge 0$, $s \ge 0$일 때이고, [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (iii)에 의해 목적함수의 값 $\langle c, p - q \rangle = \langle c, p \rangle - \langle c, q \rangle$는 $(c \frown (-c)) \frown 0$과 $(p \frown q) \frown s$의 내적이다. 따라서 이 문제는 등식 꼴이다. 가능한 점에서 $x = p - q$로 두면 $Ax = Ap - Aq = b - s \le b$이고 값은 $\langle c, x \rangle$이다. 거꾸로 $Ax \le b$이면 성분별 순서의 (8)에 의해 $x = p - q$인 $p \ge 0$, $q \ge 0$이 있고, $s = b - Ax \ge 0$으로 두면 $(p \frown q) \frown s$는 가능한 점이며 값은 $\langle c, x \rangle$이다. 그러므로 값의 집합이 같다.

**(4)의 증명.** 최적해가 없으면 최적해 전체의 집합은 $\emptyset$이고, 다면체의 (3)에 의해 다면체이다. 최적해가 있다고 하자. (2)에 의해 최대화 문제만 보면 되고, 다면체 $P$는 $\{x : Ax \le b\}$로 쓸 수 있으므로 부등식 꼴의 문제라 해도 된다. 최적값을 $\beta$라 하면, 가능한 점 $x$가 최적해인 것은 (1)에 의해 정확히 $\langle c, x \rangle = \beta$일 때이다. $\beta$는 $E$의 상계이므로 이것은 $\langle c, x \rangle \ge \beta$, 곧 $\langle -c, x \rangle \le -\beta$와 같은 말이다. 두 집합이 같다는 것은 다면체의 (2)의 (ii)이고, 따라서 최적해 전체의 집합은 다면체이다. 볼록이고 닫혀 있다는 것은 다면체의 (5)이다.

**(5)의 증명.** (i) $c = 0$이면 모든 $x \in P$에서 $\langle c, x \rangle = 0$이므로 모든 점이 최적해이다. (ii) 가능한 점이 $a$뿐이므로 정의의 조건은 $\langle c, a \rangle \le \langle c, a \rangle$ 하나이다. (iii) 모든 $x$에서 $Ax = 0$이므로 $Ax \le b$는 $b \ge 0$과 같은 말이다. $b \ge 0$이고 $c = 0$이면 (i)에 의해 최적해가 있다. $b \ge 0$이고 $c \ne 0$이면 $\gamma = \langle c, c \rangle > 0$이고, 실수 $\beta$가 무엇이든 $x = \gamma^{-1}(\beta + 1)c$에서 $\langle c, x \rangle = \beta + 1 > \beta$이므로 $\beta$는 $E$의 상계가 아니다. 곧 위로 유계가 아니고 (1)에 의해 최적해도 없다.

## 예시와 반례

:::example[가능한 점의 집합은 유계가 아니지만 최적해가 있는 문제]
$x \in \mathbb{R}^2$에 대하여 조건 $x_1 \le 2$, $x_2 \le 3$에서 $x_1$을 최대화합시다. $c = (1, 0)$입니다. 가능한 점의 집합은 왼쪽과 아래로 끝없이 뻗지만 값은 $2$ 이하이고, $x_2 \le 3$인 모든 $(2, x_2)$가 최적해입니다. 최적해는 하나가 아니고, 그 전체는 반직선입니다.

목적함수를 $x_1 + x_2$로 바꾸면 값은 $5$ 이하이고, $5$가 되려면 $x_1 = 2$, $x_2 = 3$이어야 하므로 최적해는 $(2, 3)$ 하나입니다.
:::

:::example[같은 문제를 등식 꼴로 고치기]
$n = m = 1$이고 조건이 $2x_1 \le 6$일 때 $x_1$을 최대화하는 문제를 (3)의 (iii)으로 고치면, 변수가 $p, q, s \ge 0$이고 조건이 $2p - 2q + s = 6$일 때 $p - q$를 최대화하는 문제입니다. 처음 문제의 최적해는 $3$ 하나이지만 고친 문제의 최적해는 $(p, q, s) = (3 + q, q, 0)$ ($q \ge 0$) 전부입니다. 값의 집합은 같아도 처음 문제의 최적해 하나에 고친 문제의 최적해가 여럿 대응합니다.
:::

:::counterexample[조건 $x_1 x_2 \ge 1$, $x \ge 0$에서 $x_1$의 최소화]
이 조건들은 일차부등식계가 아니므로 이것은 선형계획 문제로 적은 것이 아닙니다. 가능한 점에서는 $x_1 > 0$이고, $t > 0$이면 $(t, t^{-1})$이 가능한 점이므로 값의 집합은 $\{t \in \mathbb{R} : t > 0\}$입니다. 하한은 $0$이지만 최솟값은 없습니다. 아래로 유계라는 것과 최적해가 있다는 것이 정의만으로는 같은 말이 아님을 보여 줍니다.
:::

## 확인 질문

:::check[$n = 1$이고 조건이 $-x_1 \le 0$일 때 $x_1$을 최대화하는 문제와 최소화하는 문제에 각각 최적해가 있습니까?]
가능한 점은 $0$ 이상인 수 전부입니다. 최대화 문제는 위로 유계가 아니므로 (1)에 의해 최적해가 없고, 이때는 최적값도 정하지 않습니다. 최소화 문제의 최적해는 $0$이고 최적값은 $0$입니다. 같은 다면체와 같은 $c$라도 최대화인지 최소화인지에 따라 답이 다릅니다.
:::

:::check[불가능한 최대화 문제는 위로 유계입니까?]
정의대로 읽으면 그렇습니다. 값의 집합이 공집합이고, 모든 실수가 공집합의 상계입니다. 그래서 "위로 유계이다"만으로는 최적해가 있다고 할 수 없고 "가능하고 위로 유계이다"라고 말해야 합니다. 거꾸로 "위로 유계가 아니다"라고 하면 문제가 가능하다는 것까지 들어 있습니다.
:::
