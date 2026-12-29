---
title: 슬레이터 조건과 강 쌍대성
title_en: Slater's Condition and Strong Duality
aliases: [슬레이터 조건, 볼록계획의 강 쌍대성, 라그랑주 강 쌍대성, Slater's condition, Slater point, strong Lagrangian duality, strong duality for convex programs]
kind: theorem
field: optimization
msc: ["90C25", "90C46", "49N15"]
level: undergrad
summary: "볼록계획 문제에 모든 부등식을 엄격하게 만족하고 등식을 볼록집합의 내부에서 만족하는 점이 있으면, 값의 하한이 있는 한 쌍대 문제는 최적해를 갖고 그 최적값은 값의 하한과 같다. 주어진 문제의 최적해는 없을 수 있다. 이 조건이 없으면 쌍대 문제의 최적해가 없거나 쌍대 틈이 양수일 수 있다는 것을 예로 보인다."
requires: [set, subset, finite-set, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, maximum-of-finite-set, finite-sum-of-reals, square-root-exists, exponential-function, convexity-by-derivatives, linear-independence, linear-combination-and-span, independent-list-extension, standard-inner-product, euclidean-metric-on-rn, interior-and-closure, heine-borel-in-rn, convex-set, convex-function, supporting-hyperplane-theorem, epigraph-and-closed-convex-function, first-order-optimality-and-normal-cone, lagrange-dual-problem]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "3.3 Equality of values and supporting multipliers, Property 3.7, p.7; 4.3 Strong duality and KKT conditions, Definition 4.10 과 그 뒤 문단, Property 4.11, p.10; 11.1 의 예, p.42; C Worked examples, Example C.7, p.54"
    checked: original
    note: "출처의 슬레이터 조건은 더 약하다. 가능한 점이 X 의 상대내부에 있고 아핀이 아닌 부등식만 엄격하면 되며, 아핀인 부등식은 등호로 성립해도 된다. 이 항목은 모든 부등식이 엄격하다고 하고, 등식이 있을 때에는 상대내부가 아니라 내부의 점을 요구한다. 그래서 이 항목의 조건을 만족하는 문제는 출처의 조건도 만족하지만(점은 다를 수 있다) 거꾸로는 아니다. (1)은 Property 4.11 의 첫 문장이고, 출처는 증명을 적지 않는다. (2)에서 쌍대 문제의 최적해 전체가 콤팩트라는 부분은 값 함수로 적은 Property 3.7 과 겹친다. (3)의 (i)은 Example C.7 의 문제이고, 출처에서는 등식의 승수를 ν 로 쓴다. 반례 '같은 조건을 다르게 적으면'의 두 표현, 곧 x = 0 과 x² ≤ 0 은 p.10 의 문단이 슬레이터 조건을 만족하는 것과 만족하지 않는 것으로 견주는 것이고, 부등식으로 적은 문제의 값 함수 −√u 는 Example C.7 의 것과 같다. 예시 '슬레이터 조건 없이 틈이 없는 문제'는 p.42 에 있는 문제이다. 이 항목의 증명은 출처의 것이 아니다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $m \ge 0$, $l \ge 0$은 정수이다. [[lagrange-dual-problem|제약이 있는 최소화 문제와 라그랑주 쌍대]]의 볼록계획 문제를 하나 정한다. 곧 $K$는 $\mathbb{R}^n$의 공집합이 아닌 [[convex-set|볼록집합]]이고 $f, g_1, \dots, g_m : K \to \mathbb{R}$는 [[convex-function|볼록함수]]이며, $a_1, \dots, a_l \in \mathbb{R}^n$이고 $b_1, \dots, b_l$은 실수이다. 조건이 $x \in K$, $g_i(x) \le 0$, $\langle a_j, x \rangle = b_j$일 때 $f(x)$를 최소화한다. 가능한 점 전체의 집합 $P$, 값의 집합 $E$, 라그랑지언 $\Lambda$, 승수의 쌍 $(\lambda, \kappa)$, 쌍대함수 $q : Q \to \mathbb{R}$와 쌍대 문제의 최적해는 모두 그 항목의 것이다. $\operatorname{Int} K$는 $\mathbb{R}^n$에서의 [[interior-and-closure|내부]]이다.

**슬레이터 조건.** 이 문제가 **슬레이터 조건**(Slater's condition)을 만족하는 것은 정확히 다음을 모두 만족하는 $\bar{x} \in K$가 있을 때이다.

- (S1) 모든 $i \in \{1, \dots, m\}$에서 $g_i(\bar{x}) < 0$이다.
- (S2) $l \ge 1$이면, 모든 $j \in \{1, \dots, l\}$에서 $\langle a_j, \bar{x} \rangle = b_j$이고 $\bar{x} \in \operatorname{Int} K$이다.

이런 $\bar{x}$를 **슬레이터 점**(Slater point)이라 한다. 슬레이터 점은 가능한 점이다. $m = 0$이면 (S1)은 아무 조건도 아니다. $l = 0$이면 (S2)는 아무 조건도 아니고, 이때 $\operatorname{Int} K$는 공집합이어도 된다. $a_1, \dots, a_l$이 일차독립이라고 가정하지 않는다.

다음이 성립한다.

1. (강 쌍대성) 슬레이터 조건을 만족한다고 하자. $E$가 아래로 유계인 것은 정확히 $Q \ne \emptyset$일 때이다. $E$가 아래로 유계이면
   $$
   q(\lambda, \kappa) = \inf E
   $$
   인 $(\lambda, \kappa) \in Q$가 있다. 따라서 이 $(\lambda, \kappa)$는 쌍대 문제의 최적해이고, 쌍대 문제의 최적값은 값의 하한 $\inf E$와 같으며, 쌍대 틈은 $0$이다. 주어진 문제의 최적해는 없을 수 있다.
2. (승수의 크기) $m \ge 1$이고 $\bar{x}$가 슬레이터 점이며 $\delta = \min\{-g_1(\bar{x}), \dots, -g_m(\bar{x})\}$라 하자. $\delta > 0$이고 모든 $(\lambda, \kappa) \in Q$에서
   $$
   \sum_{i=1}^{m} \lambda_i \le \frac{f(\bar{x}) - q(\lambda, \kappa)}{\delta}
   $$
   이다. 특히 $l = 0$이고 $E$가 아래로 유계이면, 쌍대 문제의 최적해 전체의 집합은 $\mathbb{R}^m$의 공집합이 아닌 콤팩트 볼록집합이다.
3. (조건이 없을 때) 다음 두 볼록계획 문제는 슬레이터 조건을 만족하지 않는다. $\mathbb{R}$의 원소 $x$는 $\mathbb{R}^1$의 원소 $xe_1$로 본다.
   - (i) (쌍대 문제의 최적해가 없다) $K = \{x \in \mathbb{R} : x \ge 0\}$, $f(x) = -\sqrt{x}$, $m = 0$이고 등식이 $x = 0$ 하나인 문제의 최적값은 $0$이다. $Q = \{\kappa_1 : \kappa_1 > 0\}$이고 $q(\kappa_1) = -\dfrac{1}{4\kappa_1}$이다. 쌍대 틈은 $0$이지만 쌍대 문제의 최적해는 없다.
   - (ii) (쌍대 틈이 양수이다) $K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0\}$, $f(x) = \exp(-\sqrt{x_1x_2})$, $m = 1$, $g_1(x) = x_1$, $l = 0$인 문제의 최적값은 $1$이다. $Q = \{\lambda_1 : \lambda_1 \ge 0\}$이고 모든 $\lambda_1 \in Q$에서 $q(\lambda_1) = 0$이다. 쌍대 틈은 $1$이다.
:::

:::english
$n$ is a natural number and $m \ge 0$, $l \ge 0$ are integers. Fix a convex program in the sense of the entry on constrained minimization and the Lagrange dual. That is, $K$ is a nonempty convex subset of $\mathbb{R}^n$, $f, g_1, \dots, g_m : K \to \mathbb{R}$ are convex functions, $a_1, \dots, a_l \in \mathbb{R}^n$, and $b_1, \dots, b_l$ are real numbers. We minimize $f(x)$ subject to $x \in K$, $g_i(x) \le 0$ and $\langle a_j, x \rangle = b_j$. The set $P$ of all feasible points, the set of values $E$, the Lagrangian $\Lambda$, the pairs of multipliers $(\lambda, \kappa)$, the dual function $q : Q \to \mathbb{R}$ and the optimal solutions of the dual problem are all those of that entry. $\operatorname{Int} K$ is the interior in $\mathbb{R}^n$.

**Slater's condition.** This problem satisfies **Slater's condition** exactly when there is $\bar{x} \in K$ satisfying all of the following.

- (S1) $g_i(\bar{x}) < 0$ for all $i \in \{1, \dots, m\}$.
- (S2) If $l \ge 1$, then $\langle a_j, \bar{x} \rangle = b_j$ for all $j \in \{1, \dots, l\}$ and $\bar{x} \in \operatorname{Int} K$.

Such an $\bar{x}$ is called a **Slater point**. A Slater point is a feasible point. If $m = 0$, (S1) is no condition. If $l = 0$, (S2) is no condition, and then $\operatorname{Int} K$ may be empty. We do not assume that $a_1, \dots, a_l$ are linearly independent.

The following hold.

1. (Strong duality) Assume Slater's condition. $E$ is bounded below exactly when $Q \ne \emptyset$. If $E$ is bounded below, there is $(\lambda, \kappa) \in Q$ with
   $$
   q(\lambda, \kappa) = \inf E.
   $$
   Hence this $(\lambda, \kappa)$ is an optimal solution of the dual problem, the optimal value of the dual problem equals the infimum of the values $\inf E$, and the duality gap is $0$. The given problem may have no optimal solution.
2. (Size of the multipliers) Let $m \ge 1$, let $\bar{x}$ be a Slater point and let $\delta = \min\{-g_1(\bar{x}), \dots, -g_m(\bar{x})\}$. Then $\delta > 0$ and
   $$
   \sum_{i=1}^{m} \lambda_i \le \frac{f(\bar{x}) - q(\lambda, \kappa)}{\delta}
   $$
   for all $(\lambda, \kappa) \in Q$. In particular, if $l = 0$ and $E$ is bounded below, the set of all optimal solutions of the dual problem is a nonempty compact convex subset of $\mathbb{R}^m$.
3. (Without the condition) The following two convex programs do not satisfy Slater's condition. An element $x$ of $\mathbb{R}$ is regarded as the element $xe_1$ of $\mathbb{R}^1$.
   - (i) (The dual problem has no optimal solution) The problem with $K = \{x \in \mathbb{R} : x \ge 0\}$, $f(x) = -\sqrt{x}$, $m = 0$ and the single equality $x = 0$ has optimal value $0$. Here $Q = \{\kappa_1 : \kappa_1 > 0\}$ and $q(\kappa_1) = -\dfrac{1}{4\kappa_1}$. The duality gap is $0$, but the dual problem has no optimal solution.
   - (ii) (The duality gap is positive) The problem with $K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0\}$, $f(x) = \exp(-\sqrt{x_1x_2})$, $m = 1$, $g_1(x) = x_1$ and $l = 0$ has optimal value $1$. Here $Q = \{\lambda_1 : \lambda_1 \ge 0\}$ and $q(\lambda_1) = 0$ for all $\lambda_1 \in Q$. The duality gap is $1$.
