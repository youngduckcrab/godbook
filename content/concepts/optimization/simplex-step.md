---
title: 심플렉스 방법의 한 단계
title_en: One Step of the Simplex Method
aliases: [심플렉스 방법, 단체법, 피벗, 단체법의 한 단계, simplex method, pivot step, pivoting, ratio test, entering and leaving index]
kind: theorem
field: optimization
msc: ["90C05"]
level: undergrad
summary: 가능한 기저 번호 집합 B 에서 목적함수의 계수 가운데 음인 것이 있으면, 그 번호의 부등식에서 떨어지고 나머지 등호는 지키는 방향으로 움직일 수 있다. 막는 부등식이 하나도 없으면 문제는 위로 유계가 아니고, 있으면 처음 막는 부등식의 번호를 넣고 떨어진 번호를 빼어 새 가능한 기저 번호 집합을 얻는다. 목적함수의 값은 줄지 않는다.
requires: [finite-set, adding-or-removing-an-element, maximum-of-finite-set, order-properties-of-reals, real-number-arithmetic, sum-over-a-finite-set-in-an-abelian-group, matrix, standard-inner-product, inner-product-space, componentwise-order-on-rn, polyhedron, extreme-points-of-a-polyhedron, linear-program, basis-index-set]
proof: full
sources:
  - ref: allamigeon-katz-convex-polyhedra
    loc: "3.3. Pivoting, pp.6–7, 식 (2), p.7; 4.3. Pivoting over lex-feasible bases, p.10"
    checked: original
    note: "출처는 조건을 Ax ≥ b 로 적고 최소화하므로 부등호의 방향이 거꾸로이다. 떠나는 번호와 들어오는 번호(출처는 leaving variable, entering variable 이라 부른다), 방향 벡터, 막는 부등식이 없으면 유계가 아니라는 것, 비의 최솟값인 식 (2), 새 집합이 가능한 기저 번호 집합이고 목적함수의 값이 나빠지지 않는다는 것이 모두 이 절에 있다. 출처는 마지막 것을 보일 수 있다고만 적고, 이 항목은 증명한다. 비의 최솟값이 0 이면 점이 그대로이고 번호의 집합만 바뀐다는 (4)의 경우도 p.7 에 있다. 우변을 흔들어 사전식 순서로 견주는 판에서는 새 집합이 가능한 기저라는 것과 값이 순감소한다는 것을 p.10 에서 증명한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. $r_j$는 $A$의 $j$번째 행, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고 $P = \{x \in \mathbb{R}^n : Ax \le b\}$이다. 주어진 문제는 $P$ 위에서 $\langle c, x \rangle$를 최대화하는 [[linear-program|선형계획 문제]]이다. 기저 번호 집합, $x_B$, $u_B$, 가능하다는 것은 [[basis-index-set|기저 번호 집합과 그것이 정하는 점]]의 것이고, $I(x)$는 [[extreme-points-of-a-polyhedron|다면체의 극점]]의 등호가 되는 번호 집합이다.

$B$가 $A$의 가능한 기저 번호 집합이고, $i \in B$이며 $u_B(i) < 0$이라 하자. 다음이 성립한다.

1. (방향) $\langle r_i, d \rangle = -1$이고 모든 $k \in B - \{i\}$에서 $\langle r_k, d \rangle = 0$인 $d \in \mathbb{R}^n$이 정확히 하나 있다. 이 $d$에 대하여 $\langle c, d \rangle = -u_B(i) > 0$이다. 또
   $$
   \begin{aligned}
   J = \{&j \in \{1, \dots, m\} : \\
   &\langle r_j, d \rangle > 0\}
   \end{aligned}
   $$
   로 두면 $J \cap B = \emptyset$이다.
