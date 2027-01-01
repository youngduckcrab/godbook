---
title: 심플렉스 방법의 예
title_en: Examples of the Simplex Method
aliases: [단체법의 예, 심플렉스 방법 풀이, simplex method worked examples, examples of the simplex method]
kind: proposition
field: optimization
msc: ["90C05"]
level: undergrad
summary: 변수가 둘인 세 문제를 블랜드 규칙으로 끝까지 푼다. 원점에서 두 번 옮겨 최적해에 이르는 문제, 한 번 옮긴 뒤 막는 부등식이 없어 위로 유계가 아님이 드러나는 문제, 점은 그대로이고 기저 번호 집합만 바뀌는 단계를 거치는 문제이다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, standard-inner-product, polyhedron, linear-program, dual-linear-program, basis-index-set, simplex-step, bland-rule]
proof: full
sources:
  - ref: allamigeon-katz-convex-polyhedra
    loc: "3.1. Bases and Basic Points, 3.2. Reduced Costs, 3.3. Pivoting, pp.5–7; Figure 1, p.3"
    checked: original
    note: "세 문제를 푸는 절차의 근거이다. 이 항목은 부등호와 최대화·최소화의 방향이 출처와 거꾸로이다. (1)의 문제는 이 사이트의 선형계획법의 쌍대성의 예의 (1)과 같은 문제이다. 변수가 둘인 문제의 그림에 점마다 그것을 정하는 기저를 적은 것이 p.3 의 Figure 1 이고, (1)과 (3)에서 점과 번호의 집합을 짝지은 것과 같은 종류이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
---

:::statement
$x \in \mathbb{R}^2$에 대한 다음 세 문제를 부등식 꼴의 [[linear-program|선형계획 문제]]로 적고, 부등식에 적힌 차례대로 번호 $1, 2, \dots$를 붙인다. 가능한 기저 번호 집합, $x_B$, $u_B$, $y_B$는 [[basis-index-set|기저 번호 집합과 그것이 정하는 점]]의 것이고, 열 $B_1, B_2, \dots$는 [[bland-rule|블랜드 규칙]]의 것이다.

1. (두 번 옮겨 최적해에 이르는 문제)
   $$
   \begin{aligned}
   &\text{최대화} && 3x_1 + 2x_2 \\
   &\text{조건} && x_1 + x_2 \le 4, \\
   & && 2x_1 + x_2 \le 6, \\
   & && -x_1 \le 0,\ -x_2 \le 0
   \end{aligned}
   $$
   에서 $B_1 = \{3, 4\}$는 가능하고, $B_2 = \{2, 4\}$, $B_3 = \{1, 2\}$이며 $B_3$은 최적으로 끝난다. 정하는 점은 차례로 $(0, 0)$, $(3, 0)$, $(2, 2)$이고 값은 $0$, $9$, $10$이다. $y_{B_3} = (1, 1, 0, 0)$은 쌍대 문제의 최적해이다. 이 문제의 기저 번호 집합은 원소가 $2$개인 부분집합 여섯 개 전부이고, 그 가운데 가능한 것은 $\{1, 2\}$, $\{1, 3\}$, $\{2, 4\}$, $\{3, 4\}$이다.
2. (위로 유계가 아닌 문제)
   $$
   \begin{aligned}
   &\text{최대화} && x_1 + x_2 \\
   &\text{조건} && x_1 - x_2 \le 1, \\
   & && -x_1 \le 0,\ -x_2 \le 0
   \end{aligned}
   $$
   에서 $B_1 = \{2, 3\}$은 가능하고, $B_2 = \{1, 3\}$이며 $B_2$는 유계가 아닌 것으로 끝난다. 모든 실수 $s \ge 0$에서 $(1 + s, s)$는 가능한 점이고 그 값은 $1 + 2s$이다.
3. (제자리에 머무는 단계가 있는 문제)
   $$
   \begin{aligned}
   &\text{최대화} && x_1 \\
   &\text{조건} && x_1 - x_2 \le 0, \\
   & && x_2 \le 1, \\
   & && -x_1 \le 0,\ -x_2 \le 0
   \end{aligned}
   $$
   에서 $B_1 = \{3, 4\}$는 가능하고, $B_2 = \{1, 4\}$, $B_3 = \{1, 2\}$이며 $B_3$은 최적으로 끝난다. $x_{B_1} = x_{B_2} = (0, 0)$이고 $x_{B_3} = (1, 1)$이다. 점 $(0, 0)$을 정하는 기저 번호 집합은 $\{1, 3\}$, $\{1, 4\}$, $\{3, 4\}$ 셋이다.