:::

## 직관

약 쌍대성은 승수를 어떻게 잡아도 쌍대함수의 값이 값의 하한을 넘지 못한다고 말합니다. 그 사이에 틈이 남는지는 문제에 달려 있습니다. 볼록계획 문제에서는 조금의 여유만 있으면 틈이 없습니다. 여유란 모든 부등식을 등호 없이 만족하는 점이 하나라도 있다는 것입니다.

그림으로 보면 이렇습니다. 부등식이 하나일 때, 점 $x$마다 평면에 점 $(g_1(x), f(x))$를 찍고 그보다 오른쪽 위에 있는 점을 모두 모읍니다. 볼록계획 문제이면 이 집합은 볼록입니다. 가능한 점의 값은 세로축과 그 왼쪽, 곧 $g_1(x) \le 0$인 쪽에서 나옵니다. 값의 하한이 $v$이면 점 $(0, v)$는 이 집합의 안쪽에 있지 않으므로, 이 점을 지나고 집합을 위쪽에 두는 직선이 있습니다. 직선의 기울기에 음의 부호를 붙인 것이 승수입니다.

곤란한 일은 그 직선이 똑바로 서 있을 때 생깁니다. 선 직선에는 기울기가 없습니다. $g_1(\bar{x}) < 0$인 점이 있으면 집합이 세로축의 왼쪽에도 걸쳐 있어서 선 직선이 막힙니다. 이것이 슬레이터 조건의 역할입니다. 등식에 대해서는 $\bar{x}$가 $K$의 내부에 있다는 조건이 같은 일을 합니다. (3)의 두 문제에서는 점 $(0, v)$를 지나면서 집합을 한쪽에 두는 직선이 선 직선뿐입니다.

