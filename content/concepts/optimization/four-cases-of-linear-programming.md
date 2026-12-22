---
title: 선형계획 문제와 쌍대 문제의 네 경우
title_en: The Four Cases of a Linear Program and Its Dual
aliases: [선형계획법의 기본정리, 유계가 아닌 문제, 불가능한 문제, fundamental theorem of linear programming, infeasible or unbounded]
kind: theorem
field: optimization
msc: ["90C05", "90C46"]
level: undergrad
summary: 선형계획 문제와 그 쌍대 문제는 둘 다 최적해를 가지거나, 한쪽이 불가능하고 다른 쪽이 유계가 아니거나, 둘 다 불가능하다. 불가능하다는 것과 유계가 아니라는 것의 증거를 벡터 하나로 적고, 네 경우가 모두 1 × 1 행렬에서 일어남을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, matrix, matrix-vector-product, transpose, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, farkas-lemma, linear-program, dual-linear-program, weak-duality-theorem, strong-duality-theorem]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "3 The Lemma of Farkas and LP duality, Proposition 3, pp.8–9; 8 Extending Dantzig’s game, Theorem 7 의 (b)와 그 설명, pp.18–19"
    checked: original
    note: "출처의 Proposition 3 의 둘째 문장은 대칭 꼴에서 주어진 문제가 불가능하고 쌍대 문제가 가능하면 쌍대 문제가 유계가 아니라는 것이고, 증명은 파르카스 보조정리의 증거를 쌍대 문제의 가능한 점에 배수로 더하는 것이다(p.9). (3)의 (ii)와 (1)의 (다)가 이것이다. Theorem 7 의 (b)는 (1), (2) 가운데 하나라도 불가능하면 Ax ≤ 0, x ≥ 0, Aᵀy ≥ 0, y ≥ 0, bᵀy − cᵀx < 0 인 x, y 가 나온다는 것이다. p.19 는 이때 cᵀx > 0 이거나 bᵀy < 0 이고, 한쪽 문제가 가능하면 그 문제가 유계가 아니라고 적는다. (2)의 (ii)의 두 증거를 한 부등식에 모은 꼴이다."
  - ref: allamigeon-katz-convex-polyhedra
    loc: "2. Polyhedra, Linear Programming and Duality, Theorem 1 과 그 아래 문단, 각주 3, p.4; 7. Outcome of the Effective Approach, strong_duality_primal_feasible_dual_infeasible 와 strong_duality_primal_infeasible_dual_feasible, p.16"
    checked: original
    note: "출처의 두 보조정리는 한 문제가 가능하고 다른 문제가 불가능하면 가능한 문제가 유계가 아니라는 것이고 (1)의 (나), (다)에 해당한다. 각주 3 은 파르카스 보조정리의 증거의 배수를 따라가면 쌍대 문제의 값을 한없이 크게 할 수 있다고 적는다. 출처의 쌍대 문제는 최대화 문제이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "9 Discussion and related work, 첫 문단, p.24"
    checked: original
    note: "조건 x₂ ≤ 1, x ≥ 0 을 그대로 두고 목적함수를 x₂ 에서 εx₁ + x₂ 로 바꾸면 최적해가 있던 문제가 유계가 아니게 되는 예가 있다. 예시 '목적함수만 바꾸면 경우가 달라지는 문제' 와 같은 종류이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. 주어진 문제는 $A$, $b$, $c$의 부등식 꼴, 대칭 꼴, 등식 꼴 가운데 하나의 최대화 문제([[linear-program|선형계획 문제]])이고, 그 [[dual-linear-program|쌍대 문제]]를 함께 생각한다. 다음은 세 꼴 모두에서 성립한다.

1. (네 경우) 다음 네 경우 가운데 정확히 하나가 일어난다.
   - (가) 두 문제가 모두 가능하다. 이때 두 문제에 모두 최적해가 있고 최적값이 같다.
   - (나) 주어진 문제는 가능하고 쌍대 문제는 불가능하다. 이때 주어진 문제는 위로 유계가 아니다.
   - (다) 주어진 문제는 불가능하고 쌍대 문제는 가능하다. 이때 쌍대 문제는 아래로 유계가 아니다.
   - (라) 두 문제가 모두 불가능하다.
