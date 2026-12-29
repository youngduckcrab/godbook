---
title: 유한 차원의 라그랑주 승수 정리
title_en: Lagrange Multipliers in Finite Dimensions
aliases: [라그랑주 승수(유한 차원), 라그랑주 승수법, 제약이 있는 극값의 필요조건, 카루시–쿤–터커 필요조건, 활성 제약, Lagrange multiplier theorem, first-order necessary conditions, Karush–Kuhn–Tucker necessary conditions, LICQ, active constraint]
kind: theorem
field: optimization
msc: ["90C30", "49K10", "26B10"]
level: undergrad
summary: "연속미분가능한 함수 f 가 부등식 g_i ≤ 0 과 등식 h_j = 0 으로 정한 집합 위에서 p 에서 극소이고, p 에서 활성인 제약들의 편도함수 벡터가 일차독립이면, f 의 편도함수 벡터는 그 벡터들의 일차결합으로 상쇄된다. 계수, 곧 승수는 하나로 정해지고 부등식의 승수는 0 이상이며 활성이 아닌 제약의 승수는 0 이다. 볼록이라는 가정은 없다. 제약을 좌표로 삼는 변수 바꾸기를 역함수 정리로 만들어 증명하고, 단위구면 위의 이차형식의 극값점이 고유벡터라는 것을 얻는다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, finite-set, maximum-of-finite-set, finite-sum-of-reals, finite-sum-of-vectors, power-of-a-real-number, limit-of-a-function, derivative, interior-extremum, linear-map, linear-independence, basis, dimension, extension-to-a-basis, matrix, transpose, matrix-vector-product, matrix-of-a-linear-map, invertible-matrix, invertible-linear-maps, standard-basis, standard-inner-product, norm-in-inner-product-space, self-adjoint-map, quadratic-form, eigenvalue-and-eigenvector, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, partial-derivative, total-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, differentiation-rules-in-rn, chain-rule-for-total-derivative, inverse-function-theorem, local-extremum-and-partial-derivatives, first-order-optimality-and-normal-cone]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "11.1 Fritz John and KKT conditions beyond convexity, Property 11.1 과 그 앞뒤 문단, pp.41–42"
    checked: original
    note: "출처 Property 11.1 은 연속미분가능한 f, g, h 의 극소점에서 목적함수에도 승수 α ≥ 0 을 붙인 꼴(Fritz John)이 성립하고, MFCQ(등식의 야코비 행렬의 행이 일차독립이고, 등식의 방향을 지키면서 활성인 부등식을 모두 줄이는 방향이 있다)이면 α > 0 이므로 나누어 KKT 승수를 얻는다고 적는다. 승수 α 를 붙인 꼴에는 두 문헌을 들고, MFCQ 이면 α > 0 이라는 부분은 그 방향과의 내적으로 짧게 보인다. 이 항목의 (1)은 가정이 다르다. 활성인 제약의 편도함수 벡터가 모두 일차독립이라고 하고, 그 대신 승수가 하나뿐이라는 것까지 진술한다. 출처 p.42 는 x² ≤ 0 에서 x² 을 최소로 하는 문제를 들어 MFCQ 가 없을 때를 설명한다. (3)의 문제는 함수가 다르고, 확인 질문의 문제는 제약이 x² ≤ 0 으로 같고 목적함수가 다르다. 이 항목의 증명은 출처의 것이 아니다."
  - ref: optlib-lean
    loc: "Optlib/Optimality/Constrained_Problem.lean:65–67, 91–92, 128–134, 1273–1288"
    checked: original
    note: "출처의 LICQ(128–134줄)는 활성인 제약과 등식의 그래디언트의 족이 일차독립이라는 조건이고, 이 항목의 제약 독립 조건과 같다. first_order_neccessary_LICQ(1277–1288줄)는 정의역이 공간 전체이고 LICQ 가 성립하면 극소점에서 라그랑주 함수의 그래디언트가 0 이고 부등식의 승수가 0 이상이며 상보성이 성립하는 승수가 있다는 진술이다. (1)의 존재가 그 내용이다. 출처는 부등식 제약을 0 이상으로 적으므로(65–67줄) 라그랑주 함수의 부호가 다르다. 이 정리의 결론에는 유일성이 들어 있지 않고, 이 항목은 유일성도 진술한다. 출처는 목적함수가 미분가능하다고만 가정하고, 이 항목은 연속미분가능하다고 가정한다. 출처의 증명은 접뿔과 일차근사의 방향이 같다는 것을 거친다. 이 항목은 제약 함수를 좌표로 삼는 변수 바꾸기로 바로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $m \ge 0$, $l \ge 0$은 정수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 $f$, $g_1, \dots, g_m$, $h_1, \dots, h_l$은 $U$에서 $\mathbb{R}$로의 [[continuously-differentiable-map|연속미분가능한]] 함수이다. $m = 0$이면 $g_i$가 없고 $l = 0$이면 $h_j$가 없다. 연속미분가능한 함수 $\varphi : U \to \mathbb{R}$와 $x \in U$에 대하여 [[partial-derivative|편도함수]]로 만든 벡터를
