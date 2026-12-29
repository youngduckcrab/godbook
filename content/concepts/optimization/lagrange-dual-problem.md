---
title: 제약이 있는 최소화 문제와 라그랑주 쌍대
title_en: Constrained Minimization and the Lagrange Dual Problem
aliases: [볼록계획 문제, 볼록계획법, 라그랑지언(최적화), 쌍대함수, 라그랑주 쌍대 문제, 라그랑주 약 쌍대성, convex program, convex programming, Lagrangian, dual function, Lagrange dual problem, weak duality, duality gap]
kind: definition
field: optimization
msc: ["90C25", "90C46", "49N15"]
level: undergrad
summary: "부등식과 일차등식으로 제약한 최소화 문제에서, 제약마다 승수를 곱해 목적함수에 더한 라그랑지언과 그 하한인 쌍대함수를 정의한다. 쌍대함수는 하한이 있는 승수에서만 정하고 늘 오목이다. 쌍대함수의 값은 가능한 점에서의 목적함수의 값을 넘지 못하고(약 쌍대성), 둘이 같으면 양쪽 모두 최적해이다. 선형계획 문제의 세 꼴에서는 이미 아는 쌍대 문제가 나온다."
requires: [set, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, finite-sum-of-reals, matrix, transpose, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, convex-set, convex-function, componentwise-order-on-rn, polyhedron, linear-program, dual-linear-program, epigraph-and-closed-convex-function, minimizers-of-closed-convex-functions]
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "4.1 Dualizing selected constraints, Property 4.1, Definition 4.2, Property 4.3, p.8; 4.2 Weak duality and saddle points, Property 4.6 과 Property 4.7, p.9; 6.1 Linear programming duality, Definition 6.1 p.17 과 (17) p.18; C Worked examples, Example C.9, pp.54–55"
    checked: original
    note: "출처는 어떤 조건을 승수로 옮기고 어떤 조건을 집합 X 에 남길지를 고르는 데서 시작한다. Definition 4.2 가 쌍대함수와 두 문제의 정의이고, 값으로 ±∞ 를 허락한다. 이 항목은 하한이 있는 승수의 쌍에서만 쌍대함수를 정한다. 등식을 일차식으로 제한한 것도 다르다(출처는 4.3절에서 그렇게 한다). (2)는 Property 4.6 과 Property 4.7 이고, (3)의 앞부분은 Property 4.3 과 이어진다. (5)의 (i)은 Property 4.7 뒤의 문단에 있는 문제 그대로이다. 쌍대함수가 아핀 함수들의 하한이어서 오목이라는 말은 p.9 첫머리에 있다. (3)의 어림과 예시 '최적값을 모르고 하는 어림'은 Property 4.6 의 끝에서 쌍대함수의 값으로 가능한 점의 오차를 누르는 것과 겹치고, 반례 '부등식의 승수가 음수이면'은 Property 4.1 이 승수에 요구하는 부호에 관한 것이다. (4)는 6.1절의 선형계획의 쌍대와, (5)의 (ii)는 정수 조건을 집합에 남겨 최적값 1 과 라그랑주 하한 1/2 을 견주는 Example C.9 와 겹친다. 이 항목의 증명은 출처의 것이 아니다."
  - ref: optlib-lean
    loc: "Optlib/Optimality/Weak_Duality.lean:20–29, 130–151"
    checked: original
    note: "출처의 weak_duality 는 쌍대함수의 값이 주어진 문제의 하한 이하라는 진술이고, 볼록이라는 가정이 없다. 쌍대함수(dual_objective, 20–22줄)는 확장된 실수값이고, 쌍대 문제(dual_problem, 24–29줄)의 정의역은 그 값이 −∞ 가 아닌 승수 전체이며, 부등식의 승수가 0 이상이라는 것은 제약으로 따로 적는다. 이 항목의 Q 는 두 조건을 모두 만족하는 승수의 쌍 전체이다. 출처는 부등식 제약을 0 이상으로 적고 승수를 곱한 항을 목적함수에서 뺀다(Constrained_Problem.lean:65–67, 139–142)."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $m \ge 0$, $l \ge 0$은 정수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 볼록집합과 볼록함수, 오목함수, 아핀 함수는 [[convex-set|볼록집합]]과 [[convex-function|볼록함수]]의 것이고, 하한과 상한은 [[upper-bound-and-supremum|상계와 상한 항목]]의 것이다.

