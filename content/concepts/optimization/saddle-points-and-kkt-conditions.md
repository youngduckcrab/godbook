---
title: 라그랑지언의 안장점과 KKT 조건
title_en: Saddle Points of the Lagrangian and the KKT Conditions
aliases: [라그랑지언의 안장점, KKT 조건, 카루시–쿤–터커 조건, 볼록계획의 최적성 조건, 상보성 조건, saddle point of the Lagrangian, KKT conditions, Karush–Kuhn–Tucker conditions, optimality conditions for convex programs]
kind: theorem
field: optimization
msc: ["90C25", "90C46"]
level: undergrad
summary: "가능한 점과 승수의 목적함수의 값이 같다는 것, 라그랑지언의 안장점이라는 것, 가능하고 상보적이며 라그랑지언의 최소점이라는 것이 서로 같은 말임을 보인다. 볼록계획 문제에서 함수들이 미분가능하면 이것은 그래디언트로 적은 KKT 조건이 된다. KKT 조건을 만족하는 점은 최적해이고, 슬레이터 조건을 만족하거나 제약이 모두 아핀이면 최적해는 KKT 조건을 만족한다."
requires: [set, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, exponential-function, matrix, transpose, matrix-vector-product, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, interior-and-closure, open-set-in-metric-space, total-derivative, convex-set, convex-function, minimum-of-a-convex-function, first-order-optimality-and-normal-cone, minimizers-of-closed-convex-functions, lagrange-dual-problem, slater-condition-and-strong-duality]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "4.2 Weak duality and saddle points, Definition 4.8 과 Property 4.9, p.9; 4.3 Strong duality and KKT conditions, Definition 4.10 뒤의 문단, p.10, Definition 4.13 과 Property 4.14, p.11"
    checked: original
    note: "(1)은 Property 4.9 이고, 출처의 안장점의 정의(Definition 4.8)와 같다. (3)과 (4)는 Property 4.14 와 이어진다. 출처의 KKT 조건(Definition 4.13)은 미분가능하지 않은 볼록함수를 위해 부분기울기 전체의 집합과 법선 뿔로 적혀 있고, 이 항목은 미분가능한 경우를 그래디언트로 적는다. 출처에서는 정류 조건과 라그랑지언의 최소점이 같은 말이라는 것이 부분기울기의 합의 법칙(Property 5.7)에서 나온다. 반례 '최적해인데 승수가 없는 문제'의 제약 x² ≤ 0 은 p.10 에서 슬레이터 조건을 만족하지 않는 예로 든 것이다. 이 항목의 증명은 출처의 것이 아니다."
  - ref: optlib-lean
    loc: "Optlib/Optimality/Weak_Duality.lean:37–41, 319–326"
    checked: original
    note: "출처의 KKT_point(37–41줄)는 라그랑주 함수의 그래디언트가 0 이고, 점이 가능하고, 부등식의 승수가 0 이상이며, 상보성이 성립한다는 조건이다. 319–326줄의 정리는 등식 제약이 없고 목적함수가 공간 전체에서 볼록이며 부등식 제약이 0 이상으로 적힌 오목함수일 때, 최소점에서 KKT 조건을 만족하는 승수가 쌍대 문제의 최적해라는 것이다. 이 항목은 부등식을 0 이하로 적으므로 출처와 부호가 다르고, 등식 제약과 공간 전체가 아닌 볼록집합 K 도 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $m \ge 0$, $l \ge 0$은 정수이다. [[lagrange-dual-problem|제약이 있는 최소화 문제와 라그랑주 쌍대]]의 문제를 하나 정한다. 곧 $K$는 $\mathbb{R}^n$의 공집합이 아닌 부분집합이고 $f, g_1, \dots, g_m : K \to \mathbb{R}$는 함수이며, 조건은 $x \in K$, $g_i(x) \le 0$, $\langle a_j, x \rangle = b_j$이다. 라그랑지언 $\Lambda$, 승수의 쌍, 쌍대함수 $q : Q \to \mathbb{R}$, 최적해는 그 항목의 것이고, 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다.

