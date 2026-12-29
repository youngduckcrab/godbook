---
title: 제약을 흔들 때의 값과 승수
title_en: The Value Function and Multipliers
aliases: [값 함수(볼록계획), 섭동 함수, 승수의 민감도 해석, 승수는 값 함수의 부분기울기, value function, perturbation function, sensitivity interpretation of multipliers]
kind: theorem
field: optimization
msc: ["90C25", "90C31", "49N15"]
level: undergrad
summary: "볼록계획 문제의 부등식 g(x) ≤ 0 을 g(x) ≤ u 로 바꿀 때 값의 하한이 u 에 따라 어떻게 변하는지를 값 함수로 적는다. 값 함수는 볼록이고 증가하지 않으며, 쌍대 틈 없이 쌍대 문제의 최적해가 되는 승수는 0 에서의 부분기울기의 부호를 바꾼 것이다. 0 이 값 함수의 정의역의 내부에 있다는 것은 슬레이터 점이 있다는 것과 같은 말이고, 그렇지 않을 때 일어나는 일을 예로 보인다."
requires: [set, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, maximum-of-finite-set, finite-sum-of-reals, square-root-exists, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, interior-and-closure, convex-set, convex-function, componentwise-order-on-rn, matrix-game, subgradient, existence-of-subgradients, directional-derivative-and-subgradients, lagrange-dual-problem, slater-condition-and-strong-duality]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "Definition 3.1, p.6; 3.3 Equality of values and supporting multipliers, Property 3.6 과 그 뒤의 두 문단, Property 3.7, p.7; 11.1 의 예, p.42; C Worked examples, Example C.7, p.54, Example C.9, pp.54–55"
    checked: original
    note: "출처는 임의의 섭동의 값 함수에 ±∞ 를 허락하고 켤레함수로 적는다. 이 항목은 부등식의 오른쪽을 흔드는 경우만 다루고, 값 함수를 아래로 유계인 곳에서만 정한다. (4)는 Property 3.6 이고, 승수와 부분기울기의 부호가 반대라는 말과 미분가능하면 승수가 그래디언트의 부호를 바꾼 것이라는 말은 그 뒤의 문단에 있다. (5)의 공집합이 아닌 콤팩트 집합이라는 부분은 Property 3.7 의 첫 문장에 해당한다. (6)의 (ii)의 값 함수 −√u 와, 그것이 0 에서 부분기울기를 갖지 않는다는 것은 문제가 다른 Example C.7 에 있다. (6)의 (iii)은 p.42 의 문제와 같다. 반례 '볼록이 아닌 문제'처럼 볼록이 아닌 값 함수를 살피는 예는 정수 조건이 있는 Example C.9 이다. 이 항목의 증명은 출처의 것이 아니다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이다. 등식이 없는 볼록계획 문제를 하나 정한다. 곧 $K$는 $\mathbb{R}^n$의 공집합이 아닌 [[convex-set|볼록집합]]이고 $f, g_1, \dots, g_m : K \to \mathbb{R}$는 [[convex-function|볼록함수]]이며, 조건 $x \in K$, $g_i(x) \le 0$에서 $f(x)$를 최소화한다. 라그랑지언 $\Lambda(x, \lambda)$, 쌍대함수 $q : Q \to \mathbb{R}$와 쌍대 문제의 최적해는 [[lagrange-dual-problem|제약이 있는 최소화 문제와 라그랑주 쌍대]]의 것이고 $Q \subseteq \mathbb{R}^m$으로 본다. 슬레이터 점은 [[slater-condition-and-strong-duality|슬레이터 조건과 강 쌍대성]]의 것이다. $g(x) = (g_1(x), \dots, g_m(x)) \in \mathbb{R}^m$으로 쓰고, $\mathbb{R}^m$의 벡터 사이의 $\le$와 $<$는 [[componentwise-order-on-rn|성분별 순서]]이다. $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다.