2. (불가능하다는 증거) 꼴에 따라 다음이 성립한다.
   - (i) 부등식 꼴: 주어진 문제가 불가능한 것은 정확히 $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^m$이 있을 때이고, 쌍대 문제가 불가능한 것은 정확히 $Az \le 0$, $\langle c, z \rangle > 0$인 $z \in \mathbb{R}^n$이 있을 때이다.
   - (ii) 대칭 꼴: 주어진 문제가 불가능한 것은 정확히 $y \ge 0$, $A^T y \ge 0$, $\langle b, y \rangle < 0$인 $y$가 있을 때이고, 쌍대 문제가 불가능한 것은 정확히 $z \ge 0$, $Az \le 0$, $\langle c, z \rangle > 0$인 $z$가 있을 때이다.
   - (iii) 등식 꼴: 주어진 문제가 불가능한 것은 정확히 $A^T y \ge 0$, $\langle b, y \rangle < 0$인 $y$가 있을 때이고, 쌍대 문제가 불가능한 것은 정확히 $z \ge 0$, $Az = 0$, $\langle c, z \rangle > 0$인 $z$가 있을 때이다.
3. (한 방향으로 끝없이 가기) $s$는 $0$ 이상인 실수이다.
   - (i) $x$가 주어진 문제의 가능한 점이고 $z$가 (2)에서 그 꼴의 쌍대 문제가 불가능하다는 증거이면, 모든 $s$에서 $x + sz$는 주어진 문제의 가능한 점이고 그 값은 $\langle c, x \rangle + s\langle c, z \rangle$이다.
   - (ii) $y$가 쌍대 문제의 가능한 점이고 $w$가 (2)에서 그 꼴의 주어진 문제가 불가능하다는 증거이면, 모든 $s$에서 $y + sw$는 쌍대 문제의 가능한 점이고 그 값은 $\langle b, y \rangle + s\langle b, w \rangle$이다.
4. (네 경우가 모두 일어난다) $m = n = 1$이고 $A = \begin{pmatrix} a \end{pmatrix}$, $b = \beta e_1$, $c = \gamma e_1$이라 하자. 세 꼴 가운데 어느 것이든, $(a, \beta, \gamma)$가 $(1, 1, 1)$이면 (가), $(0, 0, 1)$이면 (나), $(0, -1, 0)$이면 (다), $(0, -1, 1)$이면 (라)이다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. The primal problem is a maximization problem in one of the inequality, symmetric and equality forms for $A$, $b$, $c$, and we consider its dual problem together with it. The following hold for all three forms.

1. (The four cases) Exactly one of the following four cases occurs.
   - (가) Both problems are feasible. Then both have optimal solutions and the optimal values are equal.
   - (나) The primal problem is feasible and the dual problem is infeasible. Then the primal problem is not bounded above.
   - (다) The primal problem is infeasible and the dual problem is feasible. Then the dual problem is not bounded below.
   - (라) Both problems are infeasible.
2. (Certificates of infeasibility) Depending on the form, the following hold.
   - (i) Inequality form: the primal problem is infeasible exactly when there is $y \in \mathbb{R}^m$ with $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$, and the dual problem is infeasible exactly when there is $z \in \mathbb{R}^n$ with $Az \le 0$, $\langle c, z \rangle > 0$.
   - (ii) Symmetric form: the primal problem is infeasible exactly when there is $y$ with $y \ge 0$, $A^T y \ge 0$, $\langle b, y \rangle < 0$, and the dual problem is infeasible exactly when there is $z$ with $z \ge 0$, $Az \le 0$, $\langle c, z \rangle > 0$.
   - (iii) Equality form: the primal problem is infeasible exactly when there is $y$ with $A^T y \ge 0$, $\langle b, y \rangle < 0$, and the dual problem is infeasible exactly when there is $z$ with $z \ge 0$, $Az = 0$, $\langle c, z \rangle > 0$.
