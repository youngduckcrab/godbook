---
title: 아핀 제약과 KKT
title_en: KKT Conditions with Affine Constraints
aliases: [아핀 제약의 KKT 조건, 다면체 위의 볼록함수의 최소점, 부분기울기로 쓴 KKT 조건, KKT conditions with affine constraints, KKT conditions with subgradients]
kind: theorem
field: optimization
msc: ["90C25", "90C46"]
level: undergrad
summary: "제약이 모두 일차식인 볼록계획 문제에서는 부등식을 모두 엄격하게 만족하는 점이 없어도 최적해에 승수가 있음을 보인다. 목적함수가 미분가능하지 않아도 되고, 정류 조건은 그래디언트 대신 부분기울기로 적는다. 최적해가 있으면 이 조건을 만족하는 승수 전체는 쌍대 문제의 최적해 전체와 같다."
requires: [standard-inner-product, euclidean-metric-on-rn, open-set-in-metric-space, convex-set, convex-function, linear-independence, total-derivative, first-order-optimality-and-normal-cone, subgradient, constrained-optimality-by-subgradients, lagrange-dual-problem, slater-condition-and-strong-duality, saddle-points-and-kkt-conditions, matrix, transpose, open-ball, linear-program, complementary-slackness, strong-duality-theorem, farkas-lemma]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "4.3 Strong duality and KKT conditions, Definition 4.10, Property 4.11 과 그 뒤 문단, p.10; Definition 4.13 과 Property 4.14, p.11; 5.3 Subdifferential calculus, Property 5.8, p.14; 6.2 Complementarity and alternatives, Property 6.3, p.18"
    checked: original
    note: "출처의 슬레이터 조건(Definition 4.10)은 아핀 부등식의 등호를 허락하는 약한 꼴이고, Property 4.11 뒤의 문단은 집합이 다면체이고 부등식이 아핀이며 목적함수가 공간 전체에서 유한한 볼록함수이면 모든 가능한 점이 그 조건을 만족한다고 적는다. 그 경우의 (2)는 여기에 Property 4.14 를 쓴 것이다. 이 항목은 목적함수를 열린 볼록집합 위에 두고, 법선 뿔을 계산해 증명한다. 출처에는 이 사실의 증명이 없다. (b)의 정류 조건은 Definition 4.13 의 정류 조건에서 부등식 함수가 아핀이고 법선 뿔이 {0} 인 경우이다. 반례 '같은 집합을 제곱으로 적으면'처럼 x² ≤ 0 으로 적은 집합의 법선 뿔을 그래디언트로 얻지 못하는 예는 Property 5.8 의 자리(p.14)에도 있다. 비고 '선형계획 문제'는 Property 6.3 의 상보성과 겹친다."
  - ref: optlib-lean
    loc: "Optlib/Optimality/Constrained_Problem.lean:161–163, 1399–1411"
    checked: original
    note: "161–163줄은 활성인 제약이 모두 아핀이라는 정류 조건(LinearCQ)의 정의이고, 1399–1411줄의 정리는 그 조건에서 국소 최소점이 KKT 조건을 만족하는 승수를 갖는다는 것이다. 그 정리는 목적함수가 미분가능하고 정의역이 공간 전체이며, 볼록을 가정하지 않으므로 필요조건만 말한다. 이 항목은 볼록함수를 다루는 대신 미분가능을 가정하지 않고, 충분조건과 쌍대 문제의 최적해도 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $m \ge 0$, $l \ge 0$은 정수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $D$는 $\mathbb{R}^n$의 공집합이 아닌 [[open-set-in-metric-space|열린]] [[convex-set|볼록집합]]이고 $f : D \to \mathbb{R}$는 [[convex-function|볼록함수]]이다. $f$가 미분가능하다고 가정하지 않는다. $r_1, \dots, r_m, a_1, \dots, a_l \in \mathbb{R}^n$이고 $d_1, \dots, d_m, b_1, \dots, b_l$은 실수이다. 벡터 $r_i$, $a_j$는 영벡터여도 되고 [[linear-independence|일차종속]]이어도 된다.