$$
\operatorname{grad} \varphi(x) = (\partial_1\varphi(x), \dots, \partial_n\varphi(x))
$$
으로 쓴다. 이것은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 그래디언트이다.

**제약과 극소.**
$$
\begin{aligned}
D = \{&x \in U : \\
&\text{모든 } i \text{에서 } g_i(x) \le 0, \\
&\text{모든 } j \text{에서 } h_j(x) = 0\}
\end{aligned}
$$
라 하고 $p \in D$라 하자. $f$가 **$p$에서 $D$ 위의 극소**라는 것은 정확히, 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in D$에서 $f(p) \le f(x)$일 때이다. $f(x) \le f(p)$로 바꾼 것이 **$D$ 위의 극대**이고, 둘 가운데 하나이면 **$D$ 위의 극값**이라 한다. $D = U$이면 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 극소, 극대, 극값과 같다. $g_i(p) = 0$인 $i$를 $p$에서 **활성**(active)이라 하고, 활성인 $i$ 전체의 집합을 $I$라 하자.

**제약 독립 조건.** 활성인 $i \in I$를 커지는 순서로 늘어놓은 $\operatorname{grad} g_i(p)$들과 $\operatorname{grad} h_1(p), \dots, \operatorname{grad} h_l(p)$를 이어 붙인 열이 [[linear-independence|일차독립]]일 때 "$p$에서 제약 독립 조건이 성립한다"고 한다. 활성인 부등식도 등식도 없으면 이 열은 빈 열이고 제약 독립 조건은 성립한다.

다음이 성립한다.

1. (승수의 존재와 유일성) $f$가 $p$에서 $D$ 위의 극소이고 $p$에서 제약 독립 조건이 성립하면, 다음 셋을 만족하는 실수의 열 $\lambda_1, \dots, \lambda_m$과 $\kappa_1, \dots, \kappa_l$이 있다.
   - (i) (정류점)
     $$
     \begin{aligned}
     &\operatorname{grad} f(p) \\
     &\quad + \sum_{i=1}^{m} \lambda_i \operatorname{grad} g_i(p) \\
     &\quad + \sum_{j=1}^{l} \kappa_j \operatorname{grad} h_j(p) \\
     &\quad = 0_{\mathbb{R}^n}
     \end{aligned}
     $$
   - (ii) (부호) 모든 $i$에서 $\lambda_i \ge 0$이다.
   - (iii) (상보성) 모든 $i$에서 $\lambda_ig_i(p) = 0$이다. 곧 활성이 아닌 $i$에서 $\lambda_i = 0$이다.

   이때 (i)과 (iii)을 만족하는 실수의 열은 이것 하나뿐이다. 이 $\lambda_i$와 $\kappa_j$를 $p$에서의 **라그랑주 승수**(Lagrange multipliers)라 한다.
2. (등식만 있는 경우) $m = 0$이고 $\operatorname{grad} h_1(p), \dots, \operatorname{grad} h_l(p)$가 일차독립이라 하자. $f$가 $p$에서 $D$ 위의 극값을 가지면
   $$
   \begin{aligned}
   &\operatorname{grad} f(p) \\
   &\quad + \sum_{j=1}^{l} \kappa_j \operatorname{grad} h_j(p) = 0_{\mathbb{R}^n}
   \end{aligned}
   $$
   인 실수의 열 $\kappa_1, \dots, \kappa_l$이 정확히 하나 있다. $l = 0$이면 이것은 $\operatorname{grad} f(p) = 0_{\mathbb{R}^n}$이라는 뜻이다.