**문제.** $K$는 $\mathbb{R}^n$의 공집합이 아닌 부분집합이고, $f$와 $g_1, \dots, g_m$은 $K$에서 $\mathbb{R}$로의 함수이며, $a_1, \dots, a_l \in \mathbb{R}^n$이고 $b_1, \dots, b_l$은 실수이다. $m = 0$이면 $g_i$가 없고 $l = 0$이면 $a_j$와 $b_j$가 없다.
$$
\begin{aligned}
&\text{최소화} && f(x) \\
&\text{조건} && x \in K, \\
& && g_i(x) \le 0 \ (1 \le i \le m), \\
& && \langle a_j, x \rangle = b_j \ (1 \le j \le l)
\end{aligned}
$$
을 이 자료의 **제약이 있는 최소화 문제**(constrained minimization problem)라 한다. $K$가 볼록집합이고 $f$, $g_1, \dots, g_m$이 모두 볼록함수이면 **볼록계획 문제**(convex program)라 한다. $l \ge 1$이고 $A$가 $j$번째 행이 $a_j$인 $l \times n$ [[matrix|행렬]]이면 등식 조건은 $Ax = b$이다.

조건을 모두 만족하는 $x$를 **가능한 점**, 그 전체의 집합을 $P$, $E = \{f(x) : x \in P\}$를 **값의 집합**이라 한다. 가능한 점 $x$가 **최적해**인 것은 정확히 $f(x) = \min E$일 때이고, 이때 $f(x)$를 **최적값**이라 한다. 최적해가 없으면 최적값을 정하지 않는다. $P \ne \emptyset$이고 $E$가 아래로 유계이면 $\inf E$를 **값의 하한**이라 한다. $m = l = 0$이면 $P = K$이고 최적해는 $f$의 [[minimizers-of-closed-convex-functions|최소점]]이다.

**라그랑지언.** 실수의 열 $\lambda = (\lambda_1, \dots, \lambda_m)$과 $\kappa = (\kappa_1, \dots, \kappa_l)$의 순서쌍 $(\lambda, \kappa)$ 가운데 모든 $i$에서 $\lambda_i \ge 0$인 것을 이 문제의 **승수의 쌍**이라 한다. $m = 0$이면 $\lambda$는, $l = 0$이면 $\kappa$는 빈 열이다. $\lambda_i \ge 0$이라는 조건을 $\lambda \ge 0$으로 쓴다. $x \in K$와 승수의 쌍 $(\lambda, \kappa)$에 대하여
$$
\begin{aligned}
&\Lambda(x, \lambda, \kappa) = f(x) + \sum_{i=1}^{m} \lambda_i g_i(x) \\
&\quad + \sum_{j=1}^{l} \kappa_j(\langle a_j, x \rangle - b_j)
\end{aligned}
$$
로 정한 함수 $\Lambda$를 이 문제의 **라그랑지언**(Lagrangian)이라 한다. 변분법 입문 강의에서 적분하는 함수를 라그랑지언이라 하는 것과는 다른 말이다.

**쌍대함수와 쌍대 문제.** 집합 $\{\Lambda(x, \lambda, \kappa) : x \in K\}$가 아래로 유계인 승수의 쌍 $(\lambda, \kappa)$ 전체의 집합을 $Q$라 하고, $(\lambda, \kappa) \in Q$에서
$$
\begin{aligned}
&q(\lambda, \kappa) \\
&\quad = \inf\,\{\Lambda(x, \lambda, \kappa) : x \in K\}
\end{aligned}
$$
로 정한 함수 $q : Q \to \mathbb{R}$를 **쌍대함수**(dual function)라 한다. $Q$는 공집합일 수 있다. $(\lambda, \kappa) \in Q$ 가운데 $q(\lambda, \kappa)$가 가장 큰 것을 찾는 문제를 **라그랑주 쌍대 문제**(Lagrange dual problem)라 하고, $q(\lambda, \kappa)$가 $q$의 값 전체의 집합 $q(Q)$의 최댓값인 $(\lambda, \kappa) \in Q$를 그 **최적해**, 그 최댓값을 그 **최적값**이라 한다. $P \ne \emptyset$이고 $Q \ne \emptyset$이면 $\inf E - \sup q(Q)$를 **쌍대 틈**(duality gap)이라 한다. 이 수가 있고 $0$ 이상이라는 것은 아래 (2)에 있다.

다음이 성립한다. (4)를 빼면 $K$, $f$, $g_i$가 볼록이라고 가정하지 않는다.

1. (쌍대함수는 오목) $(\lambda, \kappa), (\lambda', \kappa') \in Q$이고 $0 \le t \le 1$이면 $(\lambda'', \kappa'') = ((1 - t)\lambda + t\lambda', (1 - t)\kappa + t\kappa')$도 $Q$의 원소이고
   $$
   \begin{aligned}
   &q(\lambda'', \kappa'') \\
   &\quad \ge (1 - t)q(\lambda, \kappa) + tq(\lambda', \kappa')
   \end{aligned}
   $$
   이다. $m + l \ge 1$이고 $Q \ne \emptyset$이라 하고, $(\lambda, \kappa)$를 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $\lambda \frown \kappa \in \mathbb{R}^{m+l}$로 보자($l = 0$이면 $\lambda$, $m = 0$이면 $\kappa$로 본다). 그러면 $Q$는 $\mathbb{R}^{m+l}$의 볼록집합이고 $-q$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이다.