$$
\begin{aligned}
&\text{최소화} && f(x) \\
&\text{조건} && x \in D, \\
& && \langle r_i, x \rangle \le d_i \ (1 \le i \le m), \\
& && \langle a_j, x \rangle = b_j \ (1 \le j \le l)
\end{aligned}
$$
를 생각한다. 이것은 [[lagrange-dual-problem|제약이 있는 최소화 문제와 라그랑주 쌍대]]의 문제에서 $K = D$, $g_i(x) = \langle r_i, x \rangle - d_i$로 둔 볼록계획 문제이다. 가능한 점, 최적해, 승수의 쌍, 쌍대 문제는 그 항목의 것이다. 집합을 뺀 조건만 만족하는 점의 집합을
$$
\begin{aligned}
&C = \{x \in \mathbb{R}^n : \\
&\quad \text{모든 } i \text{에서 } \langle r_i, x \rangle \le d_i, \\
&\quad \text{모든 } j \text{에서 } \langle a_j, x \rangle = b_j\}
\end{aligned}
$$
라 하자. 가능한 점 전체의 집합은 $D \cap C$이다. $\partial f(p)$는 [[subgradient|부분기울기]] 전체의 집합이고 $N_C(p)$는 [[first-order-optimality-and-normal-cone|법선 뿔]]이다.

가능한 점 $p$에 대하여, 다음 두 조건을 만족하는 승수의 쌍 $(\lambda, \kappa)$ 전체의 집합을 $M(p)$라 하자.

- (상보성) 모든 $i$에서 $\lambda_i(\langle r_i, p \rangle - d_i) = 0$이다.
- (정류 조건) $-\Bigl(\sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j\Bigr) \in \partial f(p)$이다.

승수의 쌍이므로 모든 $i$에서 $\lambda_i \ge 0$이다. 다음이 성립한다.

1. (법선 뿔) $p \in C$이면 $N_C(p)$는 벡터 $\sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j$ 전체의 집합이다. 여기서 $(\lambda, \kappa)$는 모든 $i$에서 $\lambda_i \ge 0$이고 $\lambda_i(\langle r_i, p \rangle - d_i) = 0$인 실수의 열의 순서쌍 전체를 움직인다.
2. (판정) 가능한 점 $p$에 대하여 다음 셋은 서로 같은 말이다. [[slater-condition-and-strong-duality|슬레이터 조건]]은 가정하지 않는다.
   - (a) $p$는 최적해이다.
   - (b) $M(p) \ne \emptyset$이다. 곧 $z \in \partial f(p)$와, 상보성을 만족하는 승수의 쌍 $(\lambda, \kappa)$가 있어
     $$
     \begin{aligned}
     &z + \sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j \\
     &\quad = 0_{\mathbb{R}^n}
     \end{aligned}
     $$
     이다.
   - (c) $(p, (\lambda, \kappa))$가 [[saddle-points-and-kkt-conditions|라그랑지언의 안장점]]인 승수의 쌍 $(\lambda, \kappa)$가 있다.
3. (승수와 쌍대 문제) 가능한 점 $p$와 승수의 쌍 $(\lambda, \kappa)$에 대하여, $(p, (\lambda, \kappa))$가 라그랑지언의 안장점인 것은 정확히 $(\lambda, \kappa) \in M(p)$일 때이다. $p$가 최적해이면 $M(p)$는 쌍대 문제의 최적해 전체의 집합이고, 두 최적값은 같다. 따라서 $p$와 $p'$이 모두 최적해이면 $M(p) = M(p')$이다.
4. (미분가능한 경우) $f$가 가능한 점 $p$에서 [[total-derivative|미분가능]]하면 정류 조건은
   $$
   \begin{aligned}
   &\operatorname{grad} f(p) + \sum_{i=1}^{m} \lambda_i r_i \\
   &\quad + \sum_{j=1}^{l} \kappa_j a_j = 0_{\mathbb{R}^n}
   \end{aligned}
   $$
   과 같고, $(\lambda, \kappa) \in M(p)$인 것은 정확히 $(p, \lambda, \kappa)$가 KKT 조건을 만족할 때이다.
:::