3. (제약 독립 조건이 없으면) 제약 독립 조건을 빼면 (1)의 (i)을 만족하는 실수의 열이 없을 수 있다. $n = 2$, $m = 0$, $l = 1$, $U = \mathbb{R}^2$이고 $f(x) = x_1$, $h_1(x) = x_1^2 + x_2^2$이면 $D = \{0_{\mathbb{R}^2}\}$이고 $f$는 $0_{\mathbb{R}^2}$에서 $D$ 위의 극소이지만, 어떤 실수 $\kappa_1$에서도 $\operatorname{grad} f(0_{\mathbb{R}^2}) + \kappa_1 \operatorname{grad} h_1(0_{\mathbb{R}^2}) \ne 0_{\mathbb{R}^2}$이다.
4. (단위구면 위의 이차형식) $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]]이고 $q_A(x) = \langle Ax, x \rangle$가 그 [[quadratic-form|이차형식]]이며 $D = \{x \in \mathbb{R}^n : \lVert x \rVert = 1\}$이라 하자. $q_A$가 $p \in D$에서 $D$ 위의 극값을 가지면 $Ap = q_A(p)p$이다. 곧 $p$는 $A$의 [[eigenvalue-and-eigenvector|고유벡터]]이고 고윳값은 $q_A(p)$이다.

이 승수는 변분법 입문 강의에서 적분 제약이 있는 변분 문제에 쓰는 승수와 다른 것이다. 그쪽은 함수들의 집합 위의 문제이고 이쪽은 $\mathbb{R}^n$의 점에 대한 문제이다.
:::

:::english
$n$ is a natural number and $m \ge 0$, $l \ge 0$ are integers. $\mathbb{R}^n$ carries the standard inner product, its norm and the euclidean metric. $U$ is an open subset of $\mathbb{R}^n$, and $f$, $g_1, \dots, g_m$, $h_1, \dots, h_l$ are continuously differentiable functions from $U$ to $\mathbb{R}$. If $m = 0$ there are no $g_i$, and if $l = 0$ there are no $h_j$. For a continuously differentiable function $\varphi : U \to \mathbb{R}$ and $x \in U$ we write the vector formed by the partial derivatives as
$$
\operatorname{grad} \varphi(x) = (\partial_1\varphi(x), \dots, \partial_n\varphi(x)).
$$
This is the gradient of the entry on first-order optimality and the normal cone.

**Constraints and minima.** Let
$$
\begin{aligned}
D = \{&x \in U : \\
&g_i(x) \le 0 \text{ for all } i, \\
&h_j(x) = 0 \text{ for all } j\}
\end{aligned}
$$
and let $p \in D$. We say that $f$ has a **relative minimum on $D$ at $p$** if there is a positive $\delta$ with $f(p) \le f(x)$ for all $x \in D$ with $\lVert x - p \rVert < \delta$. Replacing this by $f(x) \le f(p)$ gives a **relative maximum on $D$**, and either of the two is called a **relative extremum on $D$**. If $D = U$, these are the relative minimum, maximum and extremum of the entry on extrema and partial derivatives. An index $i$ with $g_i(p) = 0$ is called **active** at $p$, and $I$ is the set of all active $i$.

**The constraint independence condition.** We say that the constraint independence condition holds at $p$ if the sequence obtained by listing the $\operatorname{grad} g_i(p)$ for active $i \in I$ in increasing order and then $\operatorname{grad} h_1(p), \dots, \operatorname{grad} h_l(p)$ is linearly independent. If there are neither active inequalities nor equalities, this sequence is empty and the constraint independence condition holds.

The following hold.

1. (Existence and uniqueness of multipliers) If $f$ has a relative minimum on $D$ at $p$ and the constraint independence condition holds at $p$, there are sequences of real numbers $\lambda_1, \dots, \lambda_m$ and $\kappa_1, \dots, \kappa_l$ satisfying the following three conditions.
   - (i) (Stationarity)
     $$
     \begin{aligned}
     &\operatorname{grad} f(p) \\
     &\quad + \sum_{i=1}^{m} \lambda_i \operatorname{grad} g_i(p) \\
     &\quad + \sum_{j=1}^{l} \kappa_j \operatorname{grad} h_j(p) \\
     &\quad = 0_{\mathbb{R}^n}
     \end{aligned}
     $$
   - (ii) (Sign) $\lambda_i \ge 0$ for all $i$.
   - (iii) (Complementarity) $\lambda_ig_i(p) = 0$ for all $i$. That is, $\lambda_i = 0$ whenever $i$ is not active.

   In this case these are the only sequences of real numbers satisfying (i) and (iii). The numbers $\lambda_i$ and $\kappa_j$ are called the **Lagrange multipliers** at $p$.