:::

:::english
Write the following three problems in $x \in \mathbb{R}^2$ as linear programs in inequality form and number the inequalities $1, 2, \dots$ in the order in which they are written. Feasible bases, $x_B$, $u_B$ and $y_B$ are those of the entry on bases, and the sequence $B_1, B_2, \dots$ is that of Bland's rule.

1. (An optimum after two moves) In
   $$
   \begin{aligned}
   &\text{maximize} && 3x_1 + 2x_2 \\
   &\text{subject to} && x_1 + x_2 \le 4, \\
   & && 2x_1 + x_2 \le 6, \\
   & && -x_1 \le 0,\ -x_2 \le 0
   \end{aligned}
   $$
   the set $B_1 = \{3, 4\}$ is a feasible basis, $B_2 = \{2, 4\}$, $B_3 = \{1, 2\}$, and $B_3$ ends with an optimum. The basic points are $(0, 0)$, $(3, 0)$, $(2, 2)$ in this order and the values are $0$, $9$, $10$. The vector $y_{B_3} = (1, 1, 0, 0)$ is an optimal solution of the dual problem. The bases of this problem are all six subsets with $2$ elements, and the feasible ones among them are $\{1, 2\}$, $\{1, 3\}$, $\{2, 4\}$, $\{3, 4\}$.
2. (A problem that is not bounded above) In
   $$
   \begin{aligned}
   &\text{maximize} && x_1 + x_2 \\
   &\text{subject to} && x_1 - x_2 \le 1, \\
   & && -x_1 \le 0,\ -x_2 \le 0
   \end{aligned}
   $$
   the set $B_1 = \{2, 3\}$ is a feasible basis, $B_2 = \{1, 3\}$, and $B_2$ ends as unbounded. For every real $s \ge 0$ the point $(1 + s, s)$ is feasible and its value is $1 + 2s$.
3. (A problem with a step that stays in place) In
   $$
   \begin{aligned}
   &\text{maximize} && x_1 \\
   &\text{subject to} && x_1 - x_2 \le 0, \\
   & && x_2 \le 1, \\
   & && -x_1 \le 0,\ -x_2 \le 0
   \end{aligned}
   $$
   the set $B_1 = \{3, 4\}$ is a feasible basis, $B_2 = \{1, 4\}$, $B_3 = \{1, 2\}$, and $B_3$ ends with an optimum. We have $x_{B_1} = x_{B_2} = (0, 0)$ and $x_{B_3} = (1, 1)$. The bases that determine the point $(0, 0)$ are the three sets $\{1, 3\}$, $\{1, 4\}$, $\{3, 4\}$.
:::

## 직관

한 단계마다 할 일은 네 가지입니다. 지금 있는 구석 $x_B$를 적고, $c$를 $B$의 행들로 써서 $u_B$를 구합니다. $u_B$에 음수가 있으면 그 가운데 번호가 가장 작은 것을 내보내며 갈 방향 $d$를 구합니다. 그 방향으로 가다가 처음 닿는 부등식을 비교해 새 번호를 들입니다.

(1)의 다각형은 꼭짓점이 네 개인 사각형입니다. 심플렉스 방법은 $(0, 0)$에서 변을 따라 $(3, 0)$으로, 다시 변을 따라 $(2, 2)$로 갑니다. $(2, 2)$에서는 $c = (3, 2)$가 두 행 $(1, 1)$과 $(2, 1)$의 합이므로 더 나아갈 수 없습니다. 이때의 계수 $1$, $1$이 그대로 쌍대 문제의 최적해가 됩니다.

(3)의 다각형은 꼭짓점이 $(0, 0)$, $(0, 1)$, $(1, 1)$인 삼각형인데, 부등식 $-x_2 \le 0$은 나머지 부등식에서 따라 나오는 군더더기입니다. 이 군더더기가 $(0, 0)$에 닿아 있어서 원점을 부르는 이름이 셋이 되고, 첫 단계는 이름만 바꿉니다.

:::figure{name="simplex-method-examples" alt="첫째 문제의 사각형 가능 영역. 심플렉스 방법이 (0, 0)에서 (3, 0)을 거쳐 (2, 2)로 옮겨 간 길이 화살표로 그려져 있고, 직선마다 부등식의 번호가 붙어 있다."}
문제와 단계를 바꾸며 지금의 점과 지나온 길을 볼 수 있습니다. 굵은 주황 직선은 기저 번호 집합 $B_k$에 든 부등식이고, 초록 점선은 지금의 점과 값이 같은 점들의 직선입니다. 셋째 문제의 첫 단계에서는 점은 그대로이고 번호만 바뀝니다.
:::