3. (Going forever in one direction) Here $s$ is a real number with $s \ge 0$.
   - (i) If $x$ is a feasible point of the primal problem and $z$ is a certificate from (2) that the dual problem of that form is infeasible, then for every $s$ the point $x + sz$ is a feasible point of the primal problem, and its value is $\langle c, x \rangle + s\langle c, z \rangle$.
   - (ii) If $y$ is a feasible point of the dual problem and $w$ is a certificate from (2) that the primal problem of that form is infeasible, then for every $s$ the point $y + sw$ is a feasible point of the dual problem, and its value is $\langle b, y \rangle + s\langle b, w \rangle$.
4. (All four cases occur) Let $m = n = 1$, $A = \begin{pmatrix} a \end{pmatrix}$, $b = \beta e_1$ and $c = \gamma e_1$. For each of the three forms, case (가) occurs if $(a, \beta, \gamma)$ is $(1, 1, 1)$, case (나) if it is $(0, 0, 1)$, case (다) if it is $(0, -1, 0)$, and case (라) if it is $(0, -1, 1)$.
:::

## 직관

선형계획 문제 하나에는 세 가지 결말이 있습니다. 최적해가 있거나, 가능하지만 값을 끝없이 키울 수 있거나, 불가능합니다. 쌍대 문제에도 세 결말이 있으므로 짝은 아홉 가지로 보이지만, 실제로 일어나는 것은 네 가지뿐입니다.

| | 쌍대 문제에 최적해가 있다 | 쌍대 문제가 아래로 유계가 아니다 | 쌍대 문제가 불가능하다 |
|---|---|---|---|
| 주어진 문제에 최적해가 있다 | (가) | 없다 | 없다 |
| 주어진 문제가 위로 유계가 아니다 | 없다 | 없다 | (나) |
| 주어진 문제가 불가능하다 | 없다 | (다) | (라) |

(2)와 (3)은 불가능하다는 것과 유계가 아니라는 것이 한 벡터의 두 얼굴임을 보여 줍니다. 쌍대 문제가 불가능하다는 증거 $z$는 주어진 문제의 가능한 점에서 출발해 끝없이 갈 수 있는 방향이고, 그 방향으로 갈수록 값이 커집니다. 다만 출발할 가능한 점이 있어야 합니다. 출발할 점이 없으면 증거 $z$가 있어도 주어진 문제는 유계가 아닌 것이 아니라 불가능할 뿐이고, 그것이 (라)입니다.

## 증명

:::idea
(2)는 [[farkas-lemma|파르카스 보조정리]]의 네 꼴 가운데 셋을 주어진 문제의 조건과 쌍대 문제의 조건에 각각 쓴 것이다. (3)은 조건에 넣어 확인하고, (1)의 (나)와 (다)는 (2)와 (3)에서 얻는다.
:::

:::hint
대칭 꼴의 쌍대 문제의 조건 $A^T y \ge c$, $y \ge 0$을 $(-A^T)y \le -c$, $y \ge 0$으로 적으면 파르카스 보조정리의 어느 꼴입니까?
:::

:::proof
파르카스 보조정리의 번호를 "파르카스의 (1)"처럼 쓴다. [[transpose|전치행렬]]의 (1)에 의해 $(A^T)^T = A$, $(-A^T)^T = -A$이다.

**(2)의 증명.** 주어진 문제에 관한 세 문장은 차례로 파르카스의 (1), (3), (2)이다. 쌍대 문제에 관한 것은 다음과 같다.

(i) 부등식 꼴의 쌍대 문제의 조건은 $A^T y = c$, $y \ge 0$이다. 파르카스의 (2)를 행렬 $A^T$와 우변 $c$에 쓰면, 이런 $y$가 없는 것은 정확히 $Av \ge 0$이고 $\langle c, v \rangle < 0$인 $v \in \mathbb{R}^n$이 있을 때이다. $z = -v$로 두면 $Az \le 0$, $\langle c, z \rangle > 0$이고, 거꾸로 그런 $z$에서 $v = -z$를 얻는다.

