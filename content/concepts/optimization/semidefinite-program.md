---
title: 준정부호 계획과 쌍대 문제
title_en: Semidefinite Program and Its Dual
aliases: [준정부호 계획법, SDP, 준정부호 최적화, 준정부호 계획의 약 쌍대성, 여유 행렬, semidefinite programming, weak duality for semidefinite programs, slack matrix]
kind: definition
field: optimization
msc: ["90C22", "90C46"]
level: undergrad
summary: "준정부호 계획은 양의 준정부호 행렬 X 가운데 일차 등식 ⟨A_i, X⟩ = b_i 를 만족하는 것에서 일차함수 ⟨C, X⟩ 를 가장 작게 만드는 문제이다. 그 쌍대 문제는 C − Σ y_i A_i 가 양의 준정부호인 y 에서 ⟨b, y⟩ 를 가장 크게 만드는 문제이다. 두 값의 차이가 준정부호 행렬 둘의 내적이라는 것에서 약 쌍대성과 최적해의 판정을 얻는다. 행렬이 모두 대각행렬이면 선형계획 문제와 그 쌍대 문제가 되고, 가장 큰 고윳값도 준정부호 계획의 최적값이다."
requires: [set, function, real-number-arithmetic, real-order-axioms, upper-bound-and-supremum, infimum-exists, least-upper-bound-property, supremum-and-arithmetic, finite-sum-of-reals, finite-sum-of-vectors, matrix, matrix-product, matrix-vector-product, transpose, trace, standard-inner-product, componentwise-order-on-rn, inner-product-space, quadratic-form, positive-definite-matrix, ordered-eigenvalues, convex-set, open-set-in-metric-space, linear-program, dual-linear-program, strong-duality-theorem, cone-of-positive-semidefinite-matrices]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "6.4 Semidefinite, second-order, exponential, and power cones, Definition 6.10, Property 6.11 의 첫 문장, Property 6.12, p.20; 6.3 절의 Property 6.9 와 그 앞 문단, p.19; Appendix C 의 Example C.4, p.53; Table F1 의 11번, p.63 과 13번, p.64"
    checked: original
    note: "출처 Definition 6.10 의 짝 (20) 이 이 항목의 (P) 와 (D) 이다. 출처는 값을 처음부터 inf 와 sup 으로 적고, 이 항목은 가능한 점이 없거나 값이 유계가 아닐 수 있으므로 값의 집합을 먼저 두고 하한과 최적값을 나누어 부른다. (1)의 식은 6.3 절의 Property 6.9 바로 앞 문단에 일반 뿔에 대하여 증명 없이 있다. (2)의 판정은 Property 6.9 의 두 문장이다. (5)는 Property 6.11 의 첫 문장과 같다. 출처는 대각성분을 늘어놓은 벡터의 범위가 Rⁿ₊ 라는 까닭만 적는다. (6)은 Property 6.12 의 부호를 이 항목의 (P) 에 맞춘 것이다. 출처는 가장 큰 고윳값이 두 최적값이 되도록 목적함수의 부호를 바꾸어 적는다. Table F1 의 11번이 준정부호 계획의 짝, 13번이 가장 큰 고윳값의 짝이다. 반례 '가능하고 유계인데 최적해가 없는 문제'의 행렬 (t 1; 1 1/t) 는 Example C.4 에서 불가능한 문제의 등식에 다가가는 행렬로 나온다. 이 항목의 증명은 출처의 것이 아니다."
  - ref: bubeck-convex-optimization
    loc: "1.5 Structured optimization p.240"
    checked: original
    note: "출처는 준정부호 행렬 X 에서 ⟨X, C⟩ 를 부등식 제약 ⟨X, A_i⟩ ≤ b_i 아래 최소화하는 문제를 SDP 라 한다. 이 항목의 (P)는 제약을 등식으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고, $\mathrm{Sym}_n(\mathbb{R})$, 그 위의 내적 $\langle A, B \rangle = \operatorname{tr}(AB)$, $\mathrm{Sym}_n^+(\mathbb{R})$, 순서 $\succeq$는 [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 것이다. $C, A_1, \dots, A_m \in \mathrm{Sym}_n(\mathbb{R})$이고 $b \in \mathbb{R}^m$이다. $b, y \in \mathbb{R}^m$에 대하여 $\langle b, y \rangle$는 [[standard-inner-product|표준내적]]이다. 상한과 하한, 최댓값과 최솟값은 [[upper-bound-and-supremum|상계와 상한 항목]]의 것이다.