**흔든 문제.** $u \in \mathbb{R}^m$에 대하여
$$
\begin{aligned}
P_u &= \{x \in K : g(x) \le u\}, \\
E_u &= \{f(x) : x \in P_u\}, \\
V &= \{u \in \mathbb{R}^m : P_u \ne \emptyset\}
\end{aligned}
$$
라 하자. $P_0$은 주어진 문제의 가능한 점 전체의 집합이고 $E_0$은 그 값의 집합이다.

**값 함수.** 모든 $u \in V$에서 $E_u$가 아래로 유계일 때
$$
v(u) = \inf E_u \quad (u \in V)
$$
로 정한 함수 $v : V \to \mathbb{R}$를 이 문제의 **값 함수**(value function)라 한다.

다음이 성립한다. (3)부터 (5)까지는 $Q \ne \emptyset$이라고 가정한다. (2)에 의해 이때 값 함수가 있다. $\partial v(u)$는 $v$의 $u$에서의 [[subgradient|부분기울기]] 전체의 집합이다.

1. (정의역) $V$는 공집합이 아닌 볼록집합이고, $u \in V$이고 $u \le u'$이면 $u' \in V$이다. $u \in \operatorname{Int} V$인 것은 정확히 $g(x) < u$인 $x \in K$가 있을 때이다. 특히 $0 \in \operatorname{Int} V$인 것은 정확히 주어진 문제에 슬레이터 점이 있을 때이다. $\operatorname{Int} V$는 공집합이 아니다.
2. (값 함수가 있을 조건) 다음 셋은 서로 같은 말이다.
   - (a) $Q \ne \emptyset$이다.
   - (b) 모든 $u \in V$에서 $E_u$는 아래로 유계이다.
   - (c) $E_u$가 아래로 유계인 $u \in \operatorname{Int} V$가 있다.

   따라서 $0 \in \operatorname{Int} V$이면 $E_0$이 아래로 유계라는 것만으로 값 함수가 있다. $0 \in V$이지만 $0 \notin \operatorname{Int} V$이면 그렇지 않을 수 있다((6)의 (i)).