2. (약 쌍대성) $x$가 가능한 점이고 $(\lambda, \kappa)$가 승수의 쌍이면 $\Lambda(x, \lambda, \kappa) \le f(x)$이고, $(\lambda, \kappa) \in Q$이면
   $$
   q(\lambda, \kappa) \le \Lambda(x, \lambda, \kappa) \le f(x)
   $$
   이다. 따라서 다음이 성립한다.
   - (i) $P \ne \emptyset$이고 $Q \ne \emptyset$이면 $E$는 아래로 유계이고 $q(Q)$는 위로 유계이며 $\sup q(Q) \le \inf E$이다.
   - (ii) $P \ne \emptyset$이고 $E$가 아래로 유계가 아니면 $Q = \emptyset$이다. $Q \ne \emptyset$이고 $q(Q)$가 위로 유계가 아니면 $P = \emptyset$이다.
   - (iii) $x \in P$이고 $(\lambda, \kappa) \in Q$이며 $f(x) = q(\lambda, \kappa)$이면, $x$는 주어진 문제의 최적해이고 $(\lambda, \kappa)$는 쌍대 문제의 최적해이며 두 최적값은 같다.
3. (라그랑지언의 최소점과 어림) $(\lambda, \kappa)$가 승수의 쌍이고 $x \in K$가 $K$에서 $\Lambda(\cdot, \lambda, \kappa)$의 최소점이면 $(\lambda, \kappa) \in Q$이고 $q(\lambda, \kappa) = \Lambda(x, \lambda, \kappa)$이다. 이때 $x$가 가능한 점이기도 하면
   $$
   \begin{aligned}
   &f(x) - q(\lambda, \kappa) \\
   &\quad = -\sum_{i=1}^{m} \lambda_i g_i(x)
   \end{aligned}
   $$
   이고 $0 \le f(x) - \inf E \le -\sum_{i=1}^{m} \lambda_i g_i(x)$이다.
4. (선형계획 문제) $N$이 자연수이고 $A$가 $i$번째 행이 $r_i$인 $N \times n$ 행렬, $b \in \mathbb{R}^N$, $c \in \mathbb{R}^n$이라 하자. [[linear-program|선형계획 문제]]의 최대화 문제를 $f(x) = -\langle c, x \rangle$의 최소화 문제로 고쳐 다음과 같이 적는다. 벡터 사이의 순서는 [[componentwise-order-on-rn|성분별 순서]]이다.
   - (i) (부등식 꼴) $K = \mathbb{R}^n$, $m = N$, $g_i(x) = \langle r_i, x \rangle - b_i$, $l = 0$이면 $Q = \{\lambda \in \mathbb{R}^N : \lambda \ge 0,\ A^T\lambda = c\}$이고 $q(\lambda) = -\langle b, \lambda \rangle$이다.
   - (ii) (대칭 꼴) $K = \{x \in \mathbb{R}^n : x \ge 0\}$이고 나머지가 (i)과 같으면 $Q = \{\lambda \in \mathbb{R}^N : \lambda \ge 0,\ A^T\lambda \ge c\}$이고 $q(\lambda) = -\langle b, \lambda \rangle$이다.
   - (iii) (등식 꼴) $K = \{x \in \mathbb{R}^n : x \ge 0\}$, $m = 0$, $l = N$, $a_j = r_j$이면 $Q = \{\kappa \in \mathbb{R}^N : A^T\kappa \ge c\}$이고 $q(\kappa) = -\langle b, \kappa \rangle$이다.

   곧 세 경우 모두 $Q$는 [[dual-linear-program|쌍대 문제]]의 가능한 점 전체이고 $q$는 그 목적함수의 부호를 바꾼 것이다. 라그랑주 쌍대 문제의 최적해는 그 쌍대 문제의 최적해와 같다.
5. (볼록이 아닌 문제의 틈)
   - (i) $K = \mathbb{R}$, $f(x) = -x^2$, $m = 0$이고 등식이 $x = 0$ 하나이면 최적값은 $0$이지만 $Q = \emptyset$이다. 여기서 실수 $x$는 $\mathbb{R}^1$의 원소 $xe_1$로 본다.
   - (ii) $K = \{0, 1\}$, $f(x) = -x$, $m = 1$, $g_1(x) = x - \tfrac{1}{2}$, $l = 0$이면 두 문제가 모두 최적해를 갖고, 최적값은 $0$과 $-\tfrac{1}{2}$이며, 쌍대 틈은 $\tfrac{1}{2}$이다.