2. (Equalities only) Let $m = 0$ and let $\operatorname{grad} h_1(p), \dots, \operatorname{grad} h_l(p)$ be linearly independent. If $f$ has a relative extremum on $D$ at $p$, there is exactly one sequence of real numbers $\kappa_1, \dots, \kappa_l$ with
   $$
   \begin{aligned}
   &\operatorname{grad} f(p) \\
   &\quad + \sum_{j=1}^{l} \kappa_j \operatorname{grad} h_j(p) = 0_{\mathbb{R}^n}.
   \end{aligned}
   $$
   If $l = 0$, this means $\operatorname{grad} f(p) = 0_{\mathbb{R}^n}$.
3. (Without constraint independence) If the constraint independence condition is dropped, there may be no sequence of real numbers satisfying (i) of (1). Let $n = 2$, $m = 0$, $l = 1$, $U = \mathbb{R}^2$, $f(x) = x_1$ and $h_1(x) = x_1^2 + x_2^2$. Then $D = \{0_{\mathbb{R}^2}\}$ and $f$ has a relative minimum on $D$ at $0_{\mathbb{R}^2}$, but $\operatorname{grad} f(0_{\mathbb{R}^2}) + \kappa_1 \operatorname{grad} h_1(0_{\mathbb{R}^2}) \ne 0_{\mathbb{R}^2}$ for every real number $\kappa_1$.
4. (Quadratic forms on the unit sphere) Let $A$ be an $n \times n$ symmetric matrix with quadratic form $q_A(x) = \langle Ax, x \rangle$, and let $D = \{x \in \mathbb{R}^n : \lVert x \rVert = 1\}$. If $q_A$ has a relative extremum on $D$ at $p \in D$, then $Ap = q_A(p)p$. That is, $p$ is an eigenvector of $A$ with eigenvalue $q_A(p)$.

These multipliers are different from the multipliers of constrained variational problems for functionals given by integrals. The latter concern sets of functions, while the former concern points of $\mathbb{R}^n$.
:::

## 직관

산길을 따라 걷는다고 해 봅시다. 길은 등식 $h = 0$으로 정한 곡선이고 높이는 $f$입니다. 길 위에서 가장 낮은 곳에 서 있다면, 길이 뻗은 방향으로는 더 내려갈 수 없습니다. 그러니 내려가고 싶은 방향 $-\operatorname{grad} f(p)$에는 길 방향의 성분이 없습니다. 남는 것은 길에 수직인 성분뿐이고, 그 방향은 $\operatorname{grad} h(p)$가 가리킵니다. 등식의 승수 $\kappa$는 두 벡터의 비율입니다.

부등식 $g \le 0$은 한쪽만 막는 담장입니다. 담장에서 떨어져 있으면 담장은 아무 일도 하지 않으므로 승수가 $0$입니다. 내려가고 싶은 방향 $-\operatorname{grad} f(p)$가 있는데도 담장에 붙어 서서 더 내려가지 못한다면, 그 방향은 담장 바깥, 곧 $g$가 커지는 방향을 가리키고 있어야 합니다. 그래서 $-\operatorname{grad} f(p) = \lambda \operatorname{grad} g(p)$의 $\lambda$는 $0$ 이상입니다. 담장이 안쪽으로 끌어당기는 일은 없습니다.

제약 독립 조건은 제약의 편도함수 벡터가 제약 집합의 모양을 제대로 알려 준다는 약속입니다. (3)의 $x_1^2 + x_2^2 = 0$은 점 하나이지만, 그 점에서 $\operatorname{grad} h_1$은 영벡터라서 움직일 수 있는 방향에 대해 아무것도 말해 주지 않습니다.

## 증명

:::idea
활성인 제약 함수와 등식의 함수를 앞쪽 좌표로 삼고 일차함수로 나머지 좌표를 채운다. 제약 독립 조건과 다변수 역함수 정리에 의해 이것은 $p$ 근처에서 좌표를 바꾸는 사상이다. 새 좌표에서 $D$는 "앞쪽 좌표 몇 개는 $0$ 이하, 다음 몇 개는 $0$, 나머지는 자유"라는 모양이 되고, 극소의 조건은 새 좌표의 편도함수의 부호로 읽힌다. 연쇄법칙으로 원래 좌표로 돌아온다.
:::

:::hint
활성인 제약이 $x_1 \le 0$이고 등식이 $x_2 = 0$인 경우를 먼저 풀어 봅니다. 이때 극소이면 $\partial_1f(p) \le 0$이고, $k \ge 3$에서 $\partial_kf(p) = 0$입니다.
:::