:::english
$n$ is a natural number and $m \ge 0$, $l \ge 0$ are integers. $\mathbb{R}^n$ carries the standard inner product and the Euclidean metric. $D$ is a nonempty open convex subset of $\mathbb{R}^n$ and $f : D \to \mathbb{R}$ is a convex function. We do not assume that $f$ is differentiable. $r_1, \dots, r_m, a_1, \dots, a_l \in \mathbb{R}^n$ and $d_1, \dots, d_m, b_1, \dots, b_l$ are real numbers. The vectors $r_i$, $a_j$ may be zero and may be linearly dependent.
We consider the problem
$$
\begin{aligned}
&\text{minimize} && f(x) \\
&\text{subject to} && x \in D, \\
& && \langle r_i, x \rangle \le d_i \ (1 \le i \le m), \\
& && \langle a_j, x \rangle = b_j \ (1 \le j \le l).
\end{aligned}
$$
This is the convex program obtained from the problem of the entry on constrained minimization and the Lagrange dual by putting $K = D$ and $g_i(x) = \langle r_i, x \rangle - d_i$. Feasible points, optimal solutions, pairs of multipliers and the dual problem are those of that entry. Let
$$
\begin{aligned}
&C = \{x \in \mathbb{R}^n : \\
&\quad \langle r_i, x \rangle \le d_i \text{ for all } i, \\
&\quad \langle a_j, x \rangle = b_j \text{ for all } j\}
\end{aligned}
$$
be the set of points satisfying the conditions other than membership in $D$. The set of all feasible points is $D \cap C$. $\partial f(p)$ is the set of all subgradients and $N_C(p)$ is the normal cone.

For a feasible point $p$, let $M(p)$ be the set of all pairs of multipliers $(\lambda, \kappa)$ satisfying the following two conditions.

- (Complementarity) $\lambda_i(\langle r_i, p \rangle - d_i) = 0$ for all $i$.
- (Stationarity) $-\Bigl(\sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j\Bigr) \in \partial f(p)$.

Since $(\lambda, \kappa)$ is a pair of multipliers, $\lambda_i \ge 0$ for all $i$. The following hold.

1. (Normal cone) If $p \in C$, then $N_C(p)$ is the set of all vectors $\sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j$. Here $(\lambda, \kappa)$ ranges over all ordered pairs of lists of real numbers with $\lambda_i \ge 0$ and $\lambda_i(\langle r_i, p \rangle - d_i) = 0$ for all $i$.
2. (Criterion) For a feasible point $p$ the following three are equivalent. Slater's condition is not assumed.
   - (a) $p$ is an optimal solution.
   - (b) $M(p) \ne \emptyset$. That is, there are $z \in \partial f(p)$ and a pair of multipliers $(\lambda, \kappa)$ satisfying complementarity with
     $$
     \begin{aligned}
     &z + \sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j \\
     &\quad = 0_{\mathbb{R}^n}.
     \end{aligned}
     $$
   - (c) There is a pair of multipliers $(\lambda, \kappa)$ such that $(p, (\lambda, \kappa))$ is a saddle point of the Lagrangian.
3. (Multipliers and the dual problem) For a feasible point $p$ and a pair of multipliers $(\lambda, \kappa)$, $(p, (\lambda, \kappa))$ is a saddle point of the Lagrangian exactly when $(\lambda, \kappa) \in M(p)$. If $p$ is an optimal solution, then $M(p)$ is the set of all optimal solutions of the dual problem, and the two optimal values are equal. Hence if $p$ and $p'$ are both optimal solutions, then $M(p) = M(p')$.
4. (Differentiable case) If $f$ is differentiable at a feasible point $p$, then stationarity is the same as
   $$
   \begin{aligned}
   &\operatorname{grad} f(p) + \sum_{i=1}^{m} \lambda_i r_i \\
   &\quad + \sum_{j=1}^{l} \kappa_j a_j = 0_{\mathbb{R}^n},
   \end{aligned}
   $$
   and $(\lambda, \kappa) \in M(p)$ exactly when $(p, \lambda, \kappa)$ satisfies the KKT conditions.
:::

## 직관

볼록계획 문제의 최적해에 승수가 있다는 것을 보일 때 슬레이터 조건을 썼습니다. 모든 부등식을 엄격하게 만족하는 점이 있어야 한다는 조건입니다. 그런데 제약이 일차식뿐이면 이 조건이 필요하지 않습니다.

까닭은 평평한 벽과 굽은 벽의 차이에 있습니다. 구슬이 벽에 기대어 멈춰 있다면, 구슬이 내려가려는 힘을 벽이 되밀고 있습니다. 벽이 평평하면 벽의 식에 나오는 벡터 $r_i$와 $a_j$만으로 되미는 힘을 모두 만들 수 있습니다. (1)이 그 말입니다. 벽이 여러 장 겹쳐 있어도, 두 벽 사이에 틈이 없어도 그렇습니다. 굽은 벽은 다릅니다. $x_1^2 \le 0$은 $x_1 = 0$이라는 평평한 집합을 나타내지만, 그 점에서 식의 그래디언트가 $0$이어서 식만 보아서는 어느 쪽으로 미는지 알 수 없습니다.