(2)는 승수의 크기를 슬레이터 점의 여유 $\delta$와 그 점에서의 비용 $f(\bar{x})$로 어림합니다. 비용을 너무 들이지 않고 규칙을 넉넉히 지킬 방법이 있으면, 최적인 승수는 그리 크지 않습니다.

## 증명

:::idea
$g_i$, 등식의 차, $f$의 값을 좌표로 하는 공간에서 이룰 수 있는 값보다 큰 점을 모은 볼록집합을 만들고, 최적인 자리의 점을 받침 초평면으로 떼어 놓는다. 초평면의 법선에서 $f$에 해당하는 성분이 양수이면 그것으로 나누어 승수를 얻는다. 그 성분이 $0$이 아니라는 것을 보이는 데 슬레이터 점을 쓴다.
:::

:::hint
등식의 벡터 $a_1, \dots, a_l$이 일차종속이면, 일차독립인 것만 되도록 많이 골라 남겨도 가능한 점이 달라지지 않습니다.
:::

:::hint
$f$에 해당하는 성분이 $0$이라 하고 슬레이터 점을 대입해 봅시다. 부등식의 승수가 먼저 사라집니다. 남은 등식의 승수로 만든 벡터는 $\bar{x}$에서의 법선 뿔의 원소가 됩니다.
:::

