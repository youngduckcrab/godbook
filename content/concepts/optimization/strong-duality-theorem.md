---
title: 강 쌍대성 정리
title_en: Strong Duality Theorem
aliases: [선형계획법의 쌍대성 정리, 쌍대 정리, strong duality, LP duality theorem, duality theorem of linear programming]
kind: theorem
field: optimization
msc: ["90C05", "90C46"]
level: undergrad
summary: 선형계획 문제가 가능하고 위로 유계이면 최적해가 있고, 쌍대 문제에도 최적해가 있으며 두 최적값이 같다. 두 문제가 모두 가능한 것, 한쪽에 최적해가 있는 것 등 여섯 조건이 서로 같은 말임을 부등식 꼴, 대칭 꼴, 등식 꼴에서 증명한다. 최적해가 있다는 것까지 파르카스 보조정리로 얻고 콤팩트성은 쓰지 않는다.
requires: [real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, least-upper-bound-property, matrix, matrix-vector-product, transpose, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, polyhedron, farkas-lemma, affine-farkas-lemma, linear-program, dual-linear-program, weak-duality-theorem]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, Theorem 1 (LP duality), p.5; 3 The Lemma of Farkas and LP duality, Proposition 2, p.8; 7 Proving Tucker’s Theorem from Gordan’s Theorem, Theorem 6, pp.15–17; 8 Extending Dantzig’s game, Theorem 7, pp.18–19"
    checked: original
    note: "출처의 Theorem 1 은 대칭 꼴의 두 문제가 모두 가능하면 값이 같은 가능한 점 x, y 가 있다는 것이고, 이 항목의 (v)에서 (vi)이 나온다는 것이다. 출처의 Proposition 2 는 x 와 y 를 한꺼번에 미지수로 하는 일차부등식계 (16)에 파르카스 보조정리를 쓰고 t > 0 과 t = 0 으로 나눈다. 이 항목의 증명은 다르다. 최적값을 상한 β 로 먼저 정하고, y 는 따라 나오는 부등식의 정리로, x 는 x 만을 미지수로 하는 계에 파르카스 보조정리를 써서 따로 얻는다. 출처는 p.6 에서 이 정리가 general form 의 문제에도 성립한다고 말한다. 출처는 이 정리를 다른 두 길로도 얻는다. 7절은 고르당 정리에서 터커의 정리를 거치고, 8절은 최소최대 정리를 쓴다."
  - ref: allamigeon-katz-convex-polyhedra
    loc: "2. Polyhedra, Linear Programming and Duality, Theorem 1 (Strong duality), p.4; 7. Outcome of the Effective Approach, strong_duality_primal_dual_feasible, p.16"
    checked: original
    note: "출처의 Theorem 1 은 이 항목의 부등식 꼴에서 최대화와 최소화를 맞바꾼 문제에 대한 것이다. 두 문제 가운데 하나가 가능하면 최적값이 같고(±∞ 를 허락한 값), 둘 다 가능하면 최적해가 있다고 말한다. 출처는 심플렉스 방법의 옳음에서 이 정리를 얻는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. 주어진 문제는 $A$, $b$, $c$의 부등식 꼴, 대칭 꼴, 등식 꼴 가운데 하나의 최대화 문제([[linear-program|선형계획 문제]])이고, 그 [[dual-linear-program|쌍대 문제]]를 함께 생각한다. 다음은 세 꼴 모두에서 성립한다.

1. (강 쌍대성) 다음 여섯 조건은 서로 같은 말이다.
   - (i) 주어진 문제에 최적해가 있다.
   - (ii) 쌍대 문제에 최적해가 있다.
   - (iii) 주어진 문제가 가능하고 위로 유계이다.
   - (iv) 쌍대 문제가 가능하고 아래로 유계이다.
   - (v) 주어진 문제와 쌍대 문제가 모두 가능하다.
   - (vi) $\langle c, x \rangle = \langle b, y \rangle$인 주어진 문제의 가능한 점 $x$와 쌍대 문제의 가능한 점 $y$가 있다.

   이 조건들이 성립하면 두 문제의 최적값은 같다.