목적함수가 꺾여 있으면 내려가려는 방향이 하나가 아닙니다. 그래서 $\operatorname{grad} f(p)$ 자리에 부분기울기 가운데 하나가 들어갑니다. 부분기울기를 모두 상쇄할 필요는 없고, 벽이 상쇄할 수 있는 것이 하나라도 있으면 됩니다.

[[saddle-points-and-kkt-conditions|안장점과 KKT 조건]]의 (5)와 비교하면 달라진 것은 두 가지입니다. $f$의 미분가능을 가정하지 않고, 승수 전체가 쌍대 문제의 최적해 전체라는 것까지 말합니다.

## 증명

:::idea
제약이 있는 볼록함수의 최소점은 $-z \in N_C(p)$인 부분기울기 $z$가 있는 점이다. $C$는 일차부등식과 일차방정식으로 정한 집합이므로 그 법선 뿔을 승수로 적을 수 있다. 정류 조건은 $p$가 라그랑지언의 최소점이라는 말과 같다.
:::

:::hint
$w = \sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j$로 두면 라그랑지언은 $f(x) + \langle w, x \rangle$에서 상수를 뺀 것입니다. $p$가 이 함수의 최소점이라는 것을 부분기울기의 말로 적어 봅시다.
:::

:::proof
승수의 쌍 $(\lambda, \kappa)$에 대하여
$$
w(\lambda, \kappa) = \sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j
$$
로 쓴다.

**(1).** $C$는 $p$를 포함하고, 정의하는 조건이 일차부등식과 일차방정식이므로 볼록집합이다. $p \in C$이므로 $\lambda_i(\langle r_i, p \rangle - d_i) = 0$은 "$\langle r_i, p \rangle < d_i$이면 $\lambda_i = 0$"과 같은 말이다. $m \ge 1$이고 $l \ge 1$이면 $i$번째 행이 $r_i$인 행렬과 $j$번째 행이 $a_j$인 행렬에 일계 최적성 조건과 법선 뿔의 (7)의 (ii)를 쓴 것이 결론이다. 행이 $r_i$인 [[matrix|행렬]] $A$의 [[transpose|전치행렬]]을 $\lambda$에 곱한 $A^T\lambda$는 $\sum_{i=1}^{m} \lambda_i r_i$이기 때문이다. $m \ge 1$이고 $l = 0$이면 (7)의 (i)을, $m = 0$이고 $l \ge 1$이면 (6)을 쓴다. $m = l = 0$이면 $C = \mathbb{R}^n$이고 (3)에 의해 $N_C(p) = \{0_{\mathbb{R}^n}\}$인데, 이것은 빈 합 하나로 된 집합이다.

**(3)의 앞 문장.** $(\lambda, \kappa)$를 승수의 쌍, $w = w(\lambda, \kappa)$라 하고 $c = \sum_{i=1}^{m} \lambda_i d_i + \sum_{j=1}^{l} \kappa_j b_j$로 두면 모든 $x \in D$에서
$$
\Lambda(x, \lambda, \kappa) = f(x) + \langle w, x \rangle - c
$$
이다. 부분기울기의 (2)의 (i)을 $z = -w$에 쓰면, $-w \in \partial f(p)$인 것은 정확히 $p$가 $D$에서 $\Lambda(\cdot, \lambda, \kappa)$의 최소점일 때이다. 따라서 $(\lambda, \kappa) \in M(p)$는 상보성이 성립하고 $p$가 $\Lambda(\cdot, \lambda, \kappa)$의 최소점이라는 것과 같은 말이다. $p$는 가능한 점이므로 안장점과 KKT 조건의 (1)에 의해 이것은 $(p, (\lambda, \kappa))$가 안장점이라는 것과 같은 말이다.

**(2). (a)이면 (b)이다.** $p$가 최적해이면 $p$는 $D \cap C$에서 $f$의 최소점이다. $D$가 열린집합이고 $f$가 볼록이므로 [[constrained-optimality-by-subgradients|볼록집합 위의 최소점의 판정]]의 (2)에 의해 $-z \in N_C(p)$인 $z \in \partial f(p)$가 있다. (1)에 의해 상보성을 만족하는 승수의 쌍 $(\lambda, \kappa)$가 있어 $-z = w(\lambda, \kappa)$이다. 곧 $-w(\lambda, \kappa) = z \in \partial f(p)$이므로 $(\lambda, \kappa) \in M(p)$이다.

**(b)이면 (c)이다.** (3)의 앞 문장이다.