:::proof
**(1). 유계와 $Q$.** 슬레이터 점은 가능한 점이므로 $P \ne \emptyset$이다. $Q \ne \emptyset$이면 라그랑주 쌍대 항목의 (2)의 (i)에 의해 $E$는 아래로 유계이다. 거꾸로는 아래에서 보이는 $(\lambda, \kappa)$의 존재에서 나온다. $E$가 아래로 유계라 하고 $v = \inf E$라 하자([[infimum-exists|하한의 존재]]의 (4)). $\bar{x}$를 슬레이터 점이라 하자.

**등식 줄이기.** $J \subseteq \{1, \dots, l\}$를, $j \in J$인 $a_j$를 번호 차례로 늘어놓은 열이 [[linear-independence|일차독립]]인 것 가운데 원소가 가장 많은 것으로 잡는다. 빈 열은 일차독립이므로 이런 $J$가 있다. $r$을 $J$의 원소의 개수라 하자. $k \notin J$이면 $a_k$는 $j \in J$인 $a_j$들의 일차결합이다. 그렇지 않으면 [[independent-list-extension|일차독립인 열에 벡터 덧붙이기]]의 (1)에 의해 $a_k$를 덧붙인 열도 일차독립이고, 이것은 $J$의 선택과 모순이다. $a_k = \sum_{j \in J} \gamma_j a_j$로 쓰면, $\bar{x}$가 등식을 모두 만족하므로
$$
\begin{aligned}
b_k &= \langle a_k, \bar{x} \rangle = \sum_{j \in J} \gamma_j\langle a_j, \bar{x} \rangle \\
&= \sum_{j \in J} \gamma_j b_j
\end{aligned}
$$
이다. 따라서 모든 $j \in J$에서 $\langle a_j, x \rangle = b_j$인 $x$는 $\langle a_k, x \rangle = b_k$도 만족한다. 곧 $x \in K$가 가능한 점인 것은 정확히 모든 $i$에서 $g_i(x) \le 0$이고 모든 $j \in J$에서 $\langle a_j, x \rangle = b_j$일 때이다. $h_j(x) = \langle a_j, x \rangle - b_j$로 쓴다.