## 증명

:::idea
단계마다 $x_B$, $u_B$, $d$, $J$와 비를 차례로 계산해 심플렉스 방법의 한 단계와 블랜드 규칙의 정의에 맞추어 본다.
:::

:::proof
$r_j$는 $j$번째 행, $c$는 목적함수의 벡터이다. $d$와 $J$, 비는 [[simplex-step|심플렉스 방법의 한 단계]]의 것이다. $\mathbb{R}^2$에서 두 행이 일차독립인 것은 서로 배수가 아니라는 것과 같다.

**(1)의 증명.** $r_1 = (1, 1)$, $r_2 = (2, 1)$, $r_3 = (-1, 0)$, $r_4 = (0, -1)$이고 $b = (4, 6, 0, 0)$, $c = (3, 2)$이다. 어느 두 행도 서로 배수가 아니므로 원소가 두 개인 부분집합 여섯은 모두 기저 번호 집합이다. 정하는 점은
$$
\begin{aligned}
&\{1, 2\} : (2, 2), && \{1, 3\} : (0, 4), \\
&\{1, 4\} : (4, 0), && \{2, 3\} : (0, 6), \\
&\{2, 4\} : (3, 0), && \{3, 4\} : (0, 0)
\end{aligned}
$$
이다. $(4, 0)$은 $2 \cdot 4 + 0 = 8 > 6$, $(0, 6)$은 $0 + 6 > 4$이므로 가능한 점이 아니고, 나머지 네 점은 네 부등식을 모두 만족한다.

$B_1 = \{3, 4\}$. $c = -3r_3 - 2r_4$이므로 $u(3) = -3$, $u(4) = -2$이고 $3$이 나간다. $\langle r_3, d \rangle = -1$, $\langle r_4, d \rangle = 0$에서 $d = (1, 0)$이고 $\langle r_1, d \rangle = 1$, $\langle r_2, d \rangle = 2$이므로 $J = \{1, 2\}$이다. 비는 $1$에서 $\frac{4}{1} = 4$, $2$에서 $\frac{6}{2} = 3$이므로 $\lambda = 3$이고 $2$가 들어온다. $B_2 = \{2, 4\}$이고 $x_{B_2} = (3, 0)$, 값은 $9$이다.

$B_2 = \{2, 4\}$. $c = \frac{3}{2}r_2 - \frac{1}{2}r_4$이므로 $4$가 나간다. $\langle r_4, d \rangle = -1$, $\langle r_2, d \rangle = 0$에서 $d = (-\frac{1}{2}, 1)$이고 $\langle r_1, d \rangle = \frac{1}{2}$, $\langle r_3, d \rangle = \frac{1}{2}$이므로 $J = \{1, 3\}$이다. 비는 $1$에서 $\frac{4 - 3}{1/2} = 2$, $3$에서 $\frac{0 - (-3)}{1/2} = 6$이므로 $\lambda = 2$이고 $1$이 들어온다. $B_3 = \{1, 2\}$이고 $x_{B_3} = (3, 0) + 2(-\frac{1}{2}, 1) = (2, 2)$, 값은 $10$이다.

$B_3 = \{1, 2\}$. $c = r_1 + r_2$이므로 계수가 모두 $1$이고 최적으로 끝난다. $y_{B_3} = (1, 1, 0, 0)$은 블랜드 규칙의 (2)의 (i)에 의해 쌍대 문제의 최적해이다.

**(2)의 증명.** $r_1 = (1, -1)$, $r_2 = (-1, 0)$, $r_3 = (0, -1)$이고 $b = (1, 0, 0)$, $c = (1, 1)$이다. $B_1 = \{2, 3\}$은 $(0, 0)$을 정하고 $0 \le 1$이므로 가능하다. $c = -r_2 - r_3$이므로 $2$가 나간다. $d = (1, 0)$이고 $\langle r_1, d \rangle = 1$이므로 $J = \{1\}$, $\lambda = 1$이다. $B_2 = \{1, 3\}$이고 $x_{B_2} = (1, 0)$이다.

$c = r_1 - 2r_3$이므로 $B_2$에서는 $3$이 나간다. $\langle r_3, d \rangle = -1$, $\langle r_1, d \rangle = 0$에서 $d = (1, 1)$이고 $\langle r_2, d \rangle = -1$이므로 $J = \emptyset$이다. 따라서 유계가 아닌 것으로 끝난다. 심플렉스 방법의 한 단계의 (2)에 의해 $s \ge 0$이면 $x_{B_2} + sd = (1 + s, s)$는 가능한 점이고 값은 $1 + 2s$이다.