**준정부호 계획.** 변수가 $X \in \mathrm{Sym}_n(\mathbb{R})$인 최소화 문제
$$
\begin{aligned}
&\text{최소화} && \langle C, X \rangle \\
&\text{조건} && \langle A_i, X \rangle = b_i \ (1 \le i \le m), \\
& && X \succeq O
\end{aligned}
$$
를 $C$, $A_1, \dots, A_m$, $b$의 **준정부호 계획**(semidefinite program)이라 하고, 이 항목과 이 항목을 인용하는 곳에서 **(P)**로 쓴다.

**쌍대 문제.** $y \in \mathbb{R}^m$에 대하여
$$
Z(y) = C - \sum_{i=1}^{m} y_iA_i \in \mathrm{Sym}_n(\mathbb{R})
$$
로 쓰고 $y$의 **여유 행렬**(slack matrix)이라 한다. 변수가 $y \in \mathbb{R}^m$인 최대화 문제
$$
\begin{aligned}
&\text{최대화} && \langle b, y \rangle \\
&\text{조건} && Z(y) \succeq O
\end{aligned}
$$
를 (P)의 **쌍대 문제**(dual problem)라 하고 **(D)**로 쓴다.

**용어.** 조건을 모두 만족하는 $X$와 $y$를 각각 (P)와 (D)의 **가능한 점**이라 하고, 가능한 점이 있으면 문제가 **가능하다**, 없으면 **불가능하다**고 한다. 가능한 점에서 $\langle C, X \rangle$가 갖는 값 전체의 집합 $E_P$와 $\langle b, y \rangle$가 갖는 값 전체의 집합 $E_D$를 각 문제의 **값의 집합**이라 한다. $\min E_P$가 있으면 그 수를 (P)의 **최적값**, 그 값을 갖는 가능한 점을 (P)의 **최적해**라 하고, $\max E_D$가 있으면 그 수를 (D)의 **최적값**, 그 값을 갖는 가능한 점을 (D)의 **최적해**라 한다. 이것은 [[linear-program|선형계획 문제]]의 용어와 같은 방식이고, 최적해가 없으면 최적값을 정하지 않는다. (P)가 가능하고 $E_P$가 아래로 유계이면 (P)의 **값의 하한** $\inf E_P$가 있고, (D)가 가능하고 $E_D$가 위로 유계이면 (D)의 **값의 상한** $\sup E_D$가 있다. 최적값이 있으면 이 수들과 같다.

조건이 $X \succeq O$뿐인 문제는 $m = 1$, $A_1 = O$, $b_1 = 0$으로 두어 이 꼴로 적는다.

다음이 성립한다.

1. (약 쌍대성) $X$가 (P)의 가능한 점이고 $y$가 (D)의 가능한 점이면
   $$
   \begin{aligned}
   &\langle C, X \rangle - \langle b, y \rangle \\
   &\quad = \langle Z(y), X \rangle \ge 0
   \end{aligned}
   $$
   이다. 첫 등호는 $\langle A_i, X \rangle = b_i$ ($1 \le i \le m$)인 모든 $X \in \mathrm{Sym}_n(\mathbb{R})$와 모든 $y \in \mathbb{R}^m$에서 성립한다.