**볼록집합 $S$.** $M = m + r + 1$이라 하고, $\mathbb{R}^M$의 원소를 $w = (u, z, s)$로 쓴다. $u$는 첫 $m$개의 성분 $u_i$, $z$는 다음 $r$개의 성분이며 $j \in J$로 번호를 붙여 $z_j$로 쓰고, $s$는 마지막 성분이다. $m = 0$이면 $u$가, $r = 0$이면 $z$가 없다. $S$를 다음을 모두 만족하는 $x \in K$가 있는 $(u, z, s)$ 전체의 집합이라 하자.
$$
\begin{aligned}
&g_i(x) < u_i \ (1 \le i \le m), \\
&h_j(x) = z_j \ (j \in J), \\
&f(x) < s
\end{aligned}
$$
$S$는 볼록이다. 실제로 $(u, z, s)$와 $(u', z', s')$의 조건을 만족하는 점이 $x$와 $x'$이고 $0 \le t \le 1$이면, $x'' = (1 - t)x + tx' \in K$에서 $g_i(x'') \le (1 - t)g_i(x) + tg_i(x') < (1 - t)u_i + tu_i'$이고, $f$에 대해서도 마찬가지이며, $h_j$는 아핀 함수이므로 $h_j(x'') = (1 - t)z_j + tz_j'$이다(볼록함수의 (5)의 (i)).

$p = (0, 0, v) \in \mathbb{R}^M$이라 하자. $p \in S$이면 그 조건을 만족하는 $x$는 가능한 점이고 $f(x) < v$이므로 $v = \inf E$와 모순이다. 따라서 $p \notin S$이고 $p \notin \operatorname{Int} S$이다. [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)로 얻은 벡터의 부호를 바꾸면, 모두 $0$은 아닌 수 $\lambda_1, \dots, \lambda_m$, $\kappa_j$ ($j \in J$), $\alpha$가 있어 모든 $(u, z, s) \in S$에서
$$
\begin{aligned}
&\sum_{i=1}^{m} \lambda_i u_i + \sum_{j \in J} \kappa_j z_j + \alpha s \\
&\quad \ge \alpha v
\end{aligned}
$$
이다.

**부호.** $S$의 원소에서 $u_i$나 $s$를 키운 점도 $S$의 원소이다. $\lambda_i < 0$이면 $u_i$를, $\alpha < 0$이면 $s$를 크게 하여 왼쪽을 얼마든지 작게 할 수 있으므로 모순이다. 따라서 모든 $i$에서 $\lambda_i \ge 0$이고 $\alpha \ge 0$이다. $x \in K$이고 $\varepsilon > 0$이면 $u_i = g_i(x) + \varepsilon$, $z_j = h_j(x)$, $s = f(x) + \varepsilon$인 점은 $S$의 원소이다. 위의 부등식에 넣으면 $\varepsilon$이 붙은 항은 $\varepsilon\bigl(\sum_{i=1}^{m} \lambda_i + \alpha\bigr)$이고, 이것이 모든 $\varepsilon > 0$에서 성립하므로 모든 $x \in K$에서
$$
\begin{aligned}
&\sum_{i=1}^{m} \lambda_i g_i(x) + \sum_{j \in J} \kappa_j h_j(x) + \alpha f(x) \\
&\quad \ge \alpha v
\end{aligned}
$$
이다. 이 부등식을 (가)라 하자.