**(3)의 증명.** $r_1 = (1, -1)$, $r_2 = (0, 1)$, $r_3 = (-1, 0)$, $r_4 = (0, -1)$이고 $b = (0, 1, 0, 0)$, $c = (1, 0)$이다. $(0, 0)$은 네 부등식을 만족하고, 그 점에서 등호가 되는 번호는 $1$, $3$, $4$이다. $r_1$, $r_3$, $r_4$ 가운데 어느 둘도 서로 배수가 아니므로 $(0, 0)$을 정하는 기저 번호 집합은 $\{1, 3\}$, $\{1, 4\}$, $\{3, 4\}$이다.

$B_1 = \{3, 4\}$. $c = -r_3 + 0 \cdot r_4$이므로 $3$이 나간다. $d = (1, 0)$이고 $\langle r_1, d \rangle = 1$, $\langle r_2, d \rangle = 0$이므로 $J = \{1\}$이다. 비는 $\frac{0 - 0}{1} = 0$이므로 $\lambda = 0$이고 $1$이 들어온다. $B_2 = \{1, 4\}$이고 $x_{B_2} = (0, 0)$이다.

$B_2 = \{1, 4\}$. $c = r_1 - r_4$이므로 $4$가 나간다. $\langle r_4, d \rangle = -1$, $\langle r_1, d \rangle = 0$에서 $d = (1, 1)$이고 $\langle r_2, d \rangle = 1$, $\langle r_3, d \rangle = -1$이므로 $J = \{2\}$, $\lambda = \frac{1 - 0}{1} = 1$이다. $B_3 = \{1, 2\}$이고 $x_{B_3} = (1, 1)$이다.

$B_3 = \{1, 2\}$. $c = r_1 + r_2$이므로 계수가 모두 $1$이고 최적으로 끝난다.
:::

## 예시와 반례

:::example[(1)의 문제를 다른 규칙으로 풀기]
(1)의 문제에서 $B_1 = \{3, 4\}$일 때 $3$ 대신 $4$를 내보내면 $d = (0, 1)$이고 비는 $1$에서 $4$, $2$에서 $6$이므로 $1$이 들어와 $\{1, 3\}$, 점 $(0, 4)$로 갑니다. 값은 $8$입니다. 여기서 $c = 2r_1 - r_3$이므로 $3$이 나가고 $d = (1, -1)$입니다. 비는 $2$에서 $\frac{6 - 4}{1} = 2$, $4$에서 $\frac{0 - (-4)}{1} = 4$이므로 $2$가 들어와 $\{1, 2\}$, 점 $(2, 2)$에 이릅니다. 사각형을 반대쪽으로 돌아 같은 최적해에 닿았습니다.
:::

:::counterexample[목적함수를 바꾸면 최적으로 끝나는 유계가 아닌 다면체]
(2)의 다면체는 $(1 + s, s)$를 모두 품으므로 유계가 아닙니다. 그러나 같은 다면체에서 $x_1 - 2x_2$를 최대화하면 $\{2, 3\}$에서 $c = -r_2 + 2r_3$이므로 $2$가 나가고 (2)처럼 $\{1, 3\}$으로 옮깁니다. $c = r_1 + r_3$이므로 여기서 최적으로 끝나고 최적값은 점 $(1, 0)$에서의 $1$입니다. 다면체가 유계가 아니라는 것만으로는 문제가 위로 유계가 아니라고 할 수 없습니다.
:::

## 확인 질문

:::check[(1)의 세 값 $0$, $9$, $10$의 차이를 $\lambda$와 $u_B$로 설명할 수 있습니까?]
한 단계에서 값은 $-\lambda\,u_B(i)$만큼 커집니다. 첫 단계는 $-3 \cdot (-3) = 9$, 둘째 단계는 $-2 \cdot (-\tfrac{1}{2}) = 1$이므로 $0$, $9$, $10$이 됩니다.
:::

:::check[(3)의 문제에서 군더더기인 $-x_2 \le 0$을 빼면 어떻게 됩니까?]
번호 $1$, $2$, $3$만 남고 $(0, 0)$을 정하는 집합은 $\{1, 3\}$ 하나입니다. $c = -r_3 + 0 \cdot r_1$이므로 $3$이 나가고 $d = (1, 1)$, $J = \{2\}$, $\lambda = 1$이 되어 한 번에 $(1, 1)$로 갑니다.
:::