**안장점.** $x \in K$와 승수의 쌍 $(\lambda, \kappa)$에 대하여, $(x, (\lambda, \kappa))$가 **라그랑지언의 안장점**(saddle point of the Lagrangian)인 것은 정확히 모든 $x' \in K$와 모든 승수의 쌍 $(\lambda', \kappa')$에서
$$
\begin{aligned}
\Lambda(x, \lambda', \kappa') &\le \Lambda(x, \lambda, \kappa) \\
&\le \Lambda(x', \lambda, \kappa)
\end{aligned}
$$
일 때이다.

**KKT 조건.** $K$가 [[convex-set|볼록집합]]이고 $U$가 $K$를 포함하는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이며, $f, g_1, \dots, g_m$은 $U$에서 정한 함수(같은 문자로 쓴다)를 $K$로 제한한 것이고, 이 함수들이 $x \in K$에서 [[total-derivative|미분가능]]하다고 하자. $\lambda = (\lambda_1, \dots, \lambda_m)$과 $\kappa = (\kappa_1, \dots, \kappa_l)$이 실수의 열일 때, 다음 네 조건을 $(x, \lambda, \kappa)$의 **KKT 조건**(Karush–Kuhn–Tucker conditions)이라 한다. $\operatorname{grad}$와 법선 뿔 $N_K(x)$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이다.

- (K1) $x$는 가능한 점이다.
- (K2) 모든 $i$에서 $\lambda_i \ge 0$이다.
- (K3) (상보성) 모든 $i$에서 $\lambda_i g_i(x) = 0$이다.
- (K4) (정류 조건) 벡터
  $$
  \begin{aligned}
  &G = \operatorname{grad} f(x) \\
  &\quad + \sum_{i=1}^{m} \lambda_i\operatorname{grad} g_i(x) + \sum_{j=1}^{l} \kappa_j a_j
  \end{aligned}
  $$
  에 대하여 $-G \in N_K(x)$이다.

$x \in \operatorname{Int} K$이면 (K4)는 $G = 0$과 같은 말이다.

다음이 성립한다. (1)과 (2)에서는 $K$, $f$, $g_i$가 볼록이라고 가정하지 않는다.

1. (안장점) $x \in K$이고 $(\lambda, \kappa)$가 승수의 쌍이면 다음 셋은 서로 같은 말이다.
   - (a) $x$는 가능한 점이고 $(\lambda, \kappa) \in Q$이며 $f(x) = q(\lambda, \kappa)$이다.
   - (b) $(x, (\lambda, \kappa))$는 라그랑지언의 안장점이다.
   - (c) $x$는 가능한 점이고, 모든 $i$에서 $\lambda_i g_i(x) = 0$이며, $x$는 $K$에서 $\Lambda(\cdot, \lambda, \kappa)$의 최소점이다.
2. (최적해) $(x, (\lambda, \kappa))$가 (1)의 조건을 만족하면 $x$는 주어진 문제의 최적해이고 $(\lambda, \kappa)$는 쌍대 문제의 최적해이며 두 최적값은 같다. 이런 쌍이 하나라도 있으면, 주어진 문제의 모든 최적해 $x'$과 쌍대 문제의 모든 최적해 $(\lambda', \kappa')$에 대하여 $(x', (\lambda', \kappa'))$도 (1)의 조건을 만족한다.
3. (볼록계획 문제의 최적해) 볼록계획 문제가 [[slater-condition-and-strong-duality|슬레이터 조건]]을 만족하고 $x$가 가능한 점이라 하자. $x$가 최적해인 것은 정확히 $(x, (\lambda, \kappa))$가 (1)의 조건을 만족하는 승수의 쌍 $(\lambda, \kappa)$가 있을 때이다. 최적해는 없을 수 있다. 최적해가 없으면 (1)의 조건을 만족하는 쌍도 없지만, 값의 집합이 아래로 유계이면 쌍대 문제의 최적해는 있다.
4. (KKT 조건) 볼록계획 문제이고 $U$, $f$, $g_i$, $x \in K$가 KKT 조건의 정의와 같다고 하자.
   - (i) $(\lambda, \kappa)$가 승수의 쌍이면, $x$가 $K$에서 $\Lambda(\cdot, \lambda, \kappa)$의 최소점인 것은 정확히 (K4)가 성립할 때이다. 따라서 $(x, \lambda, \kappa)$가 KKT 조건을 만족하는 것은 (1)의 (c)와 같은 말이다.
   - (ii) (충분조건) $(x, \lambda, \kappa)$가 KKT 조건을 만족하면 $x$는 주어진 문제의 최적해이고 $(\lambda, \kappa)$는 쌍대 문제의 최적해이며 두 최적값은 같다.
   - (iii) (필요충분조건) 슬레이터 조건을 만족하면, $x$가 최적해인 것은 정확히 $(x, \lambda, \kappa)$가 KKT 조건을 만족하는 $\lambda$, $\kappa$가 있을 때이다.