**$\alpha > 0$이다.** $\alpha = 0$이라 하자. (가)에 $x = \bar{x}$를 넣으면 $h_j(\bar{x}) = 0$이므로 $\sum_{i=1}^{m} \lambda_i g_i(\bar{x}) \ge 0$이다. 각 항은 $0$ 이하이므로 모든 항이 $0$이고, $g_i(\bar{x}) < 0$이므로 모든 $i$에서 $\lambda_i = 0$이다. $r = 0$이면 모든 수가 $0$이 되어 모순이다. $r \ge 1$이라 하자. 그러면 $l \ge 1$이므로 $\bar{x} \in \operatorname{Int} K$이다. $a = \sum_{j \in J} \kappa_j a_j$로 두면 $\langle a_j, \bar{x} \rangle = b_j$이므로 (가)는 모든 $x \in K$에서
$$
\langle a, x - \bar{x} \rangle \ge 0
$$
이라는 것이다. 곧 $-a$는 [[first-order-optimality-and-normal-cone|법선 뿔]] $N_K(\bar{x})$의 원소이다. $\bar{x} \in \operatorname{Int} K$이므로 그 항목의 (3)에 의해 $a = 0$이다. $j \in J$인 $a_j$들의 열이 일차독립이므로 모든 $\kappa_j$가 $0$이고, 이것은 모순이다.

**마무리.** (가)의 양변에 $\alpha^{-1}$을 곱하고, $\alpha^{-1}\lambda_i$를 다시 $\lambda_i$로, $\alpha^{-1}\kappa_j$를 다시 $\kappa_j$로 쓰며, $k \notin J$에서는 $\kappa_k = 0$으로 둔다. $\lambda \ge 0$이고 모든 $x \in K$에서 $\Lambda(x, \lambda, \kappa) \ge v$이다. 따라서 $(\lambda, \kappa) \in Q$이고 $q(\lambda, \kappa) \ge v$이다. 약 쌍대성(라그랑주 쌍대 항목의 (2)의 (i))에 의해 $q$의 모든 값은 $v$ 이하이므로 $q(\lambda, \kappa) = v$이고, 이것은 $q$의 값 가운데 최댓값이다. 주어진 문제의 최적해가 없는 예는 아래 '최적해가 없는 문제'에 있다.

**(2).** 유한개의 양수의 최솟값이므로 $\delta > 0$이다. $(\lambda, \kappa) \in Q$이면 $\bar{x}$에서 등식의 항이 모두 $0$이고 모든 $i$에서 $g_i(\bar{x}) \le -\delta$이므로
$$
\begin{aligned}
q(\lambda, \kappa) &\le \Lambda(\bar{x}, \lambda, \kappa) \\
&= f(\bar{x}) + \sum_{i=1}^{m} \lambda_i g_i(\bar{x}) \\
&\le f(\bar{x}) - \delta\sum_{i=1}^{m} \lambda_i
\end{aligned}
$$
이다. 이것을 옮겨 적으면 된다.

$l = 0$이고 $E$가 아래로 유계라 하고 $v = \inf E$라 하자. (1)에 의해 쌍대 문제의 최적해 전체의 집합은 $D = \{\lambda \in Q : -q(\lambda) \le -v\}$이고 공집합이 아니다. 라그랑주 쌍대 항목의 (1)에 의해 $-q$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이므로 $D$는 닫힌집합이고(그 항목의 (2)의 (b)) 볼록이다(볼록함수의 (4)). $\lambda \in D$이면 모든 $i$에서 $0 \le \lambda_i \le \delta^{-1}(f(\bar{x}) - v)$이므로 $D$는 유계이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $D$는 콤팩트이다.