2. (최적해의 쌍) $x$가 주어진 문제의 가능한 점이고 $y$가 쌍대 문제의 가능한 점이라 하자. $x$와 $y$가 모두 최적해인 것은 정확히 $\langle c, x \rangle = \langle b, y \rangle$일 때이다.
3. (다면체 위의 최댓값) $P$가 $\mathbb{R}^n$의 공집합이 아닌 [[polyhedron|다면체]]라 하자. 집합 $\{\langle c, x \rangle : x \in P\}$는 위로 유계이면 최댓값을 갖고, 아래로 유계이면 최솟값을 갖는다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. The primal problem is a maximization problem in one of the inequality, symmetric and equality forms for $A$, $b$, $c$, and we consider its dual problem together with it. The following hold for all three forms.

1. (Strong duality) The following six conditions are equivalent.
   - (i) The primal problem has an optimal solution.
   - (ii) The dual problem has an optimal solution.
   - (iii) The primal problem is feasible and bounded above.
   - (iv) The dual problem is feasible and bounded below.
   - (v) The primal problem and the dual problem are both feasible.
   - (vi) There are a feasible point $x$ of the primal problem and a feasible point $y$ of the dual problem with $\langle c, x \rangle = \langle b, y \rangle$.

   If these conditions hold, the optimal values of the two problems are equal.
2. (Pairs of optimal solutions) Let $x$ be a feasible point of the primal problem and $y$ a feasible point of the dual problem. Both $x$ and $y$ are optimal solutions exactly when $\langle c, x \rangle = \langle b, y \rangle$.
3. (Maxima over polyhedra) Let $P$ be a nonempty polyhedron in $\mathbb{R}^n$. If the set $\{\langle c, x \rangle : x \in P\}$ is bounded above, it has a maximum, and if it is bounded below, it has a minimum.
:::

## 직관

[[weak-duality-theorem|약 쌍대성]]은 주어진 문제의 값이 쌍대 문제의 값보다 클 수 없다고 말합니다. 두 문제가 모두 가능할 때 두 값의 집합 사이에 빈틈이 있을 수도 있을 것 같지만, 강 쌍대성은 빈틈이 없고 두 집합이 한 수에서 만난다고 말합니다. 주어진 문제의 가장 큰 값과 쌍대 문제의 가장 작은 값이 그 수입니다.

증명은 위쪽 끝을 먼저 정합니다. 주어진 문제의 값들의 상한을 $\beta$라 하면 "모든 가능한 점에서 $\langle c, x \rangle \le \beta$"는 해집합에서 참인 부등식입니다. [[affine-farkas-lemma|일차부등식계에서 따라 나오는 부등식]]은 이런 부등식이 주어진 부등식에 $0$ 이상인 수를 곱해 더한 것에서 나온다고 했고, 그 곱한 수들이 쌍대 문제의 최적해입니다.

남은 일은 $\beta$가 실제로 어느 점에서의 값인지입니다. 상한이라는 것만으로는 $\beta$에 가까운 값이 있을 뿐입니다. 가능한 점의 집합이 유계라면 닫혀 있고 유계인 집합 위의 연속함수가 최댓값을 갖는다는 정리를 쓸 수 있지만, 가능한 점의 집합은 유계가 아닐 수 있습니다. 그래서 다시 [[farkas-lemma|파르카스 보조정리]]를 씁니다. 값이 $\beta$ 이상인 가능한 점이 없다면 그 증거가 있고, 그 증거는 $\beta$보다 작은 상계를 주거나 가능한 점이 아예 없음을 보여 줍니다. 어느 쪽도 있을 수 없습니다.

(iii)에서 "가능하고"를 빼면 안 됩니다. 불가능한 문제의 값의 집합은 공집합이라 위로 유계이지만 최적해는 없습니다.

## 증명