5. (아핀 제약) (4)의 가정에 더하여 $x \in \operatorname{Int} K$이고, $r_1, \dots, r_m \in \mathbb{R}^n$과 실수 $d_1, \dots, d_m$이 있어 모든 $i$와 모든 $y \in U$에서 $g_i(y) = \langle r_i, y \rangle - d_i$라 하자. 그러면 슬레이터 조건을 가정하지 않아도, $x$가 최적해인 것은 정확히 $(x, \lambda, \kappa)$가 KKT 조건을 만족하는 $\lambda$, $\kappa$가 있을 때이다.
:::

:::english
$n$ is a natural number and $m \ge 0$, $l \ge 0$ are integers. Fix a problem in the sense of the entry on constrained minimization and the Lagrange dual. That is, $K$ is a nonempty subset of $\mathbb{R}^n$, $f, g_1, \dots, g_m : K \to \mathbb{R}$ are functions, and the conditions are $x \in K$, $g_i(x) \le 0$ and $\langle a_j, x \rangle = b_j$. The Lagrangian $\Lambda$, pairs of multipliers, the dual function $q : Q \to \mathbb{R}$ and optimal solutions are those of that entry, and minimizers are those of the entry on minimizers of closed convex functions.

**Saddle points.** For $x \in K$ and a pair of multipliers $(\lambda, \kappa)$, $(x, (\lambda, \kappa))$ is a **saddle point of the Lagrangian** exactly when
$$
\begin{aligned}
\Lambda(x, \lambda', \kappa') &\le \Lambda(x, \lambda, \kappa) \\
&\le \Lambda(x', \lambda, \kappa)
\end{aligned}
$$
for all $x' \in K$ and all pairs of multipliers $(\lambda', \kappa')$.

**The KKT conditions.** Let $K$ be a convex set, let $U$ be an open subset of $\mathbb{R}^n$ containing $K$, let $f, g_1, \dots, g_m$ be the restrictions to $K$ of functions defined on $U$ (written with the same letters), and let these functions be differentiable at $x \in K$. For sequences of real numbers $\lambda = (\lambda_1, \dots, \lambda_m)$ and $\kappa = (\kappa_1, \dots, \kappa_l)$, the following four conditions are called the **KKT conditions** (Karush–Kuhn–Tucker conditions) for $(x, \lambda, \kappa)$. Here $\operatorname{grad}$ and the normal cone $N_K(x)$ are those of the entry on first-order optimality and the normal cone.

- (K1) $x$ is a feasible point.
- (K2) $\lambda_i \ge 0$ for all $i$.
- (K3) (Complementarity) $\lambda_i g_i(x) = 0$ for all $i$.
- (K4) (Stationarity) For the vector
  $$
  \begin{aligned}
  &G = \operatorname{grad} f(x) \\
  &\quad + \sum_{i=1}^{m} \lambda_i\operatorname{grad} g_i(x) + \sum_{j=1}^{l} \kappa_j a_j
  \end{aligned}
  $$
  we have $-G \in N_K(x)$.

If $x \in \operatorname{Int} K$, (K4) is the same as $G = 0$.

The following hold. In (1) and (2), $K$, $f$ and $g_i$ are not assumed to be convex.

1. (Saddle points) If $x \in K$ and $(\lambda, \kappa)$ is a pair of multipliers, the following three are equivalent.
   - (a) $x$ is a feasible point, $(\lambda, \kappa) \in Q$ and $f(x) = q(\lambda, \kappa)$.
   - (b) $(x, (\lambda, \kappa))$ is a saddle point of the Lagrangian.
   - (c) $x$ is a feasible point, $\lambda_i g_i(x) = 0$ for all $i$, and $x$ is a minimizer of $\Lambda(\cdot, \lambda, \kappa)$ on $K$.
2. (Optimal solutions) If $(x, (\lambda, \kappa))$ satisfies the conditions of (1), then $x$ is an optimal solution of the given problem, $(\lambda, \kappa)$ is an optimal solution of the dual problem, and the two optimal values are equal. If there is at least one such pair, then $(x', (\lambda', \kappa'))$ also satisfies the conditions of (1) for every optimal solution $x'$ of the given problem and every optimal solution $(\lambda', \kappa')$ of the dual problem.
3. (Optimal solutions of convex programs) Let a convex program satisfy Slater's condition and let $x$ be a feasible point. Then $x$ is an optimal solution exactly when there is a pair of multipliers $(\lambda, \kappa)$ such that $(x, (\lambda, \kappa))$ satisfies the conditions of (1). There may be no optimal solution. If there is none, no pair satisfies the conditions of (1), but the dual problem has an optimal solution if the set of values is bounded below.
4. (The KKT conditions) Let the problem be a convex program and let $U$, $f$, $g_i$ and $x \in K$ be as in the definition of the KKT conditions.
   - (i) If $(\lambda, \kappa)$ is a pair of multipliers, $x$ is a minimizer of $\Lambda(\cdot, \lambda, \kappa)$ on $K$ exactly when (K4) holds. Hence $(x, \lambda, \kappa)$ satisfies the KKT conditions exactly when (c) of (1) holds.
   - (ii) (Sufficiency) If $(x, \lambda, \kappa)$ satisfies the KKT conditions, then $x$ is an optimal solution of the given problem, $(\lambda, \kappa)$ is an optimal solution of the dual problem, and the two optimal values are equal.
   - (iii) (Necessity and sufficiency) If Slater's condition holds, $x$ is an optimal solution exactly when there are $\lambda$, $\kappa$ such that $(x, \lambda, \kappa)$ satisfies the KKT conditions.
5. (Affine constraints) In addition to the assumptions of (4), let $x \in \operatorname{Int} K$ and suppose there are $r_1, \dots, r_m \in \mathbb{R}^n$ and real numbers $d_1, \dots, d_m$ with $g_i(y) = \langle r_i, y \rangle - d_i$ for all $i$ and all $y \in U$. Then, without assuming Slater's condition, $x$ is an optimal solution exactly when there are $\lambda$, $\kappa$ such that $(x, \lambda, \kappa)$ satisfies the KKT conditions.
:::

## 직관

라그랑지언을 두 사람이 하는 놀이로 볼 수 있습니다. 한 사람은 $x$를 골라 $\Lambda$를 작게 하려 하고, 다른 사람은 승수를 골라 크게 하려 합니다. 안장점은 어느 쪽도 혼자 바꾸어서는 이득을 보지 못하는 자리입니다. 승수를 고르는 사람이 더 키울 수 없다는 것은 제약이 모두 지켜지고, 값이 붙은 부등식은 꽉 차 있다는 뜻입니다. 어긴 제약이 있으면 그 승수를 키우면 되기 때문입니다. $x$를 고르는 사람이 더 줄일 수 없다는 것은 $x$가 라그랑지언의 최소점이라는 뜻입니다.

상보성 $\lambda_i g_i(x) = 0$은 두 수 가운데 적어도 하나가 $0$이라는 말입니다. 여유가 남은 규칙($g_i(x) < 0$)에는 값이 붙지 않고, 값이 붙은 규칙($\lambda_i > 0$)은 꽉 차 있습니다.

KKT 조건은 이것을 그 자리에서 계산할 수 있는 식으로 바꾼 것입니다. 정류 조건은 내려가고 싶은 방향 $-\operatorname{grad} f(x)$를 꽉 찬 제약과 $K$의 가장자리가 되미는 힘으로 버티고 있다는 그림입니다. 볼록계획 문제에서는 이 식만 맞으면 다른 점과 비교해 보지 않아도 $x$가 최적해입니다. 거꾸로 최적해에 늘 이런 승수가 있으려면 슬레이터 조건이나 제약이 아핀이라는 조건 같은 것이 필요합니다.

## 증명

:::idea
(1)은 약 쌍대성의 두 부등식이 언제 등호가 되는지 보는 것이다. (3)은 강 쌍대성에서 나온다. (4)는 라그랑지언이 $x$의 볼록함수이므로 일계 최적성 조건을 그대로 쓰는 것이다. (5)에서는 가능한 점의 집합의 법선 뿔을 일차부등식계의 공식으로 계산한다.
:::

:::hint
안장점의 왼쪽 부등식에 $\lambda' = \lambda + e_i$, $\kappa' = \kappa \pm e_j$, $\lambda' = 0$을 차례로 넣어 봅시다. 여기서 $\pm e_j$는 $j$번째 항만 $1$이나 $-1$만큼 바꾸는 것입니다.
:::

:::proof
$h_j(x) = \langle a_j, x \rangle - b_j$로 쓴다.

**(1). (a)이면 (c)이다.** 라그랑주 쌍대 항목의 (2)에 의해 $q(\lambda, \kappa) \le \Lambda(x, \lambda, \kappa) \le f(x)$이고 양 끝이 같으므로 셋이 모두 같다. $x$가 가능한 점이므로 $f(x) = \Lambda(x, \lambda, \kappa)$에서 $\sum_{i=1}^{m} \lambda_i g_i(x) = 0$이고, 각 항이 $0$ 이하이므로 모든 항이 $0$이다. 또 $\Lambda(x, \lambda, \kappa) = q(\lambda, \kappa)$는 모든 $x' \in K$에서 $\Lambda(x', \lambda, \kappa)$ 이하이므로 $x$는 최소점이다.

**(c)이면 (b)이다.** 오른쪽 부등식은 $x$가 최소점이라는 것이다. $x$가 가능한 점이므로 모든 승수의 쌍 $(\lambda', \kappa')$에서 $\Lambda(x, \lambda', \kappa') \le f(x)$이고, (c)의 상보성에 의해 $\Lambda(x, \lambda, \kappa) = f(x)$이다. 따라서 왼쪽 부등식도 성립한다.

**(b)이면 (a)이다.** 왼쪽 부등식에서 $\lambda'$을 $\lambda$의 $i$번째 항에 $1$을 더한 것, $\kappa' = \kappa$로 두면 $g_i(x) \le 0$이다. $\lambda' = \lambda$이고 $\kappa'$을 $\kappa$의 $j$번째 항에 $1$을 더한 것과 뺀 것으로 두면 $h_j(x) \le 0$이고 $-h_j(x) \le 0$이므로 $h_j(x) = 0$이다. 따라서 $x$는 가능한 점이다. $\lambda'$의 모든 항을 $0$으로 두고 $\kappa' = \kappa$로 두면 $f(x) \le \Lambda(x, \lambda, \kappa)$이다. 가능한 점에서는 거꾸로 된 부등식도 성립하므로 $f(x) = \Lambda(x, \lambda, \kappa)$이다. 오른쪽 부등식에 의해 $x$는 $K$에서 $\Lambda(\cdot, \lambda, \kappa)$의 최소점이므로, 라그랑주 쌍대 항목의 (3)에 의해 $(\lambda, \kappa) \in Q$이고 $q(\lambda, \kappa) = \Lambda(x, \lambda, \kappa) = f(x)$이다.

**(2).** 앞 문장은 (a)와 라그랑주 쌍대 항목의 (2)의 (iii)이다. 이런 쌍이 있으면 두 최적값이 같으므로, 최적해 $x'$과 쌍대 문제의 최적해 $(\lambda', \kappa')$에서 $f(x') = q(\lambda', \kappa')$이다. 곧 (a)가 성립한다.