**(3)의 (i).** $f$는 볼록이다(닫힌 볼록함수의 (7)의 (iv)). 가능한 점은 $0$뿐이고 $0 \notin \operatorname{Int} K$이므로 슬레이터 조건을 만족하지 않는다. 최적값은 $f(0) = 0$이다. $\Lambda(x, \kappa_1) = -\sqrt{x} + \kappa_1x$이다. $\kappa_1 \le 0$이면 $\Lambda(x, \kappa_1) \le -\sqrt{x}$이므로 아래로 유계가 아니다. $\kappa_1 > 0$이면
$$
\begin{aligned}
&\kappa_1x - \sqrt{x} \\
&\quad = \kappa_1\Bigl(\sqrt{x} - \frac{1}{2\kappa_1}\Bigr)^2 - \frac{1}{4\kappa_1}
\end{aligned}
$$
이고 $x = \dfrac{1}{4\kappa_1^2}$에서 제곱이 $0$이므로 $q(\kappa_1) = -\dfrac{1}{4\kappa_1}$이다. 이 값은 모두 음수이고 $\kappa_1$을 크게 하면 $0$에 얼마든지 가까워진다. 따라서 $q(Q)$의 상한은 $0$이지만 최댓값은 없다.

**(3)의 (ii).** $f$가 볼록임을 보이자. $x, y \in K$이고 $0 \le t \le 1$일 때 $u = (1 - t)x$, $w = ty$라 하면 $u$와 $w$의 성분은 $0$ 이상이고
$$
\begin{aligned}
&(u_1 + w_1)(u_2 + w_2) \\
&\qquad - \bigl(\sqrt{u_1u_2} + \sqrt{w_1w_2}\bigr)^2 \\
&\quad = u_1w_2 + w_1u_2 - 2\sqrt{u_1w_2}\sqrt{w_1u_2} \\
&\quad = \bigl(\sqrt{u_1w_2} - \sqrt{w_1u_2}\bigr)^2 \ge 0
\end{aligned}
$$
이다. $\sqrt{u_1u_2} = (1 - t)\sqrt{x_1x_2}$이고 $\sqrt{w_1w_2} = t\sqrt{y_1y_2}$이므로, $x$에서의 값이 $-\sqrt{x_1x_2}$인 함수는 볼록이다. $\exp$는 순증가이고 볼록이므로([[exponential-function|지수함수]]의 (2)와 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (i)) 볼록함수의 (2)의 (iv)에 의해 $f$는 볼록이다. $g_1$은 아핀 함수를 제한한 것이므로 볼록이다.

모든 $x \in K$에서 $g_1(x) = x_1 \ge 0$이므로 슬레이터 조건을 만족하지 않는다. 가능한 점은 $x_1 = 0$, $x_2 \ge 0$인 점이고 거기서 $f$의 값은 $\exp(0) = 1$이므로 최적값은 $1$이다. $\lambda_1 \ge 0$이면 모든 $x \in K$에서 $\Lambda(x, \lambda_1) = \exp(-\sqrt{x_1x_2}) + \lambda_1x_1 > 0$이므로 $\lambda_1 \in Q$이고 $q(\lambda_1) \ge 0$이다. 한편 $\varepsilon > 0$이고 $x = (\varepsilon, \varepsilon^{-3})$이면 $\sqrt{x_1x_2} = \varepsilon^{-1}$이다. $\exp$는 볼록이고 $\exp(0) = \exp'(0) = 1$이므로 도함수로 보는 볼록의 (1)에 의해 $\exp(\varepsilon^{-1}) \ge 1 + \varepsilon^{-1} > \varepsilon^{-1}$이다. 지수함수의 (5)에 의해 $\exp(-\varepsilon^{-1})$은 $\exp(\varepsilon^{-1})$의 역수이므로
$$
\begin{aligned}
\Lambda(x, \lambda_1) &= \exp(-\varepsilon^{-1}) + \lambda_1\varepsilon \\
&< (1 + \lambda_1)\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 얼마든지 작은 양수이므로 $q(\lambda_1) = 0$이다. 따라서 $q(Q)$의 상한은 $0$이고 쌍대 틈은 $1 - 0 = 1$이다.
:::

## 예시와 반례

:::example[최적해가 없는 문제]
$K = \mathbb{R}$, $f(x) = \exp(x)$, $g_1(x) = x$, $l = 0$이라 합시다. $\bar{x} = -1$이 슬레이터 점입니다. 값의 하한은 $0$이지만 $\exp(x) = 0$인 $x$는 없으므로 주어진 문제의 최적해는 없습니다. 쌍대 문제의 최적해는 있습니다. $\lambda_1 = 0$에서 $q(0) = \inf\,\{\exp(x) : x \in \mathbb{R}\} = 0$입니다. $\lambda_1 > 0$이면 $x$를 작게 할 때 $\exp(x) + \lambda_1x$가 아래로 유계가 아니므로 $Q = \{0\}$입니다.
:::