2. (값이 같으면 최적해) $X$와 $y$가 각각 (P)와 (D)의 가능한 점이라 하자. $\langle C, X \rangle = \langle b, y \rangle$인 것은 정확히 $Z(y)X = O$일 때이다. 이때 $X$와 $y$는 각각 (P)와 (D)의 최적해이고 두 최적값은 같다.
3. (유계와 쌍대 틈) (D)가 가능하면 $E_P$는 아래로 유계이고, (P)가 가능하면 $E_D$는 위로 유계이다. 따라서 (P)가 가능하고 $E_P$가 아래로 유계가 아니면 (D)는 불가능하고, (D)가 가능하고 $E_D$가 위로 유계가 아니면 (P)는 불가능하다. 둘 다 가능하면 $\sup E_D \le \inf E_P$이다. 이때 $\inf E_P - \sup E_D \ge 0$을 **쌍대 틈**(duality gap)이라 한다.
4. (볼록성) (P)의 가능한 점 전체의 집합과 최적해 전체의 집합은 $\mathrm{Sym}_n(\mathbb{R})$의 닫힌 볼록집합이고, (D)의 가능한 점 전체의 집합과 최적해 전체의 집합은 $\mathbb{R}^m$의 닫힌 볼록집합이다. 이 집합들은 공집합일 수 있다.
5. (대각행렬이면 선형계획) $c, a_1, \dots, a_m \in \mathbb{R}^n$이고 $C = \operatorname{diag}(c)$, $A_i = \operatorname{diag}(a_i)$라 하자. 여기서 $\operatorname{diag}(c)$는 $j$번째 대각성분이 $c_j$인 대각행렬이다. $M$을 $i$번째 행이 $a_i$인 $m \times n$ 행렬이라 하자.
   - (i) $E_P$는 선형계획 문제 "$\langle c, x \rangle$를 최소화, 조건 $Mx = b$, $x \ge 0$"의 값의 집합과 같다. $X$가 (P)의 가능한 점이면 $X$의 대각성분을 늘어놓은 벡터가 이 문제의 가능한 점이고 값이 같으며, $x$가 이 문제의 가능한 점이면 $\operatorname{diag}(x)$가 (P)의 가능한 점이고 값이 같다.
   - (ii) $y$가 (D)의 가능한 점인 것은 정확히 $M^Ty \le c$일 때이다.
6. (가장 큰 고윳값) $A \in \mathrm{Sym}_n(\mathbb{R})$이고 $\lambda^\downarrow_1(A)$가 [[ordered-eigenvalues|가장 큰 고윳값]]이라 하자. $C = -A$, $m = 1$, $A_1 = I_n$, $b_1 = 1$이면 (P)와 (D)는 모두 최적해를 갖고 두 최적값은 $-\lambda^\downarrow_1(A)$이다.
:::

:::english
$n$ and $m$ are natural numbers, and $\mathrm{Sym}_n(\mathbb{R})$, its inner product $\langle A, B \rangle = \operatorname{tr}(AB)$, $\mathrm{Sym}_n^+(\mathbb{R})$ and the order $\succeq$ are as in the entry on the cone of positive semidefinite matrices. Let $C, A_1, \dots, A_m \in \mathrm{Sym}_n(\mathbb{R})$ and $b \in \mathbb{R}^m$. For $b, y \in \mathbb{R}^m$, $\langle b, y \rangle$ is the standard inner product. Suprema, infima, maxima and minima are as in the entry on upper bounds.

**Semidefinite programs.** The minimization problem with variable $X \in \mathrm{Sym}_n(\mathbb{R})$
$$
\begin{aligned}
&\text{minimize} && \langle C, X \rangle \\
&\text{subject to} && \langle A_i, X \rangle = b_i \ (1 \le i \le m), \\
& && X \succeq O
\end{aligned}
$$
is called the **semidefinite program** of $C$, $A_1, \dots, A_m$, $b$, and is written **(P)** in this entry and in entries that cite it.

**The dual problem.** For $y \in \mathbb{R}^m$ write
$$
Z(y) = C - \sum_{i=1}^{m} y_iA_i \in \mathrm{Sym}_n(\mathbb{R})
$$
and call it the **slack matrix** of $y$. The maximization problem with variable $y \in \mathbb{R}^m$
$$
\begin{aligned}
&\text{maximize} && \langle b, y \rangle \\
&\text{subject to} && Z(y) \succeq O
\end{aligned}
$$
is called the **dual problem** of (P) and is written **(D)**.