:::

:::english
$n$ is a natural number and $m \ge 0$, $l \ge 0$ are integers. $\mathbb{R}^n$ carries the standard inner product and the euclidean metric. Convex sets, convex functions, concave functions and affine functions are as in the entries on convex sets and convex functions, and infima and suprema are as in the entry on upper bounds and suprema.

**The problem.** $K$ is a nonempty subset of $\mathbb{R}^n$, $f$ and $g_1, \dots, g_m$ are functions from $K$ to $\mathbb{R}$, $a_1, \dots, a_l \in \mathbb{R}^n$, and $b_1, \dots, b_l$ are real numbers. If $m = 0$ there are no $g_i$, and if $l = 0$ there are no $a_j$ and $b_j$. We call
$$
\begin{aligned}
&\text{minimize} && f(x) \\
&\text{subject to} && x \in K, \\
& && g_i(x) \le 0 \ (1 \le i \le m), \\
& && \langle a_j, x \rangle = b_j \ (1 \le j \le l)
\end{aligned}
$$
the **constrained minimization problem** with these data. It is called a **convex program** if $K$ is a convex set and $f$, $g_1, \dots, g_m$ are all convex functions. If $l \ge 1$ and $A$ is the $l \times n$ matrix whose $j$-th row is $a_j$, the equality conditions read $Ax = b$.

A point $x$ satisfying all conditions is called a **feasible point**, $P$ is the set of all feasible points, and $E = \{f(x) : x \in P\}$ is called the **set of values**. A feasible point $x$ is an **optimal solution** exactly when $f(x) = \min E$, and then $f(x)$ is called the **optimal value**. If there is no optimal solution, no optimal value is defined. If $P \ne \emptyset$ and $E$ is bounded below, $\inf E$ is called the **infimum of the values**. If $m = l = 0$, so that $P = K$, the optimal solutions are the minimizers of $f$.

**The Lagrangian.** Consider ordered pairs $(\lambda, \kappa)$ of sequences of real numbers $\lambda = (\lambda_1, \dots, \lambda_m)$ and $\kappa = (\kappa_1, \dots, \kappa_l)$. Those with $\lambda_i \ge 0$ for all $i$ are called the **pairs of multipliers** of this problem. If $m = 0$ then $\lambda$ is the empty sequence, and if $l = 0$ then $\kappa$ is the empty sequence. The condition $\lambda_i \ge 0$ for all $i$ is written $\lambda \ge 0$. The function $\Lambda$ defined for $x \in K$ and pairs of multipliers $(\lambda, \kappa)$ by
$$
\begin{aligned}
&\Lambda(x, \lambda, \kappa) = f(x) + \sum_{i=1}^{m} \lambda_i g_i(x) \\
&\quad + \sum_{j=1}^{l} \kappa_j(\langle a_j, x \rangle - b_j)
\end{aligned}
$$
is called the **Lagrangian** of this problem. This is different from the use of the word for the integrand in the course on the calculus of variations.

**The dual function and the dual problem.** Let $Q$ be the set of all pairs of multipliers $(\lambda, \kappa)$ for which the set $\{\Lambda(x, \lambda, \kappa) : x \in K\}$ is bounded below. The function $q : Q \to \mathbb{R}$ defined by
$$
\begin{aligned}
&q(\lambda, \kappa) \\
&\quad = \inf\,\{\Lambda(x, \lambda, \kappa) : x \in K\}
\end{aligned}
$$
is called the **dual function**. $Q$ may be empty. The problem of finding $(\lambda, \kappa) \in Q$ with the largest $q(\lambda, \kappa)$ is called the **Lagrange dual problem**. A pair $(\lambda, \kappa) \in Q$ for which $q(\lambda, \kappa)$ is the maximum of the set $q(Q)$ of all values of $q$ is an **optimal solution** of it, and that maximum is its **optimal value**. If $P \ne \emptyset$ and $Q \ne \emptyset$, the number $\inf E - \sup q(Q)$ is called the **duality gap**. That this number exists and is at least $0$ is part of (2) below.

The following hold. Except in (4), $K$, $f$ and $g_i$ are not assumed to be convex.