:::hint
일반의 경우에는 $s$번째 성분이 $s$번째 활성 제약인 사상 $\Phi$를 만듭니다. 남는 성분은 $\Phi$의 $p$에서의 야코비 행렬이 가역이 되도록 고릅니다.
:::

:::hint
$F(y) = f(\Phi^{-1}(y))$로 두면 $f = F \circ \Phi$이므로 $\operatorname{grad} f(p)$는 $\Phi$의 성분 함수들의 편도함수 벡터의 일차결합입니다. 계수는 $F$의 편도함수입니다.
:::

:::proof
연속미분가능한 $\varphi : U \to \mathbb{R}$는 $U$의 모든 점에서 미분가능하고, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $\operatorname{grad} \varphi(x)$는 [[total-derivative|전미분]]의 (5)의 (ii)의 벡터이다.

**(1)의 존재.** 활성인 $i$를 $i_1 < \dots < i_k$라 하고 $r = k + l$로 둔다. $v_s = \operatorname{grad} g_{i_s}(p)$ ($1 \le s \le k$), $v_{k+j} = \operatorname{grad} h_j(p)$ ($1 \le j \le l$)라 하자. 제약 독립 조건에 의해 $v_1, \dots, v_r$은 일차독립이다. [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)에 의해 $r \le n$이고, $\mathbb{R}^n$의 벡터 $v_{r+1}, \dots, v_n$을 더해 기저 $v_1, \dots, v_n$을 만들 수 있다($r = 0$이면 아무 기저나 잡고, $r = n$이면 더할 것이 없다).

*좌표 바꾸기.* 성분 함수가
$$
\begin{aligned}
\Phi_s(x) &= g_{i_s}(x) & &(1 \le s \le k), \\
\Phi_{k+j}(x) &= h_j(x) & &(1 \le j \le l), \\
\Phi_s(x) &= \langle v_s, x - p \rangle & &(r < s \le n)
\end{aligned}
$$
인 사상 $\Phi : U \to \mathbb{R}^n$을 생각하자. 마지막 줄의 함수는 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)과 (3)에 의해 연속미분가능하고 그 편도함수의 벡터는 $v_s$이다. 따라서 연속미분가능한 사상의 (2)에 의해 $\Phi$는 연속미분가능하고, [[differentiation-rules-in-rn|전미분의 규칙]]의 (2)에 의해 $[D\Phi(p)]$의 $s$번째 행은 $v_s$이다. 활성인 $i$에서 $g_i(p) = 0$이고 $p \in D$이므로 $\Phi(p) = 0_{\mathbb{R}^n}$이다.

$[D\Phi(p)]$의 전치행렬은 열이 $v_1, \dots, v_n$이고 이 열은 기저이므로 [[invertible-matrix|가역행렬과 역행렬]]의 (3)에 의해 가역이다. $M$이 가역이고 $M^{-1}$이 역행렬이면 [[transpose|전치행렬]]의 (3)과 (4)에 의해 $(M^{-1})^TM^T = (MM^{-1})^T$와 $M^T(M^{-1})^T = (M^{-1}M)^T$가 모두 단위행렬이므로 $M^T$도 가역이다. 따라서 $[D\Phi(p)]$는 가역이고 $D\Phi(p)$는 가역인 선형사상이다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해, $p \in V \subseteq U$인 열린집합 $V$와 열린집합 $\Omega = \Phi(V)$가 있어 $\Phi$는 $V$에서 $\Omega$로의 전단사를 주고, 그 역함수 $\Psi : \Omega \to V$는 $\mathbb{R}^n$으로의 사상으로 보아 연속미분가능하며 $\Psi(0_{\mathbb{R}^n}) = p$이다.

*작은 공 고르기.* $f$가 $p$에서 $D$ 위의 극소이므로 정의의 $\delta > 0$을 잡는다. $i$가 활성이 아니면 $g_i(p) < 0$이다. $g_i$는 연속이므로 양수 $\delta_i$가 있어 $\lVert x - p \rVert < \delta_i$인 모든 $x \in U$에서 $g_i(x) < 0$이다. $\delta$와 유한 개의 $\delta_i$ 가운데 가장 작은 것을 $\delta'$이라 하자. $\Psi$가 $0_{\mathbb{R}^n}$에서 연속이고 $\Omega$가 열린집합이므로, 양수 $\rho$가 있어 $\lVert y \rVert < \rho$인 모든 $y \in \mathbb{R}^n$에서 $y \in \Omega$이고 $\lVert \Psi(y) - p \rVert < \delta'$이다.