3. (볼록이고 증가하지 않는다) $v$는 볼록함수이다. $u, u' \in V$이고 $u \le u'$이면 $v(u) \ge v(u')$이다. 모든 $\lambda \in Q$와 $u \in V$에서
   $$
   v(u) \ge q(\lambda) - \langle \lambda, u \rangle
   $$
   이다.
4. (승수와 부분기울기) $u_0 \in V$이고 $\lambda \in \mathbb{R}^m$이라 하자. $-\lambda \in \partial v(u_0)$인 것은 정확히 $\lambda \in Q$이고 $q(\lambda) - \langle \lambda, u_0 \rangle = v(u_0)$일 때이다. 특히 $0 \in V$이면
   $$
   \begin{aligned}
   &\{\lambda \in \mathbb{R}^m : -\lambda \in \partial v(0)\} \\
   &\quad = \{\lambda \in Q : q(\lambda) = v(0)\}
   \end{aligned}
   $$
   이다. 이 집합의 원소 $\lambda$는 쌍대 문제의 최적해이고, 모든 $u \in V$에서 $v(u) \ge v(0) - \langle \lambda, u \rangle$이다.
5. (슬레이터 점이 있을 때) $0 \in \operatorname{Int} V$이고 $D$가 쌍대 문제의 최적해 전체의 집합이라 하자. $D = \{\lambda : -\lambda \in \partial v(0)\}$이고 $D$는 공집합이 아닌 콤팩트 볼록집합이다. 모든 $h \in \mathbb{R}^m$에서 $v$의 $0$에서의 $h$ 쪽 [[directional-derivative-and-subgradients|한쪽 방향 미분계수]]는
   $$
   \begin{aligned}
   &v'(0; h) \\
   &\quad = \max\{-\langle \lambda, h \rangle : \lambda \in D\}
   \end{aligned}
   $$
   이다. $v$가 $0$에서 미분가능한 것은 정확히 $D$의 원소가 하나일 때이고, 이때 그 원소는 $-\operatorname{grad} v(0)$이다.
6. ($0$이 $V$의 가장자리에 있을 때) $Q \ne \emptyset$이고 $0 \in V$이며 $0 \notin \operatorname{Int} V$이면 $\{\lambda \in Q : q(\lambda) = v(0)\}$은 공집합이거나 유계가 아니다. 다음에서 $m = 1$이고 $0$은 $V$의 원소이지만 내부의 점이 아니다. $\mathbb{R}$의 원소 $x$는 $xe_1 \in \mathbb{R}^1$로 본다.
   - (i) $K = \{x \in \mathbb{R}^2 : x \ge 0\}$, $f(x) = -\sqrt{x_1x_2}$, $g_1(x) = x_1$이면 $E_0 = \{0\}$이지만, $u > 0$인 모든 $u$에서 $E_u$는 아래로 유계가 아니고 $Q = \emptyset$이다.
   - (ii) $K = \mathbb{R}$, $f(x) = x$, $g_1(x) = x^2$이면 $V = \{u \in \mathbb{R} : u \ge 0\}$이고 $v(u) = -\sqrt{u}$이며 $\partial v(0) = \emptyset$이다.
   - (iii) $K = \mathbb{R}$, $f(x) = g_1(x) = x^2$이면 $V = \{u \in \mathbb{R} : u \ge 0\}$이고 $v$의 값은 모두 $0$이며 $\{\lambda \in Q : q(\lambda) = v(0)\} = \{\lambda \in \mathbb{R} : \lambda \ge 0\}$이다.
   - (iv) $K = \{x \in \mathbb{R}^2 : x \ge 0\}$, $f(x) = \exp(-\sqrt{x_1x_2})$, $g_1(x) = x_1$이면 $V = \{u \in \mathbb{R} : u \ge 0\}$이고 $v(0) = 1$이며 $u > 0$이면 $v(u) = 0$이다. $\partial v(0) = \emptyset$이다.
:::

:::english
$n$, $m$ are natural numbers. Fix a convex program without equalities. That is, $K$ is a nonempty convex subset of $\mathbb{R}^n$, $f, g_1, \dots, g_m : K \to \mathbb{R}$ are convex functions, and we minimize $f(x)$ subject to $x \in K$, $g_i(x) \le 0$. The Lagrangian $\Lambda(x, \lambda)$, the dual function $q : Q \to \mathbb{R}$ and the optimal solutions of the dual problem are those of the entry on constrained minimization and the Lagrange dual, and we regard $Q \subseteq \mathbb{R}^m$. Slater points are those of the entry on Slater's condition and strong duality. We write $g(x) = (g_1(x), \dots, g_m(x)) \in \mathbb{R}^m$, and $\le$ and $<$ between vectors of $\mathbb{R}^m$ are the componentwise order. $\mathbb{R}^m$ carries the standard inner product and the euclidean metric.

**The perturbed problems.** For $u \in \mathbb{R}^m$ let
$$
\begin{aligned}
P_u &= \{x \in K : g(x) \le u\}, \\
E_u &= \{f(x) : x \in P_u\}, \\
V &= \{u \in \mathbb{R}^m : P_u \ne \emptyset\}.
\end{aligned}
$$
$P_0$ is the set of all feasible points of the given problem and $E_0$ is its set of values.

**The value function.** If $E_u$ is bounded below for all $u \in V$, the function $v : V \to \mathbb{R}$ defined by
$$
v(u) = \inf E_u \quad (u \in V)
$$
is called the **value function** of this problem.

The following hold. In (3) to (5) we assume $Q \ne \emptyset$. By (2) the value function then exists. $\partial v(u)$ is the set of all subgradients of $v$ at $u$.

1. (The domain) $V$ is a nonempty convex set, and if $u \in V$ and $u \le u'$ then $u' \in V$. We have $u \in \operatorname{Int} V$ exactly when there is $x \in K$ with $g(x) < u$. In particular $0 \in \operatorname{Int} V$ exactly when the given problem has a Slater point. $\operatorname{Int} V$ is nonempty.
2. (When the value function exists) The following three are equivalent.
   - (a) $Q \ne \emptyset$.
   - (b) $E_u$ is bounded below for all $u \in V$.
   - (c) There is $u \in \operatorname{Int} V$ for which $E_u$ is bounded below.

   Hence, if $0 \in \operatorname{Int} V$, the value function exists as soon as $E_0$ is bounded below. If $0 \in V$ but $0 \notin \operatorname{Int} V$, this may fail ((i) of (6)).
3. (Convex and nonincreasing) $v$ is a convex function. If $u, u' \in V$ and $u \le u'$, then $v(u) \ge v(u')$. For all $\lambda \in Q$ and $u \in V$,
   $$
   v(u) \ge q(\lambda) - \langle \lambda, u \rangle.
   $$
4. (Multipliers and subgradients) Let $u_0 \in V$ and $\lambda \in \mathbb{R}^m$. Then $-\lambda \in \partial v(u_0)$ exactly when $\lambda \in Q$ and $q(\lambda) - \langle \lambda, u_0 \rangle = v(u_0)$. In particular, if $0 \in V$ then
   $$
   \begin{aligned}
   &\{\lambda \in \mathbb{R}^m : -\lambda \in \partial v(0)\} \\
   &\quad = \{\lambda \in Q : q(\lambda) = v(0)\}.
   \end{aligned}
   $$
   Every element $\lambda$ of this set is an optimal solution of the dual problem, and $v(u) \ge v(0) - \langle \lambda, u \rangle$ for all $u \in V$.
5. (With a Slater point) Let $0 \in \operatorname{Int} V$ and let $D$ be the set of all optimal solutions of the dual problem. Then $D = \{\lambda : -\lambda \in \partial v(0)\}$, and $D$ is a nonempty compact convex set. For every $h \in \mathbb{R}^m$ the one-sided directional derivative of $v$ at $0$ in the direction $h$ is
   $$
   \begin{aligned}
   &v'(0; h) \\
   &\quad = \max\{-\langle \lambda, h \rangle : \lambda \in D\}.
   \end{aligned}
   $$
   $v$ is differentiable at $0$ exactly when $D$ has one element, and then that element is $-\operatorname{grad} v(0)$.
6. ($0$ on the edge of $V$) If $Q \ne \emptyset$, $0 \in V$ and $0 \notin \operatorname{Int} V$, then $\{\lambda \in Q : q(\lambda) = v(0)\}$ is empty or unbounded. In the following $m = 1$, and $0$ is an element of $V$ but not an interior point. An element $x$ of $\mathbb{R}$ is regarded as $xe_1 \in \mathbb{R}^1$.
   - (i) If $K = \{x \in \mathbb{R}^2 : x \ge 0\}$, $f(x) = -\sqrt{x_1x_2}$ and $g_1(x) = x_1$, then $E_0 = \{0\}$, but $E_u$ is not bounded below for any $u > 0$, and $Q = \emptyset$.
   - (ii) If $K = \mathbb{R}$, $f(x) = x$ and $g_1(x) = x^2$, then $V = \{u \in \mathbb{R} : u \ge 0\}$, $v(u) = -\sqrt{u}$ and $\partial v(0) = \emptyset$.
   - (iii) If $K = \mathbb{R}$ and $f(x) = g_1(x) = x^2$, then $V = \{u \in \mathbb{R} : u \ge 0\}$, all values of $v$ are $0$, and $\{\lambda \in Q : q(\lambda) = v(0)\} = \{\lambda \in \mathbb{R} : \lambda \ge 0\}$.
   - (iv) If $K = \{x \in \mathbb{R}^2 : x \ge 0\}$, $f(x) = \exp(-\sqrt{x_1x_2})$ and $g_1(x) = x_1$, then $V = \{u \in \mathbb{R} : u \ge 0\}$, $v(0) = 1$, and $v(u) = 0$ for $u > 0$. Here $\partial v(0) = \emptyset$.
:::

## 직관

공장에서 원료를 $0$만큼 더 쓸 수 있다가 $u_i$만큼 더 쓸 수 있게 되면 비용이 얼마나 줄까요? 값 함수 $v(u)$는 허용량을 $u$만큼 늘렸을 때의 가장 싼 비용입니다. 허용량을 늘리면 고를 수 있는 것이 많아지므로 비용은 늘지 않습니다. 볼록이라는 것은 늘린 효과가 갈수록 작아진다는 뜻입니다. 처음 한 통의 원료는 비용을 많이 줄이지만 열 번째 통은 그보다 더 줄이지는 못합니다.

승수 $\lambda_i$는 $i$번째 원료의 값입니다. (4)의 부등식 $v(u) \ge v(0) - \langle \lambda, u \rangle$은 허용량을 $u$만큼 늘려서 아끼는 비용이 $\langle \lambda, u \rangle$를 넘지 못한다고 말합니다. $v$가 $0$에서 미분가능하면 조금 늘릴 때 아끼는 비용은 거의 정확히 $\langle \lambda, u \rangle$입니다. 그러니 원료를 한 통에 $\lambda_i$보다 비싸게 사는 것은 손해입니다.

승수가 여럿이면 $v$의 그래프는 $0$에서 꺾여 있습니다. 늘릴 때의 값과 줄일 때의 값이 달라서 어느 하나로 말할 수 없습니다. (5)의 식은 방향마다 어느 승수가 그 방향의 변화를 정하는지 알려 줍니다.

슬레이터 점이 없으면 $0$은 $V$의 가장자리에 있습니다. 허용량을 아주 조금만 줄여도 가능한 점이 없어지는 방향이 있다는 뜻입니다. 이때 $v$의 그래프는 $0$에서 똑바로 서서 떨어지거나((6)의 (ii)) 뛰어내릴 수 있고((iv)), 그러면 받쳐 줄 직선이 없어서 승수도 없습니다.

## 증명

:::idea
$x \in K$이면 $g(x) \in V$이고 $v(g(x)) \le f(x)$이다. 그래서 $v$를 아래에서 받치는 아핀 함수에 $u = g(x)$를 넣으면 라그랑지언의 하계가 나온다. 거꾸로 쌍대함수의 값은 모든 흔든 문제에 약 쌍대성을 준다. 흔든 문제의 쌍대함수는 $q$에서 $\langle \lambda, u \rangle$를 뺀 것이다.
:::

:::hint
부분기울기의 부호는 $v$가 증가하지 않는다는 것에서 나옵니다. $u_0$과 $u_0 + e_i$에서의 값을 비교해 봅시다.
:::

:::proof
**흔든 문제의 라그랑지언.** $u \in \mathbb{R}^m$일 때 $g_i$를 볼록함수 $g_i - u_i$로 바꾼 볼록계획 문제를 (P$_u$)라 하자. 가능한 점 전체의 집합은 $P_u$, 값의 집합은 $E_u$이다. 그 라그랑지언은 $\Lambda(x, \lambda) - \langle \lambda, u \rangle$이므로, 쌍대함수의 정의역은 $Q$이고 $\lambda \in Q$에서의 값은 $q(\lambda) - \langle \lambda, u \rangle$이다. (P$_u$)에 슬레이터 점이 있는 것은 정확히 $g(x) < u$인 $x \in K$가 있을 때이다.

**(1).** $x \in K$이면 $g(x) \in V$이므로 $V \ne \emptyset$이다. $u \le u'$이면 $P_u \subseteq P_{u'}$이므로 둘째 말도 성립한다. $u, u' \in V$이고 $x \in P_u$, $x' \in P_{u'}$, $0 \le t \le 1$이면 $x'' = (1 - t)x + tx' \in K$이고 $g_i$가 볼록이므로
$$
\begin{aligned}
g(x'') &\le (1 - t)g(x) + tg(x') \\
&\le (1 - t)u + tu'
\end{aligned}
$$
이다. 곧 $x'' \in P_{(1 - t)u + tu'}$이다. 이것을 (가)라 하자. 따라서 $V$는 볼록이다.

$g(x) < u$인 $x \in K$가 있으면 $\delta = \min\{u_1 - g_1(x), \dots, u_m - g_m(x)\} > 0$이다. $\lVert u' - u \rVert < \delta$이면 모든 $i$에서 $|u_i' - u_i| < \delta$이므로 $g(x) < u'$이고 $u' \in V$이다. 따라서 $u \in \operatorname{Int} V$이다. 거꾸로 $u \in \operatorname{Int} V$이면 $u - s\mathbf{1}_m \in V$인 $s > 0$이 있고($\mathbf{1}_m$은 [[matrix-game|행렬 게임]]의 모든 성분이 $1$인 벡터이다), $x \in P_{u - s\mathbf{1}_m}$은 $g(x) < u$를 만족한다. $x \in K$를 하나 잡으면 $g(x) + \mathbf{1}_m \in \operatorname{Int} V$이다.

**(2).** (a)이면 (b)이다. $\lambda \in Q$이고 $u \in V$이면 (P$_u$)의 약 쌍대성(라그랑주 쌍대 항목의 (2)의 (i))에 의해 $E_u$는 아래로 유계이고 $q(\lambda) - \langle \lambda, u \rangle$는 $E_u$의 하계이다. (b)이면 (c)인 것은 $\operatorname{Int} V \ne \emptyset$이기 때문이다. (c)이면 (a)이다. $u \in \operatorname{Int} V$이면 (1)에 의해 (P$_u$)에 슬레이터 점이 있으므로, 슬레이터 조건과 강 쌍대성 항목의 (1)에 의해 (P$_u$)의 쌍대함수의 정의역 $Q$는 공집합이 아니다.

**(3).** $u, u' \in V$이고 $x \in P_u$, $x' \in P_{u'}$, $0 \le t \le 1$이면 (가)에 의해
$$
\begin{aligned}
&v((1 - t)u + tu') \le f(x'') \\
&\quad \le (1 - t)f(x) + tf(x')
\end{aligned}
$$
이다. $f(x)$를 $v(u)$에, $f(x')$을 $v(u')$에 얼마든지 가깝게 잡을 수 있으므로 $v$는 볼록이다. $u \le u'$이면 $E_u \subseteq E_{u'}$이므로 $v(u') \le v(u)$이다. 마지막 부등식은 (2)의 증명에서 보였다.

**(4).** $\lambda \in Q$이고 $q(\lambda) = v(u_0) + \langle \lambda, u_0 \rangle$이면 (3)에 의해 모든 $u \in V$에서
$$
\begin{aligned}
v(u) &\ge q(\lambda) - \langle \lambda, u \rangle \\
&= v(u_0) + \langle -\lambda, u - u_0 \rangle
\end{aligned}
$$
이므로 $-\lambda \in \partial v(u_0)$이다.

거꾸로 $-\lambda \in \partial v(u_0)$이라 하자. $u_0 + e_i \in V$이고 (3)에 의해
$$
\begin{aligned}
v(u_0) &\ge v(u_0 + e_i) \\
&\ge v(u_0) - \lambda_i
\end{aligned}
$$
이므로 $\lambda_i \ge 0$이다. $x \in K$이면 $x \in P_{g(x)}$이므로 $f(x) \ge v(g(x))$이고
$$
\begin{aligned}
\Lambda(x, \lambda) &= f(x) + \langle \lambda, g(x) \rangle \\
&\ge v(g(x)) + \langle \lambda, g(x) \rangle \\
&\ge v(u_0) + \langle \lambda, u_0 \rangle
\end{aligned}
$$
이다. 따라서 $\lambda \in Q$이고 $q(\lambda) \ge v(u_0) + \langle \lambda, u_0 \rangle$이다. 거꾸로 된 부등식은 (3)에서 $u = u_0$으로 둔 것이다.

$u_0 = 0$으로 두면 집합의 등식이 나온다. $q(\lambda) = v(0) = \inf E_0$이면 약 쌍대성에 의해 $q(\lambda)$는 $q$의 최댓값이다. 마지막 부등식은 부분기울기의 정의이다.

**(5).** (1)에 의해 슬레이터 점이 있고 (2)에 의해 $E_0$은 아래로 유계이므로, 슬레이터 조건과 강 쌍대성 항목의 (1)에 의해 쌍대 문제의 최적값은 $v(0)$이다. 따라서 $D = \{\lambda \in Q : q(\lambda) = v(0)\}$이고 (4)에 의해 이것은 $-\lambda \in \partial v(0)$인 $\lambda$ 전체이다. 그 항목의 (2)에 의해 $D$는 공집합이 아닌 콤팩트 볼록집합이다. 한쪽 방향 미분계수 항목의 (4)를 $v$와 $0 \in \operatorname{Int} V$에 쓰고 $z = -\lambda$로 두면 $v'(0; h)$의 식이 나온다. 같은 항목의 (6)에 의해 $v$가 $0$에서 미분가능한 것은 정확히 $\partial v(0)$의 원소가 하나일 때이고, 이때 그 원소는 $\operatorname{grad} v(0)$이다.

**(6).** [[existence-of-subgradients|부분기울기의 존재와 크기]]의 (5)의 (ii)에 의해 $\partial v(0)$은 공집합이거나 유계가 아니다. (4)에 의해 $\{\lambda \in Q : q(\lambda) = v(0)\}$은 그 원소의 부호를 바꾼 것 전체이다. 네 예에서 모든 $x \in K$에서 $g_1(x) \ge 0$이고 $g_1(x) = 0$인 $x \in K$가 있으므로, $V = \{u \in \mathbb{R} : u \ge 0\}$이고 $0$은 내부의 점이 아니다.

(i) $f$가 볼록이라는 것은 슬레이터 조건과 강 쌍대성 항목의 (3)의 (ii)의 증명에 있다. $x_1 = 0$이면 $f(x) = 0$이므로 $E_0 = \{0\}$이다. $u > 0$이면 $x = (u, s)$($s \ge 0$)에서의 값 $-\sqrt{us}$가 얼마든지 작아진다. (2)에 의해 $Q = \emptyset$이다.

(ii) $u \ge 0$이면 $P_u$는 $-\sqrt{u} \le x \le \sqrt{u}$인 $x$ 전체이므로 $v(u) = -\sqrt{u}$이다. 부분기울기 항목의 (7)의 (ii)에 의해 $\partial v(0) = \emptyset$이다. 이때 $Q \ne \emptyset$이라는 것은 모든 $E_u$가 아래로 유계라는 것과 (2)에서 나온다.

(iii) 모든 $u \ge 0$에서 $0 \in P_u$이므로 $v(u) = 0$이다. $\partial v(0)$은 모든 $u \ge 0$에서 $0 \ge zu$인 $z$ 전체, 곧 $z \le 0$인 $z$ 전체이다.

(iv) $f$가 볼록이고 $v(0) = 1$이라는 것은 (i)에서 인용한 곳에 있다. $f$의 값은 양수이고, $u > 0$이면 $x = (u, s)$에서의 값 $\exp(-\sqrt{us})$가 $s$를 크게 할 때 $0$에 얼마든지 가까워지므로 $v(u) = 0$이다. $z \in \partial v(0)$이면 모든 $u > 0$에서 $0 \ge 1 + zu$이어야 하지만, $u$를 작게 하면 $zu > -1$이 되어 모순이다. 따라서 $\partial v(0) = \emptyset$이다.
:::

## 예시와 반례

:::example[값 함수를 끝까지 계산하기]
$K = \mathbb{R}$, $f(x) = x^2$, $g_1(x) = 1 - x$이면 $P_u$는 $x \ge 1 - u$인 $x$ 전체이고 $V = \mathbb{R}$입니다. $u \le 1$이면 $v(u) = (1 - u)^2$이고 $u > 1$이면 $v(u) = 0$입니다. $v'(0) = -2$이므로 쌍대 문제의 최적해는 $\lambda_1 = 2$ 하나입니다. $u = \tfrac{1}{10}$이면 $v(u) = \tfrac{81}{100}$이고, (4)의 어림은 $1 - \tfrac{2}{10} = \tfrac{80}{100}$입니다. 어림은 늘 $v(u)$ 이하입니다.
:::

:::example[꺾인 값 함수]
$K = \mathbb{R}$, $f(x) = -x$, $g_1(x) = g_2(x) = x$이면 $V = \mathbb{R}^2$이고 $v(u) = \max\{-u_1, -u_2\}$입니다. 쌍대 문제의 최적해 전체의 집합 $D$는 $\lambda \ge 0$이고 $\lambda_1 + \lambda_2 = 1$인 $\lambda$ 전체입니다. 첫째 제약만 늦추면 $v'(0; e_1) = \max\{-\lambda_1 : \lambda \in D\} = 0$이어서 얻는 것이 없습니다. 첫째 제약만 조이면 $v'(0; -e_1) = \max\{\lambda_1 : \lambda \in D\} = 1$이어서 비용이 그만큼 늡니다. 늦출 때와 조일 때를 정하는 승수가 다릅니다.
:::

:::counterexample[볼록이 아닌 문제]
$K = \{0, 1\}$, $f(x) = -x$, $g_1(x) = x - \tfrac{1}{2}$이면 $V$는 $u \ge -\tfrac{1}{2}$인 $u$ 전체입니다. $-\tfrac{1}{2} \le u < \tfrac{1}{2}$이면 $v(u) = 0$이고 $u \ge \tfrac{1}{2}$이면 $v(u) = -1$입니다. $v$는 볼록이 아닙니다. 모든 $u \in V$에서 $v(u) \ge v(0) - \lambda_1u$인 $\lambda_1$은 없습니다. $u = -\tfrac{1}{2}$에서 $\lambda_1 \le 0$이어야 하고 $u = \tfrac{1}{2}$에서 $\lambda_1 \ge 2$이어야 하기 때문입니다. $0$은 $V$의 내부에 있지만 쌍대 틈은 $\tfrac{1}{2}$입니다.
:::

## 확인 질문

:::check[값이 $0$인 승수]
$0 \in V$이고 $q(\lambda) = v(0)$인 $\lambda \in Q$ 가운데 $\lambda_i = 0$인 것이 있다고 합시다. $i$번째 제약만 $g_i(x) \le s$($s > 0$)로 늦추면 값의 하한은 얼마나 줍니까?

---

전혀 줄지 않습니다. (4)에 의해 $v(se_i) \ge v(0) - s\lambda_i = v(0)$이고, (3)에 의해 $v(se_i) \le v(0)$입니다. $s$가 아무리 커도 그렇습니다.
:::

:::check[어림의 방향]
$v$가 $0$에서 미분가능하고 $\lambda = -\operatorname{grad} v(0)$이라 합시다. 제약을 $u \in V$만큼 조일 때($u \le 0$) 늘어나는 비용은 $-\langle \lambda, u \rangle$보다 클 수 있습니까, 작을 수 있습니까?

---

(4)에 의해 $v(u) - v(0) \ge -\langle \lambda, u \rangle$이므로 작을 수는 없습니다. 클 수는 있습니다. 첫 예시에서 $u = -1$이면 $v(-1) - v(0) = 4 - 1 = 3$이고 $-\lambda_1u = 2$입니다.
:::