1. (The dual function is concave) If $(\lambda, \kappa), (\lambda', \kappa') \in Q$ and $0 \le t \le 1$, then $(\lambda'', \kappa'') = ((1 - t)\lambda + t\lambda', (1 - t)\kappa + t\kappa')$ is also in $Q$ and
   $$
   \begin{aligned}
   &q(\lambda'', \kappa'') \\
   &\quad \ge (1 - t)q(\lambda, \kappa) + tq(\lambda', \kappa').
   \end{aligned}
   $$
   Let $m + l \ge 1$ and $Q \ne \emptyset$, and regard $(\lambda, \kappa)$ as the concatenated vector $\lambda \frown \kappa \in \mathbb{R}^{m+l}$ (as $\lambda$ if $l = 0$ and as $\kappa$ if $m = 0$). Then $Q$ is a convex subset of $\mathbb{R}^{m+l}$ and $-q$ is a closed convex function.
2. (Weak duality) If $x$ is a feasible point and $(\lambda, \kappa)$ is a pair of multipliers, then $\Lambda(x, \lambda, \kappa) \le f(x)$, and if $(\lambda, \kappa) \in Q$ then
   $$
   q(\lambda, \kappa) \le \Lambda(x, \lambda, \kappa) \le f(x).
   $$
   Hence the following hold.
   - (i) If $P \ne \emptyset$ and $Q \ne \emptyset$, then $E$ is bounded below, $q(Q)$ is bounded above and $\sup q(Q) \le \inf E$.
   - (ii) If $P \ne \emptyset$ and $E$ is not bounded below, then $Q = \emptyset$. If $Q \ne \emptyset$ and $q(Q)$ is not bounded above, then $P = \emptyset$.
   - (iii) If $x \in P$, $(\lambda, \kappa) \in Q$ and $f(x) = q(\lambda, \kappa)$, then $x$ is an optimal solution of the given problem, $(\lambda, \kappa)$ is an optimal solution of the dual problem, and the two optimal values are equal.
3. (Minimizers of the Lagrangian and an estimate) If $(\lambda, \kappa)$ is a pair of multipliers and $x \in K$ is a minimizer of $\Lambda(\cdot, \lambda, \kappa)$ on $K$, then $(\lambda, \kappa) \in Q$ and $q(\lambda, \kappa) = \Lambda(x, \lambda, \kappa)$. If in addition $x$ is a feasible point, then
   $$
   \begin{aligned}
   &f(x) - q(\lambda, \kappa) \\
   &\quad = -\sum_{i=1}^{m} \lambda_i g_i(x)
   \end{aligned}
   $$
   and $0 \le f(x) - \inf E \le -\sum_{i=1}^{m} \lambda_i g_i(x)$.
4. (Linear programs) Let $N$ be a natural number, $A$ an $N \times n$ matrix with $i$-th row $r_i$, $b \in \mathbb{R}^N$ and $c \in \mathbb{R}^n$. Rewrite the maximization problem of a linear program as the minimization of $f(x) = -\langle c, x \rangle$, in the following ways. The order between vectors is the componentwise order.
   - (i) (Inequality form) If $K = \mathbb{R}^n$, $m = N$, $g_i(x) = \langle r_i, x \rangle - b_i$ and $l = 0$, then $Q = \{\lambda \in \mathbb{R}^N : \lambda \ge 0,\ A^T\lambda = c\}$ and $q(\lambda) = -\langle b, \lambda \rangle$.
   - (ii) (Symmetric form) If $K = \{x \in \mathbb{R}^n : x \ge 0\}$ and the rest is as in (i), then $Q = \{\lambda \in \mathbb{R}^N : \lambda \ge 0,\ A^T\lambda \ge c\}$ and $q(\lambda) = -\langle b, \lambda \rangle$.
   - (iii) (Equality form) If $K = \{x \in \mathbb{R}^n : x \ge 0\}$, $m = 0$, $l = N$ and $a_j = r_j$, then $Q = \{\kappa \in \mathbb{R}^N : A^T\kappa \ge c\}$ and $q(\kappa) = -\langle b, \kappa \rangle$.

   That is, in all three cases $Q$ is the set of all feasible points of the dual linear program and $q$ is its objective function with the sign changed. The optimal solutions of the Lagrange dual problem are those of the dual linear program.
5. (Gaps for problems that are not convex)
   - (i) If $K = \mathbb{R}$, $f(x) = -x^2$, $m = 0$ and the only equality is $x = 0$, the optimal value is $0$ but $Q = \emptyset$. Here a real number $x$ is regarded as the element $xe_1$ of $\mathbb{R}^1$.
   - (ii) If $K = \{0, 1\}$, $f(x) = -x$, $m = 1$, $g_1(x) = x - \tfrac{1}{2}$ and $l = 0$, both problems have optimal solutions, the optimal values are $0$ and $-\tfrac{1}{2}$, and the duality gap is $\tfrac{1}{2}$.
:::

## 직관