**(3).** (1)의 조건을 만족하는 쌍이 있으면 (2)에 의해 $x$는 최적해이다. 거꾸로 $x$가 최적해이면 값의 집합 $E$는 최솟값 $f(x)$를 가지므로 아래로 유계이고 $\inf E = f(x)$이다. 슬레이터 조건과 강 쌍대성 항목의 (1)에 의해 $q(\lambda, \kappa) = \inf E = f(x)$인 $(\lambda, \kappa) \in Q$가 있고, 이것은 (a)이다. 최적해가 없으면 (2)에 의해 (1)의 조건을 만족하는 쌍이 없고, 쌍대 문제의 최적해가 있다는 것은 강 쌍대성이다. 최적해가 없는 예는 아래 '안장점이 없는 문제'에 있다.

**(4).** $U$에서 $\Lambda(\cdot, \lambda, \kappa)$와 같은 식으로 정한 함수를 $F$라 하자. 일계 최적성 조건 항목의 (1)의 (ii)와 (iv)에 의해 $F$는 $x$에서 미분가능하고 $\operatorname{grad} F(x) = G$이다. $\langle a_j, \cdot \rangle - b_j$의 그래디언트가 $a_j$이기 때문이다. $\lambda \ge 0$이고 $f$와 $g_i$가 $K$에서 볼록이며 $h_j$가 아핀 함수이므로 $F|_K$는 [[convex-function|볼록함수]]이다(그 항목의 (2)의 (i)과 (5)의 (i)). 일계 최적성 조건 항목의 (4)의 (ii)에 의해 $x$가 $F|_K$의 최소점인 것은 정확히 $-G \in N_K(x)$일 때이다. 이것이 (i)의 앞 문장이다. (K1), (K2), (K3)은 (1)의 (c)의 나머지 조건과 $(\lambda, \kappa)$가 승수의 쌍이라는 조건이므로 뒤 문장도 성립한다. $x \in \operatorname{Int} K$일 때의 말은 같은 항목의 (3)이다. (ii)는 (i)과 (2)에서, (iii)은 (i)과 (3)에서 나온다. $x$가 최적해이면 가능한 점이고, KKT 조건을 만족하면 (K1)에 의해 가능한 점이기 때문이다.