:::idea
부등식 꼴에서 (iii)이면 상한 $\beta$를 잡아, 값이 $\beta$인 쌍대 문제의 가능한 점과 값이 $\beta$인 주어진 문제의 가능한 점을 파르카스 보조정리로 하나씩 얻는다. 나머지는 약 쌍대성이다. (iv)이면 주어진 문제가 가능하다는 것도 파르카스 보조정리로 보인다. 다른 두 꼴은 부등식 꼴로 고친다.
:::

:::hint
$\beta = \sup\{\langle c, x \rangle : Ax \le b\}$라 하면 쌍대 문제의 가능한 점 $\bar{y}$로 $\langle b, \bar{y} \rangle \le \beta$인 것이 있습니다. 약 쌍대성은 거꾸로 $\beta$와 $\langle b, \bar{y} \rangle$에 대해 무엇을 말합니까?
:::

:::hint
$Ax \le b$이고 $\langle c, x \rangle \ge \beta$인 $x$가 있는지를 일차부등식계 하나로 적고, 해가 없을 때의 증거 $y \frown \tau e_1$을 $\tau > 0$과 $\tau = 0$으로 나누어 보세요.
:::

:::proof
파르카스 보조정리의 번호를 "파르카스의 (1)"처럼, 다면체의 번호를 "다면체의 (1)의 (iv)"처럼 쓴다. 주어진 문제의 값의 집합을 $E$, 쌍대 문제의 값의 집합을 $E'$이라 하자.

**부등식 꼴에서 (iii)이면 (vi)이다.** $P = \{x \in \mathbb{R}^n : Ax \le b\}$가 공집합이 아니고 $E = \{\langle c, x \rangle : x \in P\}$가 위로 유계라 하자. $E \ne \emptyset$이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 $\beta = \sup E$가 있다.

*쌍대 문제의 점.* 모든 $x \in P$에서 $\langle c, x \rangle \le \beta$이고 $P \ne \emptyset$이므로, 일차부등식계에서 따라 나오는 부등식의 (1)에 의해
$$
\bar{y} \ge 0, \quad A^T \bar{y} = c, \quad \langle b, \bar{y} \rangle \le \beta
$$
인 $\bar{y} \in \mathbb{R}^m$이 있다. $\bar{y}$는 쌍대 문제의 가능한 점이므로 약 쌍대성의 (3)에 의해 $\langle b, \bar{y} \rangle$는 $E$의 상계이고, $\beta$는 $E$의 가장 작은 상계이므로 $\beta \le \langle b, \bar{y} \rangle$이다. 따라서 $\langle b, \bar{y} \rangle = \beta$이다.