**(c)이면 (a)이다.** 안장점과 KKT 조건의 (2)이다.

**(3)의 나머지.** $p$가 최적해라 하자. (2)에 의해 $(p, (\lambda, \kappa))$가 안장점인 승수의 쌍이 있다. 안장점과 KKT 조건의 (2)에 의해 두 최적값은 같고, 안장점의 승수의 쌍은 쌍대 문제의 최적해이며, 거꾸로 쌍대 문제의 모든 최적해 $(\lambda', \kappa')$에서 $(p, (\lambda', \kappa'))$은 안장점이다. 앞 문장에 의해 $M(p)$는 쌍대 문제의 최적해 전체의 집합이다. 이 집합은 $p$에 따라 달라지지 않는다.

**(4).** $D$가 열린집합이므로 $p \in \operatorname{Int} D$이고, 부분기울기의 (3)의 (iii)에 의해 $\partial f(p) = \{\operatorname{grad} f(p)\}$이다. 따라서 정류 조건은 적은 식과 같다. $g_i$의 그래디언트는 $r_i$이고 $p \in \operatorname{Int} D$이므로 이 식은 KKT 조건의 (K4)이다. (K1)은 $p$가 가능한 점이라는 것, (K2)는 $(\lambda, \kappa)$가 승수의 쌍이라는 것, (K3)은 상보성이다.
:::

## 예시와 반례

:::example[슬레이터 점이 없는 문제]
$\mathbb{R}^2$에서 $f(x) = |x_1| + 3|x_2|$를 두 부등식 $x_1 + x_2 \le 1$, $-x_1 - x_2 \le -1$ 아래에서 최소화합시다. 두 부등식을 함께 만족하는 점은 직선 $x_1 + x_2 = 1$ 위의 점이므로, 둘을 모두 엄격하게 만족하는 점은 없습니다. 이 직선에서
$$
\begin{aligned}
|x_1| + 3|x_2| &\ge |x_1| + |x_2| \\
&\ge x_1 + x_2 = 1
\end{aligned}
$$
이고 $p = (1, 0)$에서 등호가 성립하므로 $p$는 최적해입니다. $\partial f(p)$는 첫 성분이 $1$이고 둘째 성분이 $-3$ 이상 $3$ 이하인 벡터 전체입니다. 정류 조건은 $-(\lambda_1 - \lambda_2)(1, 1) \in \partial f(p)$이므로 $\lambda_2 = \lambda_1 + 1$이고, 두 부등식이 $p$에서 모두 등식이므로 상보성은 저절로 성립합니다. 따라서
$$
M(p) = \{(t, t + 1) : t \ge 0\}
$$
입니다. 승수는 있지만 여럿이고, 승수 전체의 집합은 유계가 아닙니다.
:::

:::example[꺾인 점에 멈춘 최적해]
$\mathbb{R}$에서 $f(x) = |x|$를 $x \le 1$ 아래에서 최소화하면 최적해는 $0$입니다. 상보성에 의해 $\lambda_1 = 0$이고 정류 조건은 $0 \in \partial f(0) = [-1, 1]$이므로 성립합니다. 조건을 $x \le 0$으로 바꾸어도 최적해는 $0$입니다. 이번에는 상보성이 저절로 성립하고 정류 조건은 $-\lambda_1 \in [-1, 1]$이므로 $M(0)$은 $0 \le \lambda_1 \le 1$인 $\lambda_1$ 전체입니다. $f$가 $0$에서 미분가능하지 않아서 그래디언트로 적은 KKT 조건은 쓸 수 없는 문제입니다.
:::

:::remark[선형계획 문제]
$D = \mathbb{R}^n$이고 $f(x) = -\langle c, x \rangle$, $l = 0$이면 이 문제는 $\langle c, x \rangle$를 최대화하는 [[linear-program|선형계획 문제]]입니다. $\partial f(p) = \{-c\}$이므로 (2)는, 가능한 점 $p$가 최적해인 것은 정확히 $\sum_{i=1}^{m} \lambda_i r_i = c$이고 상보성을 만족하는 $\lambda \ge 0$이 있을 때라는 말이 됩니다. 이것은 [[complementary-slackness|상보 여유 조건]]에서 보았고, (3)의 두 최적값이 같다는 것은 [[strong-duality-theorem|강 쌍대성 정리]]에서 보았습니다. 그러나 강 쌍대성을 새로 증명한 것은 아닙니다. (1)의 법선 뿔을 계산할 때 쓴 것이 [[farkas-lemma|파르카스 보조정리]]이고, 선형계획의 강 쌍대성도 같은 보조정리에서 나왔습니다. 이 항목은 그 정리의 목적함수를 볼록함수로 넓힌 것으로 읽는 편이 맞습니다.
:::