**(5).** KKT 조건을 만족하면 최적해라는 것은 (4)의 (ii)이다. 거꾸로 $x$가 최적해라 하자. 모든 $i$에서 $\langle r_i, y \rangle \le d_i$이고 모든 $j$에서 $\langle a_j, y \rangle = b_j$인 $y \in \mathbb{R}^n$ 전체의 집합을 $D$라 하자. $D$는 볼록집합이고 가능한 점 전체의 집합은 $P = K \cap D$이며 이것도 볼록이다. $f|_P$는 볼록이고 $x$에서 최솟값을 가지므로 일계 최적성 조건 항목의 (4)의 (i)에 의해 모든 $y \in P$에서 $\langle \operatorname{grad} f(x), y - x \rangle \ge 0$이다. $y \in D$이면 $x \in \operatorname{Int} K$이므로 $x + t(y - x) \in K$인 $0 < t \le 1$이 있고, 이 점은 $D$에도 들므로 $t\langle \operatorname{grad} f(x), y - x \rangle \ge 0$이다. 따라서 $-\operatorname{grad} f(x) \in N_D(x)$이다.

$m \ge 1$이고 $l \ge 1$이면 일계 최적성 조건 항목의 (7)의 (ii)에 의해
$$
\begin{aligned}
&-\operatorname{grad} f(x) \\
&\quad = \sum_{i=1}^{m} \lambda_i r_i + \sum_{j=1}^{l} \kappa_j a_j
\end{aligned}
$$
이고, 모든 $i$에서 $\lambda_i \ge 0$이며 $\langle r_i, x \rangle < d_i$인 $i$에서 $\lambda_i = 0$인 $\lambda$와 $\kappa$가 있다. $l = 0$이면 (7)의 (i)을, $m = 0$이면 (6)을 쓰고, $m = l = 0$이면 $D = \mathbb{R}^n$이므로 (3)에 의해 $\operatorname{grad} f(x) = 0$이다. 어느 경우에나 같은 식이 성립한다. $\operatorname{grad} g_i(x) = r_i$이므로 이 식은 $G = 0$이고 (K4)가 성립한다. $\langle r_i, x \rangle = d_i$이면 $g_i(x) = 0$이고 그렇지 않으면 $\lambda_i = 0$이므로 (K3)이 성립한다.
:::