(ii) 대칭 꼴의 쌍대 문제의 조건은 $(-A^T)y \le -c$, $y \ge 0$이다. 파르카스의 (3)을 행렬 $-A^T$와 우변 $-c$에 쓰면, 이런 $y$가 없는 것은 정확히 $z \ge 0$, $-Az \ge 0$, $\langle -c, z \rangle < 0$인 $z \in \mathbb{R}^n$이 있을 때이다. 뒤의 두 조건은 $Az \le 0$, $\langle c, z \rangle > 0$이다.

(iii) 등식 꼴의 쌍대 문제의 조건은 $(-A^T)y \le -c$이다. 파르카스의 (1)을 행렬 $-A^T$와 우변 $-c$에 쓰면, 이런 $y$가 없는 것은 정확히 $z \ge 0$, $-Az = 0$, $\langle -c, z \rangle < 0$인 $z$가 있을 때이다. 뒤의 두 조건은 $Az = 0$, $\langle c, z \rangle > 0$이다.

**(3)의 증명.** (i) $A(x + sz) = Ax + s(Az)$이다. 부등식 꼴과 대칭 꼴에서는 $Az \le 0$이고 $s \ge 0$이므로 [[componentwise-order-on-rn|성분별 순서]]의 (2)에 의해 $A(x + sz) \le Ax \le b$이고, 등식 꼴에서는 $Az = 0$이므로 $A(x + sz) = b$이다. 대칭 꼴과 등식 꼴에서는 $x \ge 0$, $z \ge 0$이므로 $x + sz \ge 0$이다. 값은 내적의 선형성에서 나온다.

(ii) $A^T(y + sw) = A^T y + s(A^T w)$이다. 부등식 꼴에서는 $A^T w = 0$이므로 이것이 $c$이고, 대칭 꼴과 등식 꼴에서는 $A^T w \ge 0$이므로 $c$ 이상이다. 부등식 꼴과 대칭 꼴에서는 $y \ge 0$, $w \ge 0$이므로 $y + sw \ge 0$이다. 값은 내적의 선형성에서 나온다.

**(1)의 증명.** 두 문제가 각각 가능하거나 불가능하므로 네 경우 가운데 정확히 하나가 일어난다. (가)의 뒤의 말은 [[strong-duality-theorem|강 쌍대성 정리]]의 (1)에서 (v)이면 (i)과 (ii)라는 것과, 그때 최적값이 같다는 것이다.

(나)라 하자. 가능한 점 $x$가 있고, (2)에 의해 $\langle c, z \rangle > 0$인 증거 $z$가 있다. 실수 $\beta$가 주어진 문제의 값의 집합의 상계라면 $\langle c, x \rangle \le \beta$이고, $s = \langle c, z \rangle^{-1}(\beta - \langle c, x \rangle) + 1 > 0$에서 가능한 점 $x + sz$의 값이 $\beta + \langle c, z \rangle > \beta$이므로 모순이다. 따라서 위로 유계가 아니다.

(다)라 하자. 쌍대 문제의 가능한 점 $y$와 $\langle b, w \rangle < 0$인 증거 $w$가 있다. 실수 $\alpha$가 쌍대 문제의 값의 집합의 하계라면 $\alpha \le \langle b, y \rangle$이고, $s = (-\langle b, w \rangle)^{-1}(\langle b, y \rangle - \alpha) + 1 > 0$에서 가능한 점 $y + sw$의 값이 $\alpha + \langle b, w \rangle < \alpha$이므로 모순이다. 따라서 아래로 유계가 아니다.

**(4)의 증명.** $x = \xi e_1$, $y = \eta e_1$로 쓰면 $Ax = a\xi e_1$, $A^T y = a\eta e_1$이다. (1)에 의해 두 문제가 각각 가능한지만 보면 된다.