**Terminology.** An $X$ or a $y$ satisfying all the conditions is a **feasible point** of (P) or (D) respectively; a problem is **feasible** if it has a feasible point and **infeasible** otherwise. The set $E_P$ of all values of $\langle C, X \rangle$ at feasible points and the set $E_D$ of all values of $\langle b, y \rangle$ at feasible points are the **sets of values** of the two problems. If $\min E_P$ exists, it is the **optimal value** of (P) and the feasible points with that value are the **optimal solutions** of (P); if $\max E_D$ exists, it is the **optimal value** of (D) and the feasible points with that value are the **optimal solutions** of (D). This follows the terminology of linear programs, and no optimal value is defined if there is no optimal solution. If (P) is feasible and $E_P$ is bounded below, (P) has the **infimum of values** $\inf E_P$, and if (D) is feasible and $E_D$ is bounded above, (D) has the **supremum of values** $\sup E_D$. If the optimal values exist, they equal these numbers.

A problem whose only condition is $X \succeq O$ is written in this form with $m = 1$, $A_1 = O$, $b_1 = 0$.

The following hold.

1. (Weak duality) If $X$ is a feasible point of (P) and $y$ is a feasible point of (D), then
   $$
   \begin{aligned}
   &\langle C, X \rangle - \langle b, y \rangle \\
   &\quad = \langle Z(y), X \rangle \ge 0.
   \end{aligned}
   $$
   The first equality holds for all $X \in \mathrm{Sym}_n(\mathbb{R})$ with $\langle A_i, X \rangle = b_i$ ($1 \le i \le m$) and all $y \in \mathbb{R}^m$.
2. (Equal values are optimal) Let $X$ and $y$ be feasible points of (P) and (D) respectively. Then $\langle C, X \rangle = \langle b, y \rangle$ if and only if $Z(y)X = O$. In this case $X$ and $y$ are optimal solutions of (P) and (D), and the two optimal values are equal.
3. (Boundedness and the duality gap) If (D) is feasible, $E_P$ is bounded below, and if (P) is feasible, $E_D$ is bounded above. Hence if (P) is feasible and $E_P$ is not bounded below, (D) is infeasible, and if (D) is feasible and $E_D$ is not bounded above, (P) is infeasible. If both are feasible, then $\sup E_D \le \inf E_P$. In this case $\inf E_P - \sup E_D \ge 0$ is called the **duality gap**.
4. (Convexity) The set of all feasible points and the set of all optimal solutions of (P) are closed convex subsets of $\mathrm{Sym}_n(\mathbb{R})$, and the set of all feasible points and the set of all optimal solutions of (D) are closed convex subsets of $\mathbb{R}^m$. These sets may be empty.
5. (Diagonal matrices give linear programs) Let $c, a_1, \dots, a_m \in \mathbb{R}^n$, $C = \operatorname{diag}(c)$ and $A_i = \operatorname{diag}(a_i)$, where $\operatorname{diag}(c)$ is the diagonal matrix whose $j$th diagonal entry is $c_j$. Let $M$ be the $m \times n$ matrix whose $i$th row is $a_i$.
   - (i) $E_P$ equals the set of values of the linear program "minimize $\langle c, x \rangle$ subject to $Mx = b$, $x \ge 0$". If $X$ is a feasible point of (P), the vector of diagonal entries of $X$ is a feasible point of this program with the same value, and if $x$ is a feasible point of this program, $\operatorname{diag}(x)$ is a feasible point of (P) with the same value.
   - (ii) $y$ is a feasible point of (D) if and only if $M^Ty \le c$.
6. (The largest eigenvalue) Let $A \in \mathrm{Sym}_n(\mathbb{R})$ with largest eigenvalue $\lambda^\downarrow_1(A)$. If $C = -A$, $m = 1$, $A_1 = I_n$ and $b_1 = 1$, then (P) and (D) both have optimal solutions and both optimal values are $-\lambda^\downarrow_1(A)$.
:::

## 직관

선형계획 문제의 변수는 성분이 모두 $0$ 이상인 벡터입니다. 준정부호 계획에서는 그 자리에 양의 준정부호 행렬이 옵니다. 등식과 목적함수가 일차식이라는 것은 그대로이고, "$0$ 이상"의 뜻만 바뀝니다. 가능한 점의 집합은 준정부호 뿔을 평평한 판으로 자른 단면입니다. 뿔이 둥글면 단면도 둥글 수 있으므로, 다면체 위의 문제보다 더 많은 문제를 담습니다.