제약을 어기면 벌금을 물리는 가게를 생각해 봅시다. $f(x)$는 비용이고 $g_i(x) \le 0$은 지켜야 할 규칙입니다. 규칙을 없애는 대신 $g_i(x)$ 한 단위마다 $\lambda_i$의 값을 매깁니다. 규칙을 어기면 벌금이 붙고, 넉넉히 지키면 오히려 돌려받습니다. 이렇게 고친 비용이 라그랑지언 $\Lambda$입니다. 등식은 양쪽으로 어길 수 있으므로 그 값 $\kappa_j$의 부호는 정하지 않습니다.

규칙을 모두 지키는 사람은 고친 비용이 원래 비용보다 크지 않습니다. 그러니 규칙을 무시하고 고친 비용을 가장 작게 한 값 $q(\lambda, \kappa)$는, 규칙을 지키면서 낼 수 있는 어떤 비용보다도 크지 않습니다. 이것이 약 쌍대성입니다. 고친 비용이 아래로 유계가 되도록 값을 매길 때마다 원래 문제의 답에 대한 아래쪽 어림이 하나 생기고, 쌍대 문제는 그 어림을 가장 좋게 만드는 값을 찾는 문제입니다.

(3)은 멈추어도 되는 때를 알려 줍니다. 가능한 점 $x$와 승수를 함께 들고 있으면, 최적값을 모르더라도 $f(x)$가 값의 하한에서 얼마나 떨어져 있을 수 있는지를 $-\sum_{i=1}^{m} \lambda_i g_i(x)$로 알 수 있습니다.

쌍대 문제는 문제를 어떻게 적었는지에 따라 달라집니다. 같은 조건을 $K$에 넣을 수도 있고 $g_i$로 뺄 수도 있습니다. $K$에 넣은 조건에는 승수가 없습니다. (4)의 (i)과 (ii)의 차이가 그 예입니다.

## 증명

:::idea
가능한 점에서는 라그랑지언에 더해진 항이 $0$ 이하이거나 $0$이다. 약 쌍대성은 이것뿐이다. 쌍대함수가 오목인 것은 $x$를 정해 두면 라그랑지언이 승수의 아핀 함수이기 때문이다. $-q$는 아핀 함수들의 상한이다.
:::

:::hint
(4)에서는 $x$에 대한 일차함수가 $\mathbb{R}^n$에서, 또는 $x \ge 0$에서 아래로 유계일 조건을 찾습니다.
:::

:::proof
**(1).** $x \in K$를 정해 두면 $\Lambda(x, \lambda, \kappa)$는 상수 $f(x)$와 $\lambda_i$, $\kappa_j$의 상수배의 합이므로
$$
\begin{aligned}
&\Lambda(x, \lambda'', \kappa'') \\
&\quad = (1 - t)\Lambda(x, \lambda, \kappa) + t\Lambda(x, \lambda', \kappa') \\
&\quad \ge (1 - t)q(\lambda, \kappa) + tq(\lambda', \kappa')
\end{aligned}
$$
이다. $1 - t$와 $t$가 $0$ 이상이므로 $\lambda'' \ge 0$이다. 오른쪽은 $x$와 관계없으므로 $(\lambda'', \kappa'') \in Q$이고 부등식이 성립한다.

$m + l \ge 1$이고 $Q \ne \emptyset$이라 하자. $M$을 승수의 쌍을 이어 붙인 벡터 전체의 집합이라 하면, $M$은 첫 $m$개의 성분이 $0$ 이상이라는 조건으로 정한 $\mathbb{R}^{m+l}$의 다면체이거나($m \ge 1$) $\mathbb{R}^l$ 전체이므로($m = 0$) 볼록이고 닫힌집합이다([[polyhedron|다면체]]의 (3)과 (5)). $x \in K$마다 $M$에서의 값이 $-\Lambda(x, \lambda, \kappa)$인 함수는 아핀 함수를 제한한 것이므로 볼록이고(볼록함수의 (5)의 (i)), 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)). 닫힌 볼록함수의 (4)의 (i)에 의해 이것은 닫힌 볼록함수이다. [[infimum-exists|하한의 존재]]의 (1)에 의해 $Q$는 이 함수들의 값의 집합 $\{-\Lambda(x, \lambda, \kappa) : x \in K\}$가 위로 유계인 점 전체의 집합이고, (3)에 의해 그 상한은 $-q(\lambda, \kappa)$이다. 닫힌 볼록함수의 (6)에 의해 $-q$는 닫힌 볼록함수이고, 그 정의역 $Q$는 볼록집합이다.

**(2).** $x$가 가능한 점이면 모든 $i$에서 $\lambda_i g_i(x) \le 0$이고 모든 $j$에서 $\langle a_j, x \rangle - b_j = 0$이므로 $\Lambda(x, \lambda, \kappa) \le f(x)$이다. $(\lambda, \kappa) \in Q$이면 $q(\lambda, \kappa)$는 $\Lambda(x, \lambda, \kappa)$의 하계이므로 가운데 식이 성립한다.