## 예시와 반례

:::example[반공간에서 가장 가까운 점]
$a, z \in \mathbb{R}^n$, $a \ne 0$이고 $\beta$가 실수라 합시다. $K = \mathbb{R}^n$, $f(x) = \tfrac{1}{2}\lVert x - z \rVert^2$, $g_1(x) = \langle a, x \rangle - \beta$이면 KKT 조건은
$$
\begin{aligned}
&\langle a, x \rangle \le \beta, \quad \lambda_1 \ge 0, \\
&\lambda_1(\langle a, x \rangle - \beta) = 0, \\
&x - z + \lambda_1a = 0
\end{aligned}
$$
입니다. $\langle a, z \rangle \le \beta$이면 $\lambda_1 = 0$, $x = z$가 이것을 만족합니다. $\langle a, z \rangle > \beta$이면 $\lambda_1 = 0$일 수 없으므로 $\langle a, x \rangle = \beta$이고, $x = z - \lambda_1a$를 넣으면 $\lambda_1 = \dfrac{\langle a, z \rangle - \beta}{\lVert a \rVert^2}$입니다. 승수는 $z$가 반공간을 얼마나 벗어났는지에 비례합니다.
:::

:::example[내부가 아닌 점에서의 정류 조건]
$K = \{x \in \mathbb{R} : x \ge 0\}$, $f(x) = x$, $m = l = 0$이면 최적해는 $x = 0$입니다. $U = \mathbb{R}$로 보면 $G = f'(0) = 1$이므로 $G = 0$은 성립하지 않습니다. $N_K(0) = \{z \in \mathbb{R} : z \le 0\}$이고 $-G = -1 \in N_K(0)$이므로 (K4)는 성립합니다. 조건 $x \ge 0$을 $K$에 넣었으므로 그 힘은 승수가 아니라 법선 뿔에 들어 있습니다.
:::