:::example[내부가 없는 볼록집합]
$K = \{x \in \mathbb{R}^2 : x_2 = 0\}$, $f(x) = x_1^2$, $g_1(x) = 1 - x_1$, $l = 0$이라 합시다. $\operatorname{Int} K = \emptyset$이지만 등식이 없으므로 $\bar{x} = (2, 0)$이 슬레이터 점입니다. $q(\lambda_1) = \lambda_1 - \dfrac{\lambda_1^2}{4}$이고 $\lambda_1 = 2$에서 최댓값 $1$을 갖습니다. 이것은 최적값 $f(1, 0) = 1$과 같습니다.
:::

:::counterexample[같은 조건을 다르게 적으면]
$K = \mathbb{R}$, $f(x) = x$이고 조건이 $x = 0$이라 합시다. 조건을 등식으로 적으면 $0 \in \operatorname{Int} K$이므로 슬레이터 조건을 만족하고, $\kappa_1 = -1$에서 $\Lambda(x, \kappa_1) = 0$이므로 $q(-1) = 0$입니다. 같은 조건을 부등식 $g_1(x) = x^2 \le 0$으로 적으면 슬레이터 점이 없습니다. $\lambda_1 = 0$에서 $x$는 아래로 유계가 아니고, $\lambda_1 > 0$에서 $x + \lambda_1x^2$의 최솟값은 $-\dfrac{1}{4\lambda_1}$입니다. $q$의 상한은 $0$이지만 최댓값은 없습니다. 슬레이터 조건은 가능한 점의 집합이 아니라 그것을 적은 방법에 관한 조건입니다.
:::

:::example[슬레이터 조건 없이 틈이 없는 문제]
슬레이터 조건은 충분조건일 뿐입니다. $K = \mathbb{R}$, $f(x) = x^2$, $g_1(x) = x^2$, $l = 0$이면 가능한 점은 $0$뿐이고 슬레이터 점은 없습니다. 그래도 모든 $\lambda_1 \ge 0$에서 $q(\lambda_1) = 0$이므로 모든 $\lambda_1 \ge 0$이 쌍대 문제의 최적해이고 쌍대 틈은 $0$입니다. 이때 최적해 전체의 집합은 유계가 아닙니다. (2)의 콤팩트라는 결론에는 슬레이터 점이 필요합니다.
:::

## 확인 질문

:::check[등식만 있는 문제]
$K = \mathbb{R}^n$이고 $m = 0$이며 가능한 점이 있다고 합시다. 슬레이터 조건을 만족합니까?

---

만족합니다. $\operatorname{Int} \mathbb{R}^n = \mathbb{R}^n$이고 (S1)은 아무 조건도 아니므로 모든 가능한 점이 슬레이터 점입니다. 따라서 $f$가 볼록이고 값이 아래로 유계이면 쌍대 문제의 최적해가 있습니다.
:::

:::check[여유와 승수]
$K = \mathbb{R}$, $f(x) = x^2$, $g_1(x) = 1 - x$에서 슬레이터 점 $\bar{x} = 2$를 쓰면, 쌍대 문제의 최적해 $\lambda_1$에 대하여 (2)는 무엇을 말합니까?

---

$\delta = -g_1(2) = 1$이고 $f(2) = 4$이며 쌍대 문제의 최적값은 $1$이므로 $\lambda_1 \le 3$입니다. 실제 최적해는 $\lambda_1 = 2$입니다. 슬레이터 점을 $\bar{x} = 3$으로 바꾸면 $\delta = 2$, $f(3) = 9$이므로 $\lambda_1 \le 4$입니다. 어림은 슬레이터 점을 어떻게 잡느냐에 따라 달라집니다.
:::