- $(1, 1, 1)$: $\xi = 1$은 $\xi \le 1$, $\xi = 1$, $\xi \ge 0$을 모두 만족하고, $\eta = 1$은 $\eta = 1$, $\eta \ge 1$, $\eta \ge 0$을 모두 만족한다. 세 꼴에서 모두 (가)이다.
- $(0, 0, 1)$: 주어진 문제의 조건 $0 \le 0$, $0 = 0$은 참이므로 $\xi = 0$이 가능한 점이다. 쌍대 문제의 조건은 $0 = 1$이나 $0 \ge 1$을 품으므로 불가능하다. 세 꼴에서 모두 (나)이다.
- $(0, -1, 0)$: 주어진 문제의 조건은 $0 \le -1$이나 $0 = -1$을 품으므로 불가능하다. 쌍대 문제의 조건 $0 = 0$, $0 \ge 0$은 참이므로 $\eta = 0$이 가능한 점이다. 세 꼴에서 모두 (다)이다.
- $(0, -1, 1)$: 주어진 문제의 조건은 $0 \le -1$이나 $0 = -1$을, 쌍대 문제의 조건은 $0 = 1$이나 $0 \ge 1$을 품으므로 둘 다 불가능하다. 세 꼴에서 모두 (라)이다.
:::

## 예시와 반례

:::example[$A$의 성분이 $0$이 아닌데 둘 다 불가능한 문제]
조건 $x_1 - x_2 \le -1$, $-x_1 + x_2 \le -1$, $x \ge 0$에서 $x_1 + x_2$를 최대화하는 대칭 꼴의 문제를 봅시다. 두 부등식을 더하면 $0 \le -2$이므로 불가능합니다. 쌍대 문제의 조건은 $y_1 - y_2 \ge 1$, $-y_1 + y_2 \ge 1$, $y \ge 0$이고, 더하면 $0 \ge 2$이므로 역시 불가능합니다. (2)의 증거로는 $y = (1, 1)$과 $z = (1, 1)$이 있습니다. $A^T y = 0$, $\langle b, y \rangle = -2$이고 $Az = 0$, $\langle c, z \rangle = 2$입니다.
:::

:::example[목적함수만 바꾸면 경우가 달라지는 문제]
조건이 $-x_1 + x_2 \le 1$, $x \ge 0$인 대칭 꼴의 문제는 $c$가 무엇이든 가능합니다. $c = (1, 0)$이면 $z = (1, 0)$이 $Az = -e_1 \le 0$, $\langle c, z \rangle = 1$이므로 쌍대 문제가 불가능하고 (나)입니다. $c = (-1, 1)$이면 $y = e_1$이 쌍대 문제의 가능한 점이므로 (가)이고, $(0, 1)$에서 값이 $1$, 쌍대 문제에서도 값이 $1$입니다. 조건을 그대로 두고 목적함수만 바꾸면 (가)와 (나) 사이에서만 달라질 수 있습니다. 주어진 문제가 가능한지는 $c$와 관계없기 때문입니다.
:::

:::counterexample[$A = \begin{pmatrix} 0 \end{pmatrix}$, $b = -e_1$, $c = e_1$에서의 증거 $z = e_1$]
부등식 꼴에서 $Az = 0 \le 0$이고 $\langle c, z \rangle = 1 > 0$이므로 $z$는 쌍대 문제가 불가능하다는 증거입니다. 그러나 주어진 문제가 위로 유계가 아니라고 말할 수는 없습니다. 주어진 문제의 조건이 $0 \le -1$이라 가능한 점이 없고, 값의 집합은 공집합이라 위로 유계입니다. (3)의 (i)은 출발할 가능한 점 $x$가 있을 때만 쓸 수 있습니다.
:::

## 확인 질문

:::check[$b \ge 0$인 대칭 꼴의 문제에서는 네 경우 가운데 어느 것이 일어날 수 있습니까?]
$x = 0$이 가능한 점이므로 (가)와 (나)만 일어날 수 있습니다. 쌍대 문제가 가능하면 (가), 불가능하면 (나)입니다. 마찬가지로 $c \le 0$이면 $y = 0$이 쌍대 문제의 가능한 점이므로 (가)와 (다)만 일어날 수 있습니다. $b \ge 0$이고 $c \le 0$이면 $x = 0$과 $y = 0$이 모두 최적해입니다.
:::

:::check[쌍대 문제가 불가능하다는 것을 알 때 주어진 문제에 대해 무엇을 더 확인해야 합니까?]
가능한 점이 하나라도 있는지 확인해야 합니다. 있으면 (나)라서 위로 유계가 아니고, 없으면 (라)입니다. 어느 쪽이든 최적해는 없습니다.
:::