2. (막는 부등식이 없는 경우) $J = \emptyset$이면, $s \ge 0$인 모든 실수 $s$에서 $x_B + sd \in P$이고 $\langle c, x_B + sd \rangle = \langle c, x_B \rangle - s\,u_B(i)$이다. 따라서 주어진 문제는 위로 유계가 아니다.
3. (막는 부등식이 있는 경우) $J \ne \emptyset$이라 하고
   $$
   \lambda = \min\left\{\frac{b_j - \langle r_j, x_B \rangle}{\langle r_j, d \rangle} : j \in J\right\}
   $$
   로 두자. $\lambda \ge 0$이고, $s \ge 0$인 실수 $s$에 대하여 $x_B + sd \in P$인 것은 정확히 $s \le \lambda$일 때이다. 최솟값을 이루는, 곧 $b_j - \langle r_j, x_B \rangle = \lambda\langle r_j, d \rangle$인 $j \in J$를 하나 잡아 $B' = (B - \{i\}) \cup \{j\}$로 두면 다음이 성립한다.
   - (i) $B'$은 가능한 기저 번호 집합이고 $x_{B'} = x_B + \lambda d$이다.
   - (ii) $\langle c, x_{B'} \rangle = \langle c, x_B \rangle - \lambda\,u_B(i) \ge \langle c, x_B \rangle$이고, 등호는 정확히 $\lambda = 0$일 때 성립한다.
4. (제자리에 머무는 경우) (3)에서 $\lambda = 0$, $x_{B'} = x_B$, $J \cap I(x_B) \ne \emptyset$은 서로 같은 말이다. $I(x_B) = B$이면 $\lambda > 0$이다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. Let $r_j$ be the $j$-th row of $A$, let $\langle \cdot, \cdot \rangle$ be the standard inner product, and put $P = \{x \in \mathbb{R}^n : Ax \le b\}$. The given problem is the linear program that maximizes $\langle c, x \rangle$ over $P$. Bases, $x_B$, $u_B$ and feasibility of a basis are those of the entry on bases, and $I(x)$ is the set of active indices of the entry on extreme points of a polyhedron.

Let $B$ be a feasible basis of $A$, let $i \in B$ and suppose $u_B(i) < 0$. The following hold.

1. (Direction) There is exactly one $d \in \mathbb{R}^n$ with $\langle r_i, d \rangle = -1$ and $\langle r_k, d \rangle = 0$ for every $k \in B - \{i\}$. For this $d$ we have $\langle c, d \rangle = -u_B(i) > 0$. Moreover, if
   $$
   \begin{aligned}
   J = \{&j \in \{1, \dots, m\} : \\
   &\langle r_j, d \rangle > 0\}
   \end{aligned},
   $$
   then $J \cap B = \emptyset$.
2. (No blocking inequality) If $J = \emptyset$, then $x_B + sd \in P$ and $\langle c, x_B + sd \rangle = \langle c, x_B \rangle - s\,u_B(i)$ for every real $s \ge 0$. Hence the given problem is not bounded above.
3. (Some blocking inequality) Suppose $J \ne \emptyset$ and put
   $$
   \lambda = \min\left\{\frac{b_j - \langle r_j, x_B \rangle}{\langle r_j, d \rangle} : j \in J\right\}.
   $$
   Then $\lambda \ge 0$, and for real $s \ge 0$ we have $x_B + sd \in P$ exactly when $s \le \lambda$. Take $j \in J$ attaining the minimum, that is, with $b_j - \langle r_j, x_B \rangle = \lambda\langle r_j, d \rangle$, and put $B' = (B - \{i\}) \cup \{j\}$. Then the following hold.
   - (i) $B'$ is a feasible basis and $x_{B'} = x_B + \lambda d$.
   - (ii) $\langle c, x_{B'} \rangle = \langle c, x_B \rangle - \lambda\,u_B(i) \ge \langle c, x_B \rangle$, with equality exactly when $\lambda = 0$.
4. (Staying in place) In (3), the statements $\lambda = 0$, $x_{B'} = x_B$ and $J \cap I(x_B) \ne \emptyset$ are equivalent. If $I(x_B) = B$, then $\lambda > 0$.
:::

$B$에서 $B'$으로 옮기는 것을 **심플렉스 방법**(simplex method)의 한 단계라 하고, $i$를 $B$에서 **나가는** 번호, $j$를 **들어오는** 번호라 부릅니다. 심플렉스 방법은 가능한 기저 번호 집합 하나에서 출발해, $u_B$의 값이 모두 $0$ 이상이 되거나 $J = \emptyset$이 될 때까지 이 단계를 되풀이하는 방법입니다. $u_B(i) < 0$인 $i$가 여럿이거나 최솟값을 이루는 $j$가 여럿일 때 어느 것을 잡을지는 따로 정해야 합니다.

## 직관

구석에 서 있는 사람을 생각해 봅시다. $n$개의 벽에 닿아 있고, 가고 싶은 쪽은 $c$입니다. $u_B(i) < 0$이라는 것은 벽 $i$가 앞을 막기는커녕 그 벽에서 떨어지면 $c$ 쪽으로 가까워진다는 뜻입니다. 그래서 벽 $i$에서만 떨어지고 나머지 $n - 1$개의 벽에는 계속 붙은 채로 걸어갑니다. 이렇게 갈 수 있는 길은 직선 하나뿐이고, 그 방향이 $d$입니다.

걷다 보면 두 가지 일 가운데 하나가 일어납니다. 앞을 막는 벽이 하나도 없으면 끝없이 걸어가며 값을 키울 수 있습니다. 막는 벽이 있으면 처음 만나는 벽에서 멈춥니다. 비 $\frac{b_j - \langle r_j, x_B \rangle}{\langle r_j, d \rangle}$는 벽 $j$까지 남은 여유를 그 벽에 다가가는 빠르기로 나눈 것, 곧 벽 $j$에 닿을 때까지 걸리는 시간입니다. 멈춘 곳에서는 떨어진 벽 $i$ 대신 새 벽 $j$에 닿아 있으므로 다시 구석입니다.

출발하는 구석에 이미 다른 벽이 닿아 있으면 걸리는 시간이 $0$일 수 있습니다. 그때는 점은 그대로이고 구석을 부르는 번호의 집합만 바뀝니다. 이것이 (4)입니다. $B$가 가능하다는 가정은 $\lambda \ge 0$이라는 데 쓰이고, $u_B(i) < 0$이라는 가정은 값이 줄지 않는다는 데 쓰입니다.

## 증명

:::idea
$B$의 행들이 일차독립이므로 $d$가 하나로 정해지고, $c$를 $B$의 행들로 쓴 식에서 $\langle c, d \rangle$이 나온다. $x_B + sd$가 만족해야 할 부등식을 $\langle r_j, d \rangle$의 부호로 나누어 본다.
:::

:::hint
$B'$의 행들과 모두 직교하는 벡터 $e$를 잡고 $e + \langle r_i, e \rangle d$가 $B$의 행들과 어떤 내적을 갖는지 계산해 보자.
:::

:::proof
**(1)의 증명.** [[extreme-points-of-a-polyhedron|다면체의 극점]]의 (1)의 (iii)에 $\beta(i) = -1$, $\beta(k) = 0$ ($k \in B - \{i\}$)을 넣으면 $d$가 정확히 하나 있다. $c = \sum_{k \in B} u_B(k)\,r_k$이고 $\langle \cdot, d \rangle$은 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 선형사상이므로, [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (5)의 (i)과 (4)의 (iv)에 의해
$$
\begin{aligned}
\langle c, d \rangle &= \sum_{k \in B} u_B(k)\langle r_k, d \rangle \\
&= u_B(i)\langle r_i, d \rangle = -u_B(i) > 0
\end{aligned}
$$
이다. $k \in B$이면 $\langle r_k, d \rangle \le 0$이므로 $k \notin J$이다.

**(2)의 증명.** 모든 $j$에서 $\langle r_j, d \rangle \le 0$이고 $x_B \in P$이므로, $s \ge 0$이면 $\langle r_j, x_B + sd \rangle = \langle r_j, x_B \rangle + s\langle r_j, d \rangle \le b_j$이다. 값에 관한 등식은 (1)에서 나온다. $-u_B(i) > 0$이므로 이 값은 $s$를 키우면 어떤 실수보다도 커진다.

**(3)의 증명.** $J$는 공집합이 아닌 유한집합이고 $x_B \in P$이므로 각 비는 $0$ 이상이다. 따라서 [[maximum-of-finite-set|유한집합의 최솟값]]의 (1)과 (5)에 의해 $\lambda$가 있고 $\lambda \ge 0$이다. $s \ge 0$이라 하자. $j \notin J$이면 (2)의 증명처럼 $\langle r_j, x_B + sd \rangle \le b_j$이다. $j \in J$이면 $\langle r_j, x_B + sd \rangle \le b_j$인 것은 정확히 $s \le \frac{b_j - \langle r_j, x_B \rangle}{\langle r_j, d \rangle}$일 때이다. 따라서 $x_B + sd \in P$인 것은 정확히 $s$가 모든 비 이하일 때, 곧 $s \le \lambda$일 때이다.

(i) $j \in J$이므로 (1)에 의해 $j \notin B$이고, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]에 의해 $|B'| = n$이다. $B'$의 행들이 일차독립임을 다면체의 극점의 (1)의 (ii)의 (라)로 보이자. $e \in \mathbb{R}^n$이고 모든 $k \in B'$에서 $\langle r_k, e \rangle = 0$이라 하고 $t = \langle r_i, e \rangle$로 두자. $e + td$는 $r_i$와의 내적이 $t - t = 0$이고, $k \in B - \{i\}$이면 $r_k$와의 내적이 $0 + t \cdot 0 = 0$이다. $B$의 행들이 일차독립이므로 (라)에 의해 $e + td = 0$, 곧 $e = -td$이다. $0 = \langle r_j, e \rangle = -t\langle r_j, d \rangle$이고 $\langle r_j, d \rangle > 0$이므로 $t = 0$이고 $e = 0$이다. 따라서 $B'$은 기저 번호 집합이다.

$x' = x_B + \lambda d$로 두자. $k \in B - \{i\}$이면 $\langle r_k, x' \rangle = \langle r_k, x_B \rangle = b_k$이고, $\langle r_j, x' \rangle = \langle r_j, x_B \rangle + \lambda\langle r_j, d \rangle = b_j$이다. 이런 점은 하나뿐이므로 $x_{B'} = x'$이다. $\lambda \ge 0$이고 $\lambda \le \lambda$이므로 앞에서 보인 것에 의해 $x' \in P$이다.

(ii) (i)과 (1)에 의해 $\langle c, x_{B'} \rangle = \langle c, x_B \rangle + \lambda\langle c, d \rangle = \langle c, x_B \rangle - \lambda\,u_B(i)$이다. $-u_B(i) > 0$이고 $\lambda \ge 0$이므로 더해지는 수는 $0$ 이상이고, 정확히 $\lambda = 0$일 때 $0$이다.

**(4)의 증명.** $\langle r_i, d \rangle = -1$이므로 $d \ne 0$이고, $x_{B'} = x_B + \lambda d$가 $x_B$와 같은 것은 정확히 $\lambda = 0$일 때이다. 비가 모두 $0$ 이상이므로 $\lambda = 0$인 것은 정확히 어떤 $j \in J$에서 비가 $0$일 때, 곧 $\langle r_j, x_B \rangle = b_j$일 때이고, 이것은 $J \cap I(x_B) \ne \emptyset$이라는 말이다. $I(x_B) = B$이면 (1)에 의해 $J \cap I(x_B) = \emptyset$이므로 $\lambda \ne 0$이다.
:::

## 예시와 반례

:::example[단위 정사각형에서의 한 단계]
조건이 $x_1 \le 1$, $x_2 \le 1$, $-x_1 \le 0$, $-x_2 \le 0$이고 $2x_1 + x_2$를 최대화한다고 합시다. $B = \{3, 4\}$이면 $x_B = (0, 0)$이고 $c = -2r_3 - r_4$이므로 $u_B(3) = -2$, $u_B(4) = -1$입니다.

$i = 3$을 내보내면 $\langle r_3, d \rangle = -d_1 = -1$, $\langle r_4, d \rangle = -d_2 = 0$에서 $d = (1, 0)$입니다. $J = \{1\}$이고 $\lambda = \frac{1 - 0}{1} = 1$이므로 $B' = \{1, 4\}$, $x_{B'} = (1, 0)$입니다. 값은 $0$에서 $2 = 0 - 1 \cdot (-2)$로 커집니다.
:::

:::example[점은 그대로이고 번호의 집합만 바뀌는 단계]
$n = 1$이고 조건이 $x_1 \le 0$, $-x_1 \le 0$, 목적함수가 $x_1$이면 $P = \{0\}$입니다. $B = \{2\}$에서 $u_B(2) = -1$이고 $d = e_1$, $J = \{1\}$, $\lambda = 0$입니다. $B' = \{1\}$이고 $x_{B'} = x_B = 0$이지만 $u_{B'}(1) = 1$이 되어 이제 최적해라는 것이 확인됩니다. $\lambda = 0$인 단계가 헛일은 아닙니다.
:::

:::counterexample[비가 가장 작지 않은 번호를 넣은 경우]
단위 정사각형에 조건 $x_1 \le 3$을 다섯째로 더하고 $B = \{3, 4\}$, $i = 3$에서 시작하면 $d = (1, 0)$, $J = \{1, 5\}$이고 비는 $1$과 $3$입니다. 비가 큰 $j = 5$를 넣으면 $\{4, 5\}$가 정하는 점은 $(3, 0)$이고, $x_1 \le 1$을 만족하지 않으므로 가능하지 않습니다.
:::

## 확인 질문

:::check[(3)에서 $B'$의 $u_{B'}(j)$의 부호는 무엇입니까?]
양수입니다. $c = \sum_{k \in B'} u_{B'}(k)\,r_k$와 $d$의 내적에서 $k \in B - \{i\}$인 항은 $0$이므로 $\langle c, d \rangle = u_{B'}(j)\langle r_j, d \rangle$입니다. $\langle c, d \rangle > 0$이고 $\langle r_j, d \rangle > 0$이므로 $u_{B'}(j) > 0$입니다. 그래서 방금 들어온 번호가 바로 다음 단계에서 나가는 일은 없습니다.
:::

:::check[$n = 1$이고 부등식이 $-x_1 \le 0$ 하나뿐일 때 $x_1$을 최대화하면 한 단계는 어떻게 됩니까?]
$B = \{1\}$이고 $x_B = 0$, $u_B(1) = -1$입니다. $d = e_1$이고 $\langle r_1, d \rangle = -1$이므로 $J = \emptyset$이고, (2)에 의해 문제는 위로 유계가 아닙니다.
:::