쌍대 문제는 (P)의 값을 아래에서 누르는 수를 찾는 문제입니다. 등식 $\langle A_i, X \rangle = b_i$에 수 $y_i$를 곱해 더하면 모든 가능한 $X$에서 $\langle \sum_{i=1}^{m} y_iA_i, X \rangle = \langle b, y \rangle$입니다. 남은 행렬 $C - \sum_{i=1}^{m} y_iA_i$가 양의 준정부호이면 $X$와의 내적이 $0$ 이상이므로 $\langle C, X \rangle$는 $\langle b, y \rangle$보다 작아질 수 없습니다. 그런 하계 가운데 가장 큰 것을 찾자는 것이 (D)입니다.

(2)의 $Z(y)X = O$는 선형계획에서 "변수와 여유 가운데 하나는 $0$이다"라고 하던 조건의 행렬판입니다. 두 준정부호 행렬의 내적이 $0$이면 곱까지 영행렬이 됩니다.

선형계획과 달라지는 점이 하나 있습니다. (3)은 값이 유계라고만 말하고 최적해가 있다고는 말하지 않습니다. 그래서 이 항목에서는 최적값과 값의 하한을 나누어 부릅니다.

## 증명

:::idea
$\langle C, X \rangle$에서 $\langle b, y \rangle = \sum_{i=1}^{m} y_i\langle A_i, X \rangle$를 빼면 $\langle Z(y), X \rangle$가 된다. 나머지는 두 준정부호 행렬의 내적에 관한 사실이다.
:::

:::hint
가능한 $X$에서 $b_i$를 $\langle A_i, X \rangle$로 바꾸어 $\langle b, y \rangle$를 적어 보세요.
:::

:::hint
(5)에서 $C$와 $A_i$가 대각행렬이면 $\langle C, X \rangle$에는 $X$의 대각성분만 나타납니다.
:::

:::proof
아래에서 "뿔 항목"은 양의 준정부호 행렬의 뿔을 가리킨다.

**(1)의 증명.** $\langle A_i, X \rangle = b_i$ ($1 \le i \le m$)이면
$$
\begin{aligned}
&\langle C, X \rangle - \langle b, y \rangle \\
&\quad = \langle C, X \rangle - \sum_{i=1}^{m} y_i\langle A_i, X \rangle \\
&\quad = \langle Z(y), X \rangle
\end{aligned}
$$
이다. $X \succeq O$이고 $Z(y) \succeq O$이면 뿔 항목의 (5)의 (i)에 의해 이 수는 $0$ 이상이다.

**(3)의 증명.** $y$가 (D)의 가능한 점이면 (1)에 의해 $\langle b, y \rangle$는 $E_P$의 하계이고, $X$가 (P)의 가능한 점이면 $\langle C, X \rangle$는 $E_D$의 상계이다. 둘째 문장은 이것의 대우이다. 둘 다 가능하면 $E_D$의 모든 원소가 $E_P$의 모든 원소보다 크지 않으므로 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (5)에 의해 $\sup E_D \le \inf E_P$이다.

**(2)의 증명.** (1)에 의해 $\langle C, X \rangle = \langle b, y \rangle$인 것은 정확히 $\langle Z(y), X \rangle = 0$일 때이고, 뿔 항목의 (5)의 (i)에 의해 이것은 정확히 $Z(y)X = O$일 때이다. 이때 그 값은 $E_P$의 원소이면서 (3)의 증명에서 본 대로 $E_P$의 하계이므로 $\min E_P$이고, $E_D$의 원소이면서 상계이므로 $\max E_D$이다.

**(4)의 증명.** (P)의 가능한 점 전체는 $\mathrm{Sym}_n^+(\mathbb{R})$와 집합 $\{X : \langle A_i, X \rangle = b_i\}$ $m$개의 교집합이다. 앞의 것은 뿔 항목의 (4)에 의해 볼록인 닫힌집합이다. 뒤의 것은 $X$에서의 값이 $\langle A_i, X \rangle$인 함수가 선형이고 연속이므로(뿔 항목의 (2)의 (iv)) 볼록인 닫힌집합이다. 최적해가 없으면 최적해 전체의 집합은 공집합이고, 최적값이 $\beta$이면 최적해 전체는 가능한 점 전체와 $\{X : \langle C, X \rangle = \beta\}$의 교집합이다. 유한 개의 닫힌 볼록집합의 교집합은 닫힌 볼록집합이다.