:::example[하나로 정해지지 않는 승수]
$K = \mathbb{R}$, $f(x) = -x$, $g_1(x) = g_2(x) = x$이면 $x = -1$이 슬레이터 점이고 최적해는 $0$입니다. KKT 조건은 $\lambda_1, \lambda_2 \ge 0$과 $-1 + \lambda_1 + \lambda_2 = 0$이므로 승수가 여럿입니다. 쌍대 문제의 최적해 전체의 집합은 $\lambda_1 + \lambda_2 = 1$인 선분입니다.
:::

:::example[안장점이 없는 문제]
$K = \mathbb{R}$, $f(x) = \exp(x)$, $g_1(x) = x$이면 슬레이터 조건을 만족하지만 값의 하한 $0$에 닿는 점이 없어서 최적해가 없습니다. 쌍대 문제의 최적해는 $\lambda_1 = 0$입니다. (K4)는 $\exp(x) + \lambda_1 = 0$인데 $\exp(x) > 0$이고 $\lambda_1 \ge 0$이므로 이것을 만족하는 $x$와 $\lambda_1$은 없습니다. KKT 조건의 해가 없다고 해서 가능한 점이 없거나 값이 아래로 유계가 아닌 것은 아닙니다.
:::

:::counterexample[최적해인데 승수가 없는 문제]
$K = \mathbb{R}$, $f(x) = x$, $g_1(x) = x^2$이면 가능한 점은 $0$뿐이고 이것이 최적해입니다. 정류 조건은 $1 + 2\lambda_1 \cdot 0 = 0$이므로 어떤 $\lambda_1$로도 성립하지 않습니다. 볼록계획 문제이지만 슬레이터 점이 없고 $g_1$이 아핀 함수도 아닙니다.
:::

:::counterexample[볼록이 아니면 충분조건이 아니다]
$K = \mathbb{R}$, $f(x) = -x^2$, $g_1(x) = x - 1$이라 합시다. $x = 0$, $\lambda_1 = 0$은 네 조건을 모두 만족합니다. 그러나 $x = -1$은 가능한 점이고 $f(-1) = -1 < 0 = f(0)$이므로 $0$은 최적해가 아닙니다. $f$가 볼록이 아니어서 (4)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[원점에서 가장 가까운 점]
$K = \mathbb{R}^2$, $f(x) = \tfrac{1}{2}\lVert x \rVert^2$이고 등식이 $x_1 + 2x_2 = 5$ 하나입니다. KKT 조건으로 최적해와 승수를 구하십시오.

---

정류 조건은 $x + \kappa_1(1, 2) = 0$이므로 $x = -\kappa_1(1, 2)$입니다. 등식에 넣으면 $-5\kappa_1 = 5$이므로 $\kappa_1 = -1$이고 $x = (1, 2)$입니다. 등식의 승수는 음수일 수 있습니다. $f$는 볼록이므로 (4)의 (ii)에 의해 $(1, 2)$는 최적해입니다.
:::

:::check[내부의 최적해]
볼록계획 문제에서 $l = 0$이고 $(x, \lambda, \kappa)$가 KKT 조건을 만족하며 모든 $i$에서 $g_i(x) < 0$이라 합시다. 제약 $g_i$를 모두 지우고 $K$만 남기면 $x$는 여전히 최적해입니까?

---

그렇습니다. 상보성에 의해 모든 $\lambda_i$가 $0$이므로 정류 조건은 $-\operatorname{grad} f(x) \in N_K(x)$이고, 이것은 $f$가 $K$ 전체에서 $x$에서 최솟값을 갖는다는 조건입니다. 최적해에서 꽉 차지 않은 제약은 그 문제의 답을 바꾸지 않습니다.
:::