(i) $P$의 점과 $Q$의 원소를 하나씩 잡으면, $q$의 그 값은 $E$의 하계이고 $f$의 그 값은 $q(Q)$의 상계이다. $q$의 모든 값이 $E$의 하계이므로 $\inf E$는 $q(Q)$의 상계이고, $\sup q(Q) \le \inf E$이다. (ii)의 두 문장은 (i)에서 나온다. (iii) 모든 $x' \in P$에서 $f(x) = q(\lambda, \kappa) \le f(x')$이고, 모든 $(\lambda', \kappa') \in Q$에서 $q(\lambda', \kappa') \le f(x) = q(\lambda, \kappa)$이다.

**(3).** $x$가 최소점이면 $\Lambda(x, \lambda, \kappa)$는 $\{\Lambda(x', \lambda, \kappa) : x' \in K\}$의 최솟값이고, 따라서 하한이다(상계와 상한 항목의 (2)). $x$가 가능한 점이면 등식의 항이 모두 $0$이므로
$$
\begin{aligned}
q(\lambda, \kappa) &= \Lambda(x, \lambda, \kappa) \\
&= f(x) + \sum_{i=1}^{m} \lambda_i g_i(x)
\end{aligned}
$$
이다. (2)의 (i)에 의해 $q(\lambda, \kappa) \le \inf E \le f(x)$이므로 마지막 부등식이 성립한다.

**(4).** $w \in \mathbb{R}^n$이라 하자. 먼저 두 가지를 본다. 집합 $\{\langle w, x \rangle : x \in \mathbb{R}^n\}$이 아래로 유계인 것은 정확히 $w = 0$일 때이다. $w \ne 0$이면 $x = -sw$에서의 값 $-s\lVert w \rVert^2$이 $s > 0$을 크게 할 때 얼마든지 작아지기 때문이다. 집합 $\{\langle w, x \rangle : x \ge 0\}$이 아래로 유계인 것은 정확히 $w \ge 0$일 때이고, 이때 그 하한은 $0$이다. $w_k < 0$인 $k$가 있으면 $x = se_k$에서의 값 $sw_k$가 얼마든지 작아지고, $w \ge 0$이면 성분별 순서의 (4)에 의해 값이 모두 $0$ 이상이며 $x = 0$에서 $0$이기 때문이다.

(i)과 (ii)에서는 [[standard-inner-product|표준내적]]의 (4)에 의해
$$
\begin{aligned}
\Lambda(x, \lambda) &= -\langle c, x \rangle + \langle \lambda, Ax - b \rangle \\
&= \langle A^T\lambda - c, x \rangle - \langle b, \lambda \rangle
\end{aligned}
$$
이다. $w = A^T\lambda - c$로 두면 (i)의 $Q$는 $\lambda \ge 0$이고 $w = 0$인 $\lambda$ 전체, (ii)의 $Q$는 $\lambda \ge 0$이고 $w \ge 0$인 $\lambda$ 전체이며, 어느 쪽에서나 $q(\lambda) = -\langle b, \lambda \rangle$이다. (iii)에서는 같은 계산으로 $\Lambda(x, \kappa) = \langle A^T\kappa - c, x \rangle - \langle b, \kappa \rangle$이고 $\kappa$에는 부호 조건이 없다. 쌍대 문제의 정의와 비교하면 $Q$는 그 가능한 점 전체이다. $-\langle b, \cdot \rangle$를 최대로 하는 것과 $\langle b, \cdot \rangle$를 최소로 하는 것은 같으므로 최적해도 같다.

**(5).** (i)에서 가능한 점은 $0$뿐이고 최적값은 $0$이다. $\Lambda(x, \kappa) = -x^2 + \kappa_1x$이고, $x = s$와 $x = -s$에서의 값 가운데 작은 것은 $-s^2$ 이하이므로 어느 $\kappa_1$에서도 아래로 유계가 아니다. (ii)에서 가능한 점은 $0$뿐이고 최적값은 $0$이다. $K$의 원소가 둘이므로 $\lambda_1 \ge 0$에서
$$
\begin{aligned}
&q(\lambda_1) \\
&\quad = \min\Bigl\{-\frac{\lambda_1}{2},\ \frac{\lambda_1}{2} - 1\Bigr\}
\end{aligned}
$$
이다. 두 수의 합은 $-1$이므로 작은 쪽은 $-\tfrac{1}{2}$ 이하이고, $\lambda_1 = 1$에서 둘 다 $-\tfrac{1}{2}$이다.
:::

## 예시와 반례

:::example[부등식 하나와 제곱]
$K = \mathbb{R}$, $f(x) = x^2$, $g_1(x) = 1 - x$, $l = 0$이라 합시다. 가능한 점은 $x \ge 1$인 $x$이고 최적값은 $f(1) = 1$입니다. 라그랑지언은
$$
\begin{aligned}
\Lambda(x, \lambda_1) &= x^2 + \lambda_1(1 - x) \\
&= \Bigl(x - \frac{\lambda_1}{2}\Bigr)^2 + \lambda_1 - \frac{\lambda_1^2}{4}
\end{aligned}
$$
이므로 $Q = \{\lambda_1 : \lambda_1 \ge 0\}$이고 $q(\lambda_1) = \lambda_1 - \dfrac{\lambda_1^2}{4} = 1 - \dfrac{(\lambda_1 - 2)^2}{4}$입니다. 쌍대 문제의 최적해는 $\lambda_1 = 2$이고 최적값은 $1$입니다. 쌍대 틈은 $0$입니다.
:::

:::example[조건을 $K$에 넣은 같은 문제]
앞의 문제를 $K = \{x \in \mathbb{R} : x \ge 1\}$, $f(x) = x^2$, $m = l = 0$으로 적을 수도 있습니다. 승수의 쌍은 빈 열의 쌍 하나뿐이고, 거기서 $q$의 값은 $\inf\,\{x^2 : x \ge 1\} = 1$입니다. 가능한 점과 값의 집합은 앞과 같지만 쌍대 문제는 다릅니다. 이렇게 모든 조건을 $K$에 넣으면 쌍대 문제는 주어진 문제의 값의 하한을 그대로 적은 것이 되어 새로 알려 주는 것이 없습니다.
:::

:::example[최적값을 모르고 하는 어림]
$K = \{x \in \mathbb{R} : x > 0\}$, $f(x) = x + \dfrac{1}{x}$, $g_1(x) = 2 - x$라 합시다. $x = 3$은 가능한 점이고 $f(3) = \tfrac{10}{3}$입니다. 승수 $\lambda_1 = \tfrac{8}{9}$에서 $\Lambda(x, \lambda_1) = \dfrac{x}{9} + \dfrac{1}{x} + \dfrac{16}{9}$이고, $\dfrac{x}{9} + \dfrac{1}{x} - \dfrac{2}{3} = \dfrac{(x - 3)^2}{9x} \ge 0$이므로 $x = 3$이 최소점입니다. (3)에 의해 $f(3)$과 값의 하한의 차는 $-\lambda_1g_1(3) = \tfrac{8}{9}$ 이하입니다. 실제 최적값은 $f(2) = \tfrac{5}{2}$이고 차는 $\tfrac{5}{6}$입니다.
:::

:::counterexample[부등식의 승수가 음수이면]
$\lambda_1 = -1$처럼 음수를 허락하면 약 쌍대성이 깨질 수 있습니다. $K = [0, 2]$, $f(x) = x$, $g_1(x) = x - 1$이면 최적값은 $f(0) = 0$입니다. 그런데 $f(x) + (-1)g_1(x) = 1$이 모든 $x$에서 성립하므로 그 하한 $1$은 최적값보다 큽니다.
:::

## 확인 질문

:::check[부등식이 늘 참일 때]
모든 $x \in K$에서 $g_1(x) \le 0$이고 $m = 1$, $l = 0$이라 합시다. $0 \in Q$이면 $\lambda_1 = 0$은 쌍대 문제의 최적해입니까?

---

그렇습니다. 모든 $x \in K$가 가능한 점이므로 $q(0) = \inf\,\{f(x) : x \in K\} = \inf E$입니다. 약 쌍대성에 의해 $q$의 다른 값은 $\inf E$를 넘지 못합니다. 지키지 않을 수 없는 규칙에는 값을 매길 까닭이 없습니다.
:::

:::check[등식을 부등식 둘로 적으면]
등식 $\langle a_1, x \rangle = b_1$ 하나를 부등식 $\langle a_1, x \rangle - b_1 \le 0$과 $b_1 - \langle a_1, x \rangle \le 0$으로 바꾸어 적으면 쌍대함수는 어떻게 달라집니까?

---

두 부등식의 승수를 $\lambda_1, \lambda_2 \ge 0$이라 하면 라그랑지언에 더해지는 항은 $(\lambda_1 - \lambda_2)(\langle a_1, x \rangle - b_1)$입니다. 이것은 등식의 승수가 $\kappa_1 = \lambda_1 - \lambda_2$인 라그랑지언과 같으므로 쌍대함수의 값도 같습니다. 모든 실수는 $0$ 이상인 두 수의 차이므로 값의 집합 $q(Q)$는 그대로이고, 같은 $\kappa_1$을 주는 $(\lambda_1, \lambda_2)$는 여럿입니다.
:::