(D)의 가능한 점 $y$, $y'$과 $0 \le t \le 1$에 대하여 $Z((1 - t)y + ty') = (1 - t)Z(y) + tZ(y')$이고 $\mathrm{Sym}_n^+(\mathbb{R})$가 볼록이므로 가능한 점 전체는 볼록이다. 또 $Z(y) \succeq O$인 것은 정확히 모든 $x \in \mathbb{R}^n$에서
$$
\sum_{i=1}^{m} y_iq_{A_i}(x) \le q_C(x)
$$
일 때이다. $x$마다 이 부등식을 만족하는 $y$ 전체는, $k$에서의 값이 $q_{A_k}(x)$인 벡터 $a \in \mathbb{R}^m$과 수 $q_C(x)$로 $\{y : \langle a, y \rangle \le q_C(x)\}$로 쓸 수 있고, $y$에서의 값이 $\langle a, y \rangle$인 함수는 연속이므로 닫힌집합이다. 닫힌집합들의 교집합은 닫힌집합이므로 가능한 점 전체는 닫힌집합이다. 최적해 전체는 가능한 점 전체와 $\{y : \langle b, y \rangle = \beta\}$의 교집합이거나 공집합이다.

**(5)의 증명.** (i) $x$가 $X \in \mathrm{Sym}_n(\mathbb{R})$의 대각성분을 늘어놓은 벡터이면 뿔 항목의 (1)의 (i)에 의해
$$
\langle C, X \rangle = \sum_{j=1}^{n} c_jx_{j} = \langle c, x \rangle
$$
이고 $\langle A_i, X \rangle = \langle a_i, x \rangle = (Mx)_i$이다. $X$가 (P)의 가능한 점이면 뿔 항목의 (6)의 (i)에 의해 $x \ge 0$이므로 $x$는 선형계획 문제의 가능한 점이고 값이 같다. 거꾸로 $x \ge 0$이고 $Mx = b$이면 $X = \operatorname{diag}(x)$는 [[quadratic-form|이차형식]]이 $\sum_{j=1}^{n} x_jv_j^2 \ge 0$이므로 양의 준정부호이고, 대각성분이 $x$이므로 (P)의 가능한 점이며 값이 같다.

(ii) $Z(y)$는 $j$번째 대각성분이 $c_j - \sum_{i=1}^{m} y_ia_i(j) = c_j - (M^Ty)_j$인 대각행렬이다. 여기서 $a_i(j)$는 $a_i$의 $j$번째 성분이다. 대각행렬이 양의 준정부호인 것은 정확히 대각성분이 모두 $0$ 이상일 때이므로([[positive-definite-matrix|양의 정부호 행렬]]의 (4)의 (ii)), 이것은 정확히 $M^Ty \le c$일 때이다.

**(6)의 증명.** $\lambda = \lambda^\downarrow_1(A)$로 두자. (P)의 가능한 점은 $X \succeq O$이고 $\operatorname{tr} X = 1$인 $X$이고, 뿔 항목의 (9)의 (i)에 의해 그런 $X$에서 $\langle -A, X \rangle = -\langle A, X \rangle$의 최솟값은 $-\lambda$이다. (D)의 가능한 점은 $-A - yI_n \succeq O$, 곧 $(-y)I_n \succeq A$인 실수 $y$이고(실수 하나와 $\mathbb{R}^1$의 원소를 같이 본다), 같은 (9)의 (ii)에 의해 이것은 정확히 $\lambda \le -y$일 때이다. 따라서 $\langle b, y \rangle = y$의 최댓값은 $y = -\lambda$에서의 $-\lambda$이다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬의 문제를 끝까지 풀기]
$n = 2$, $m = 2$이고 $X = \begin{pmatrix} x_{1,1} & x_{1,2} \\ x_{1,2} & x_{2,2} \end{pmatrix}$라 합시다. $x_{1,1} = 1$, $x_{2,2} = 4$인 $X \succeq O$에서 $2x_{1,2}$를 가장 작게 만드는 문제는
$$
\begin{aligned}
C &= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \\
A_1 &= \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \\
A_2 &= \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
와 $b = (1, 4)$의 (P)입니다. $x_{1,2}^2 \le x_{1,1}x_{2,2} = 4$이므로 값은 $-4$ 이상이고, $x_{1,2} = -2$에서 $-4$입니다.