그런 $y$가 $s \le k$인 모든 $s$에서 $y_s \le 0$, $k < s \le r$인 모든 $s$에서 $y_s = 0$을 만족한다고 하자. $x = \Psi(y)$로 두면 $\Phi(x) = y$이므로 활성인 $i$에서 $g_i(x) \le 0$이고 모든 $j$에서 $h_j(x) = 0$이다. 활성이 아닌 $i$에서는 $\lVert x - p \rVert < \delta_i$이므로 $g_i(x) < 0$이다. 따라서 $x \in D$이고 $\lVert x - p \rVert < \delta$이므로 $f(p) \le f(x)$이다. $F : \Omega \to \mathbb{R}$를 $F(y) = f(\Psi(y))$로 정하면
$$
F(0_{\mathbb{R}^n}) \le F(y)
$$
이다. 이 부등식을 (가)라 하자.

*편도함수의 부호.* 연속미분가능한 사상의 규칙의 (6)에 의해 $F$는 연속미분가능하다. $c_s = \partial_sF(0_{\mathbb{R}^n})$이라 하고, $|t| < \rho$에서 $\alpha_s(t) = F(te_s)$라 하자. $c_s = \alpha_s'(0)$이다.

$r < s \le n$이면 $|t| < \rho$인 모든 $t$에서 $y = te_s$가 (가)의 조건을 만족한다. 따라서 $\alpha_s$는 $0$에서 최솟값을 갖고 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1)과 (3)에 의해 $c_s = 0$이다.

$1 \le s \le k$이면 $-\rho < t \le 0$인 $t$에서 $y = te_s$가 (가)의 조건을 만족한다. 그러므로 $-\rho < t < 0$에서 차분몫 $\dfrac{\alpha_s(t) - \alpha_s(0)}{t}$는 $0$ 이하이다. $c_s > 0$이라면 이 차분몫의 $0$에서의 극한이 $c_s$이므로, $0$에 충분히 가까운 $0$이 아닌 모든 $t$에서 차분몫이 $\dfrac{c_s}{2}$보다 커야 한다. 이것은 $t < 0$에서 모순이다. 따라서 $c_s \le 0$이다.

*원래 좌표로 돌아오기.* $x \in V$에서 $\Psi(\Phi(x)) = x$이므로 $f(x) = F(\Phi(x))$이다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $\operatorname{grad} f(p) = [D\Phi(p)]^Tc$이고, 여기서 $c = (c_1, \dots, c_n)$이다($V$로 제한해도 $p$에서의 편도함수는 같다). $[D\Phi(p)]^T$의 $s$번째 열은 $v_s$이고 $s > r$에서 $c_s = 0$이므로
$$
\begin{aligned}
\operatorname{grad} f(p) &= \sum_{s=1}^{n} c_sv_s = \sum_{s=1}^{r} c_sv_s \\
&= \sum_{s=1}^{k} c_s \operatorname{grad} g_{i_s}(p) \\
&\qquad + \sum_{j=1}^{l} c_{k+j} \operatorname{grad} h_j(p)
\end{aligned}
$$
이다. $\lambda_{i_s} = -c_s$ ($1 \le s \le k$), 활성이 아닌 $i$에서 $\lambda_i = 0$, $\kappa_j = -c_{k+j}$로 두면 (i)이 성립하고, $c_s \le 0$이므로 (ii)가 성립한다. 활성이면 $g_i(p) = 0$이고 활성이 아니면 $\lambda_i = 0$이므로 (iii)이 성립한다.