*주어진 문제의 점.* $A\bar{x} \le b$이고 $\langle c, \bar{x} \rangle \ge \beta$인 $\bar{x} \in \mathbb{R}^n$이 있음을 보이자. 없다고 가정하자. 다면체의 (2)의 (ii)에 의해 일차부등식계
$$
\begin{pmatrix} A \\ -c \end{pmatrix} x \le b \frown (-\beta)e_1
$$
의 해가 없다. 파르카스의 (1)에 의해 이 계에 대한 증거인 $\mathbb{R}^{m+1}$의 원소가 있고, 그것을 $y \frown \tau e_1$ ($y \in \mathbb{R}^m$, $\tau \in \mathbb{R}$)로 쓰면 [[componentwise-order-on-rn|성분별 순서]]의 (7), 다면체의 (1)의 (iv), [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (iii)에 의해
$$
\begin{gathered}
y \ge 0, \quad \tau \ge 0, \quad A^T y = \tau c, \\
\langle b, y \rangle - \tau\beta < 0
\end{gathered}
$$
이다.

$\tau > 0$이라 하자. $y' = \tau^{-1}y$는 $y' \ge 0$, $A^T y' = c$이므로 쌍대 문제의 가능한 점이고 $\langle b, y' \rangle < \beta$이다. 그런데 약 쌍대성의 (3)에 의해 $\langle b, y' \rangle$는 $E$의 상계이므로 $\beta \le \langle b, y' \rangle$이어야 한다. 모순이다.

$\tau = 0$이라 하자. $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$이므로 파르카스의 (1)에 의해 $Ax \le b$인 $x$가 없다. $P \ne \emptyset$에 어긋난다.

따라서 그런 $\bar{x}$가 있다. $\bar{x} \in P$이므로 $\langle c, \bar{x} \rangle \le \beta$이기도 하여 $\langle c, \bar{x} \rangle = \beta = \langle b, \bar{y} \rangle$이다. 곧 (vi)이다.

**부등식 꼴에서 (iv)이면 (v)이다.** 쌍대 문제가 가능하고 아래로 유계라 하고, $y_0$을 쌍대 문제의 가능한 점이라 하자. 주어진 문제가 불가능하다고 가정하면 파르카스의 (1)에 의해 $z \ge 0$, $A^T z = 0$, $\langle b, z \rangle < 0$인 $z \in \mathbb{R}^m$이 있다. $s \ge 0$이면 $y_0 + sz \ge 0$이고 $A^T(y_0 + sz) = c$이므로 $y_0 + sz$는 쌍대 문제의 가능한 점이고 그 값은 $\langle b, y_0 \rangle + s\langle b, z \rangle$이다. $E'$의 하계 $\alpha$를 하나 잡고 $\gamma = -\langle b, z \rangle > 0$이라 하자. $\alpha \le \langle b, y_0 \rangle$이므로 $s = \gamma^{-1}(\langle b, y_0 \rangle - \alpha) + 1$은 양수이고, 이 $s$에서의 값은 $\alpha - \gamma < \alpha$이다. $\alpha$가 하계라는 것에 어긋나므로 주어진 문제는 가능하다.

**부등식 꼴에서 (1)의 증명.** 다음을 안다.

- (vi)이면 약 쌍대성의 (2)에 의해 (i)과 (ii)가 성립하고 두 최적값은 같다.
- (i)이면 (iii)이고, (ii)이면 (iv)이다(선형계획 문제 항목의 (1)).
- (v)이면 약 쌍대성의 (3)에 의해 (iii)이다.
- 위에서 (iii)이면 (vi)이고 (iv)이면 (v)임을 보였다.

(iii) → (vi) → (i) → (iii)이므로 (i), (iii), (vi)은 서로 같은 말이다. 또 (vi) → (ii) → (iv) → (v) → (iii)이므로 (ii), (iv), (v)도 이들과 같은 말이다.

**대칭 꼴과 등식 꼴.** 주어진 문제를 선형계획 문제 항목의 (3)의 (i)이나 (ii)로 부등식 꼴로 고친 것을 생각하자. 고친 문제의 값의 집합은 $E$이고, 쌍대 문제 항목의 (1)과 (2)에 의해 고친 문제의 쌍대 문제의 값의 집합은 $E'$이다. 여섯 조건은 모두 두 값의 집합에 관한 말이다. 곧 (i)은 $E$가 최댓값을 갖는다는 것, (ii)는 $E'$이 최솟값을 갖는다는 것(선형계획 문제 항목의 (1)), (iii)과 (iv)는 $E$가 공집합이 아니고 위로 유계라는 것과 $E'$이 공집합이 아니고 아래로 유계라는 것, (v)는 $E \ne \emptyset$이고 $E' \ne \emptyset$이라는 것, (vi)은 $E \cap E' \ne \emptyset$이라는 것이다. 최적값은 $\max E$와 $\min E'$이다. 따라서 부등식 꼴에서 보인 (1)이 그대로 옮겨진다.

**(2)의 증명.** 값이 같으면 둘 다 최적해라는 것은 약 쌍대성의 (2)이다. 거꾸로 둘 다 최적해이면 (1)의 (i)이 성립하므로 두 최적값이 같고, 두 최적값은 $\langle c, x \rangle$와 $\langle b, y \rangle$이다.

**(3)의 증명.** 다면체 $P$를 $\{x \in \mathbb{R}^n : Bx \le d\}$로 쓰면($B$는 행렬, $d$는 벡터) $P$ 위에서 $\langle c, x \rangle$를 최대화하는 문제는 $B$, $d$, $c$의 부등식 꼴의 문제이다. $P \ne \emptyset$이고 값의 집합이 위로 유계이면 (1)의 (iii)에서 (i)을 얻고, 선형계획 문제 항목의 (1)에 의해 최댓값이 있다. 아래로 유계이면 선형계획 문제 항목의 (2)에 의해 $\langle -c, x \rangle$에 앞의 결과를 쓴다.
:::

## 예시와 반례

:::example[가능한 점의 집합이 유계가 아닌 문제]
조건 $-x_1 + x_2 \le 1$, $x_1 - 2x_2 \le 2$, $x \ge 0$에서 $x_1 - 2x_2$를 최대화합시다. $s \ge 0$이면 $(s, s)$가 가능한 점이므로 가능한 점의 집합은 유계가 아닙니다. 값은 둘째 조건에 의해 $2$ 이하이고, 정리에 의해 최적해가 있습니다. 실제로 $(2, 0)$에서 값이 $2$이고, $(2 + 2t, t)$ ($t \ge 0$)도 모두 최적해입니다. 쌍대 문제의 최적해로는 $y = (0, 1)$이 있고 값은 $\langle (1, 2), (0, 1) \rangle = 2$입니다.
:::

:::example[부등식 꼴에서 $c = 0$인 문제와 파르카스 보조정리]
$c = 0$이면 주어진 문제의 값은 가능한 점이 있는 한 늘 $0$입니다. 쌍대 문제는 조건 $A^T y = 0$, $y \ge 0$에서 $\langle b, y \rangle$를 최소화하는 것이고 $y = 0$이 가능한 점입니다. (1)의 (iii)과 (iv)를 견주면, $Ax \le b$의 해가 있는 것은 정확히 쌍대 문제가 아래로 유계일 때입니다. 쌍대 문제의 가능한 점에 $s \ge 0$을 곱해도 가능한 점이므로, 아래로 유계라는 것은 값이 음수인 가능한 점이 없다는 것입니다. 이것은 파르카스 보조정리의 (1)과 같은 말입니다. 이 사이트에서는 파르카스 보조정리로 강 쌍대성을 증명했으므로 이것이 새 증명이 되지는 않습니다.
:::

:::counterexample[조건 $x_1 \ge 1$, $x_1 x_2 \ge 1$에서 $-x_2$의 최대화]
$x \in \mathbb{R}^2$에 대한 문제입니다. $x_2 > 0$이어야 하므로 값은 $0$보다 작고, $t \ge 1$에서 $(t, t^{-1})$이 가능한 점이므로 값의 상한은 $0$입니다. 그러나 값이 $0$인 가능한 점은 없습니다. 가능하고 위로 유계인데 최적해가 없습니다. 둘째 조건이 일차부등식이 아니므로 정리에 어긋나지 않습니다.
:::

## 확인 질문

:::check[$n = 1$, $m = 2$이고 조건이 $x_1 \le 0$, $-x_1 \le 0$일 때 $x_1$을 최대화하는 문제에서 정리를 확인하세요.]
가능한 점은 $0$ 하나이고 최적값은 $0$입니다. $b = 0$이므로 쌍대 문제의 값은 모두 $0$이고, 조건 $y_1 - y_2 = 1$, $y \ge 0$을 만족하는 $(1 + t, t)$ ($t \ge 0$)가 모두 최적해입니다. 두 최적값은 $0$으로 같습니다. 주어진 문제의 최적해가 하나여도 쌍대 문제의 최적해는 여럿일 수 있습니다.
:::

:::check[증명에서 $P \ne \emptyset$은 어디에 쓰였습니까?]
세 곳입니다. 상한 $\beta$가 있으려면 $E \ne \emptyset$이어야 하고, 일차부등식계에서 따라 나오는 부등식의 (1)이 $P \ne \emptyset$을 가정하고, $\tau = 0$인 경우의 모순이 $P \ne \emptyset$에서 나옵니다.
:::