쌍대 문제는 $Z(y) = \begin{pmatrix} -y_1 & 1 \\ 1 & -y_2 \end{pmatrix} \succeq O$에서 $y_1 + 4y_2$를 가장 크게 만드는 문제입니다. $y = (-2, -\tfrac{1}{2})$이면 $Z(y) = \begin{pmatrix} 2 & 1 \\ 1 & \tfrac{1}{2} \end{pmatrix}$의 이차형식은 $\tfrac{1}{2}(2x_1 + x_2)^2$이므로 가능하고, 값은 $-4$입니다. 두 값이 같으므로 (2)에 의해 둘 다 최적해입니다. $\begin{pmatrix} 2 & 1 \\ 1 & \tfrac{1}{2} \end{pmatrix}\begin{pmatrix} 1 & -2 \\ -2 & 4 \end{pmatrix} = O$라는 것도 바로 확인됩니다.
:::

:::example[$n = 1$이면 구간 위의 문제]
$n = 1$이면 $X$는 $0$ 이상인 수 $x$ 하나이고, $C$와 $A_i$도 수 $\gamma$와 $\alpha_i$ 하나씩입니다. (P)는 $\alpha_ix = b_i$이고 $x \ge 0$인 $x$에서 $\gamma x$를 최소화하는 문제입니다. $m = 1$, $\alpha_1 = 0$, $b_1 = 0$이면 조건은 $x \ge 0$뿐입니다. $\gamma \ge 0$이면 최적값은 $0$이고, $\gamma < 0$이면 값의 집합이 아래로 유계가 아닙니다. 쌍대 문제의 조건은 $\gamma - 0 \cdot y_1 \ge 0$이므로, $\gamma < 0$일 때 불가능합니다. (3)이 말하는 대로입니다.
:::

:::counterexample[가능하고 유계인데 최적해가 없는 문제]
$x_{1,2} = 1$인 $2 \times 2$ 행렬 $X \succeq O$에서 $x_{1,1}$을 최소화해 봅시다. $x_{1,1}x_{2,2} \ge 1$이므로 $x_{1,1} > 0$입니다. 한편 양수 $t$마다 $\begin{pmatrix} t & 1 \\ 1 & 1/t \end{pmatrix}$의 이차형식은 $t\bigl(x_1 + \tfrac{1}{t}x_2\bigr)^2 \ge 0$이므로 이 행렬은 가능한 점이고 값은 $t$입니다. 값의 집합은 양수 전체이고 하한 $0$은 최솟값이 아닙니다. 선형계획 문제는 가능하고 유계이면 최적해가 있지만, 준정부호 계획은 그렇지 않습니다.
:::

## 확인 질문

:::check[(P)의 가능한 점이 하나뿐이면 그 점이 최적해인가? 그때 (D)에도 최적해가 있는가?]
가능한 점이 하나이면 값의 집합의 원소도 하나이므로 그 점이 최적해입니다. (D)에 최적해가 있다는 것은 이 항목의 어느 번호도 말하지 않습니다. (3)이 말하는 것은 $E_D$가 위로 유계라는 것까지이고, (D)가 가능한지도 말하지 않습니다.
:::

:::check[$X \succeq O$이고 $\operatorname{tr} X = 1$인 $X$에서 $\langle A, X \rangle$를 **최소화**하는 문제의 최적값은 무엇이고, 쌍대 문제는 무엇인가?]
$C = A$, $A_1 = I_n$, $b_1 = 1$인 (P)입니다. (6)의 $A$를 $-A$로 바꾸면 최적값은 $-\lambda^\downarrow_1(-A)$이고, 이것은 $A$의 가장 작은 고윳값 $\lambda^\downarrow_n(A)$입니다. 쌍대 문제는 $A \succeq yI_n$인 가장 큰 실수 $y$를 찾는 문제입니다.
:::