**(1)의 유일성.** $\lambda_i, \kappa_j$와 $\lambda_i', \kappa_j'$이 모두 (i)과 (iii)을 만족한다고 하자. 활성이 아닌 $i$에서 $g_i(p) \ne 0$이므로 (iii)에 의해 $\lambda_i = \lambda_i' = 0$이다. (i)의 두 식을 빼면
$$
\begin{aligned}
&\sum_{s=1}^{k} (\lambda_{i_s} - \lambda_{i_s}')v_s \\
&\quad + \sum_{j=1}^{l} (\kappa_j - \kappa_j')v_{k+j} = 0_{\mathbb{R}^n}
\end{aligned}
$$
이고 $v_1, \dots, v_r$이 일차독립이므로 계수는 모두 $0$이다.

**(2)의 증명.** 극소이면 $m = 0$인 (1)이다. 극대이면 $-f$가 $p$에서 $D$ 위의 극소이므로, (1)에 의해 $-\operatorname{grad} f(p) + \sum_{j=1}^{l} \kappa_j' \operatorname{grad} h_j(p) = 0_{\mathbb{R}^n}$인 $\kappa_j'$이 있고 $\kappa_j = -\kappa_j'$으로 두면 된다. 유일성은 일차독립에서 나온다. 극소와 극대가 함께 성립해도 (2)의 식을 만족하는 열은 하나이다.

**(3)의 증명.** $x_1^2 + x_2^2 = 0$인 점은 $0_{\mathbb{R}^2}$뿐이다. $D$가 한 점이므로 $f$는 그 점에서 $D$ 위의 극소이다. $\operatorname{grad} f(0_{\mathbb{R}^2}) = (1, 0)$이고 $\operatorname{grad} h_1(x) = (2x_1, 2x_2)$이므로 $\operatorname{grad} h_1(0_{\mathbb{R}^2}) = (0, 0)$이다. 따라서 모든 $\kappa_1$에서 합은 $(1, 0)$이다. 한 항짜리 열 $(0, 0)$은 일차종속이므로 제약 독립 조건은 성립하지 않는다.

**(4)의 증명.** $U = \mathbb{R}^n$, $m = 0$, $l = 1$, $h_1(x) = \lVert x \rVert^2 - 1 = \sum_{j=1}^{n} x_j^2 - 1$로 두면 $D = \{x : h_1(x) = 0\}$이다. $q_A(x) = \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}x_jx_k$와 $h_1$은 좌표 함수의 합과 곱으로 만든 함수이므로 연속미분가능하다. 편도함수의 (5)와 (6)에 의해 $\partial_ih_1(x) = 2x_i$이고, $A$가 대칭이므로
$$
\begin{aligned}
\partial_iq_A(x) &= \sum_{k=1}^{n} a_{i,k}x_k + \sum_{j=1}^{n} a_{j,i}x_j \\
&= 2(Ax)_i
\end{aligned}
$$
이다. 곧 $\operatorname{grad} q_A(p) = 2Ap$이고 $\operatorname{grad} h_1(p) = 2p$이다. $\lVert p \rVert = 1$이므로 $2p \ne 0_{\mathbb{R}^n}$이고 한 항짜리 열 $2p$는 일차독립이다. (2)에 의해 $2Ap + 2\kappa_1p = 0_{\mathbb{R}^n}$인 실수 $\kappa_1$이 있고, $Ap = -\kappa_1p$이다. $p$와 내적하면 $q_A(p) = -\kappa_1\lVert p \rVert^2 = -\kappa_1$이다. 따라서 $Ap = q_A(p)p$이고, $p \ne 0_{\mathbb{R}^n}$이므로 $p$는 고유벡터이다.
:::

## 예시와 반례

:::example[직선 위에서 원점에 가장 가까운 점]
$\mathbb{R}^2$에서 $f(x) = x_1^2 + x_2^2$, $h_1(x) = x_1 + 2x_2 - 5$라 합시다. $\operatorname{grad} h_1(x) = (1, 2)$는 어디에서나 영벡터가 아니므로 제약 독립 조건은 언제나 성립합니다. $f$가 $p$에서 $D$ 위의 극소이면 $(2p_1, 2p_2) + \kappa_1(1, 2) = (0, 0)$이므로 $p = -\dfrac{\kappa_1}{2}(1, 2)$이고, $p_1 + 2p_2 = 5$에 넣으면 $\kappa_1 = -2$, $p = (1, 2)$입니다.

이 계산은 "극소인 점이 있다면 $(1, 2)$이다"까지만 말합니다. 실제로 최소라는 것은 따로 보입니다. $D$의 점은 $(1, 2) + t(2, -1)$의 꼴이고 $f$의 값은 $5 + 5t^2$입니다.
:::

:::example[활성인 부등식과 활성이 아닌 부등식]
$\mathbb{R}^2$에서 $f(x) = (x_1 - 2)^2 + x_2^2$, $g_1(x) = x_1^2 + x_2^2 - 1$, $g_2(x) = -x_1$이라 합시다. $D$는 단위원판의 오른쪽 절반이고, $f$는 점 $(2, 0)$까지의 거리의 제곱입니다. $x \in D$이면 $x_1 \le 1$이므로 $f(x) \ge (2 - x_1)^2 \ge 1 = f(1, 0)$이고, $p = (1, 0)$은 최소점입니다.

$p$에서 $g_1$은 활성이고 $g_2(p) = -1$이므로 $g_2$는 활성이 아닙니다. $\operatorname{grad} f(p) = (-2, 0)$, $\operatorname{grad} g_1(p) = (2, 0)$이므로 승수는 $\lambda_1 = 1$, $\lambda_2 = 0$입니다. $\lambda_1 > 0$은 원판의 가장자리가 $p$를 $(2, 0)$ 쪽으로 가지 못하게 막고 있다는 뜻입니다.
:::

:::example[단위구면 위의 최댓값과 고윳값]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$이면 $q_A(x) = 2x_1^2 + 2x_1x_2 + 2x_2^2$입니다. 단위원은 콤팩트이고 $q_A$는 연속이므로 최댓값과 최솟값을 갖는 점이 있고, (4)에 의해 그 점들은 $A$의 고유벡터입니다. 단위 고유벡터는 $\pm\dfrac{1}{\sqrt{2}}(1, 1)$과 $\pm\dfrac{1}{\sqrt{2}}(1, -1)$뿐이고 값은 각각 $3$과 $1$이므로, 최댓값은 $3$이고 최솟값은 $1$입니다.
:::

:::counterexample[뾰족한 점에서 승수가 없는 곡선]
$\mathbb{R}^2$에서 $f(x) = x_1$, $h_1(x) = x_2^2 - x_1^3$이라 합시다. $h_1(x) = 0$이면 $x_1^3 = x_2^2 \ge 0$이므로 $x_1 \ge 0$이고, $f$는 $(0, 0)$에서 $D$ 위의 최솟값 $0$을 갖습니다. 그런데 $\operatorname{grad} h_1(x) = (-3x_1^2, 2x_2)$는 $(0, 0)$에서 영벡터이고 $\operatorname{grad} f(0, 0) = (1, 0)$이므로, $\operatorname{grad} f + \kappa_1 \operatorname{grad} h_1 = 0$인 $\kappa_1$이 없습니다. (3)의 $D$는 점 하나였지만, 이 $D$는 $(0, 0)$에서 뾰족한 곡선입니다. 제약 집합이 한 점이 아니어도 제약 독립 조건 없이는 결론이 깨질 수 있습니다.
:::

:::counterexample[승수가 있어도 극소가 아닌 점]
(1)은 필요조건입니다. $\mathbb{R}^2$에서 $f(x) = x_1^3$, $h_1(x) = x_2$라 하면 $(0, 0)$에서 $\operatorname{grad} f = (0, 0)$이므로 $\kappa_1 = 0$이 (2)의 식을 만족합니다. 그러나 $D$는 $x_1$축이고 $f$는 축 위에서 $0$의 왼쪽에서 음수, 오른쪽에서 양수이므로 $(0, 0)$에서 극값을 갖지 않습니다.
:::

## 확인 질문

:::check[극대를 찾을 때 (1)의 (ii)의 부호는 어떻게 바뀌는가?]
$f$가 $p$에서 $D$ 위의 극대이면 $-f$가 극소입니다. (1)을 $-f$에 쓰면 $\lambda_i' \ge 0$인 승수로 $-\operatorname{grad} f(p) + \sum_{i=1}^{m} \lambda_i' \operatorname{grad} g_i(p) + \sum_{j=1}^{l} \kappa_j' \operatorname{grad} h_j(p) = 0$이 됩니다. 부호를 모두 바꾸면 (i)의 식이 성립하고 $\lambda_i = -\lambda_i' \le 0$입니다. 등식의 승수에는 부호 조건이 없으므로 등식만 있을 때는 극대와 극소의 조건이 같습니다.
:::

:::check[$n = 1$이고 $f(x) = x_1$, $g_1(x) = x_1^2$이면 $0$에서 (1)의 결론이 성립하는가?]
성립하지 않습니다. $D = \{0\}$이므로 $f$는 $0$에서 $D$ 위의 극소이지만, $\mathbb{R}^1$에서 $\operatorname{grad} f(0) = (1)$이고 $\operatorname{grad} g_1(0) = (0)$이므로 어떤 $\lambda_1$에서도 합이 $0$이 되지 않습니다. $g_1$은 활성인데 $\operatorname{grad} g_1(0)$이 영벡터라서 제약 독립 조건이 성립하지 않습니다. 이 예의 $f$와 $g_1$은 둘 다 볼록함수입니다.
:::