:::counterexample[같은 집합을 제곱으로 적으면]
첫 예의 두 부등식을 $g(x) = (x_1 + x_2 - 1)^2 \le 0$ 하나로 바꾸어 봅시다. 가능한 점의 집합도 최적해 $p = (1, 0)$도 그대로이고 $g$는 볼록함수입니다. 그러나 $g(p) = 0$이고 $\operatorname{grad} g(p) = 0$이므로, $p$가 $f + \lambda g$의 최소점이려면 부분기울기의 (3)의 (i)과 (2)의 (i)에 의해 $0 \in \partial f(p)$이어야 합니다. $\partial f(p)$의 벡터는 첫 성분이 $1$이므로 이런 $\lambda \ge 0$은 없습니다. 승수가 있는지는 가능한 점의 집합만이 아니라 그 집합을 적은 식에도 달려 있습니다.
:::

:::counterexample[정의역이 열린집합이 아니면]
$D$를 중심이 $(0, -1)$이고 반지름이 $1$인 [[open-ball|닫힌 공]]으로 바꾸고, $f(x) = x_1$을 $-x_2 \le 0$ 아래에서 최소화합시다. $D$에서 $x_2 \ge 0$인 점은 원점뿐이므로 원점이 최적해입니다. 부분기울기의 (3)의 (ii)에 의해 $\partial f(0) = \{(1, s) : s \ge 0\}$이고 공집합이 아닙니다. 정류 조건은 $(0, \lambda_1) \in \partial f(0)$인데 첫 성분이 맞지 않으므로 $M(0) = \emptyset$입니다. 제약은 일차식이지만 $D$의 굽은 가장자리가 제약의 노릇을 하고 있습니다. 쌍대함수는 $q(\lambda_1) = \lambda_1 - \sqrt{1 + \lambda_1^2}$이고 상한은 최적값과 같은 $0$이지만, 값이 모두 음수이므로 쌍대 문제의 최적해는 없습니다.
:::

## 확인 질문

:::check[영벡터인 제약]
$r_1 = 0$, $d_1 = 0$인 부등식 $\langle r_1, x \rangle \le d_1$을 문제에 하나 넣었습니다. 최적해와 승수는 어떻게 바뀝니까?

---

모든 점이 이 부등식을 만족하므로 가능한 점과 최적해는 그대로입니다. 상보성은 $\lambda_1 \cdot 0 = 0$이고 정류 조건에서 $\lambda_1r_1 = 0$이므로 $\lambda_1$은 $0$ 이상의 아무 수나 됩니다. 나머지 승수의 조건은 그대로입니다. 이 문제에는 슬레이터 점이 없지만 (2)는 여전히 성립합니다.
:::

:::check[두 좌표 가운데 큰 쪽]
$\mathbb{R}^2$에서 $f(x) = \max\{x_1, x_2\}$를 $x_1 + 2x_2 \ge 3$ 아래에서 최소화하면 최적해는 $(1, 1)$입니다. (2)로 확인하고 승수를 구하십시오.

---

부등식을 $-x_1 - 2x_2 \le -3$으로 적으면 $r_1 = (-1, -2)$이고 정류 조건은 $(\lambda_1, 2\lambda_1) \in \partial f(1, 1)$입니다. $\lambda_1 = \tfrac{1}{3}$이면 $z = (\tfrac{1}{3}, \tfrac{2}{3})$입니다. 두 성분이 $0$ 이상이고 합이 $1$이므로 모든 $x$에서
$$
\begin{aligned}
f(x) &\ge \tfrac{1}{3}x_1 + \tfrac{2}{3}x_2 \\
&= f(1, 1) + \langle z, x - (1, 1) \rangle
\end{aligned}
$$
이고, $z$는 부분기울기입니다. 제약이 $(1, 1)$에서 등식이므로 상보성도 성립합니다. 거꾸로 $z = (\lambda_1, 2\lambda_1)$이 부분기울기이면 $x = (1 + t, 1 + t)$에서 $t \ge 3\lambda_1t$가 모든 실수 $t$에 대하여 성립해야 하므로 $\lambda_1 = \tfrac{1}{3}$ 하나뿐입니다.
:::
