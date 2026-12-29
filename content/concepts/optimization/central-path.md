---
title: 중심 경로
title_en: The Central Path
aliases: [중심 경로, 로그 장벽의 중심 경로, central path]
kind: theorem
field: optimization
msc: ["90C51", "90C05"]
level: undergrad
summary: 콤팩트 볼록집합에서 일차함수를 가장 작게 하는 문제에서, 목적함수의 t 배에 자기일치 장벽을 더한 함수의 최소점들이 이루는 곡선을 중심 경로라 한다. 매개변수가 t 인 점의 값은 최솟값보다 많아야 ν/t 크고, 경로 가까이의 점에서도 2ν/t 를 넘지 않는다. 로그 장벽에서는 경로의 점마다 라그랑주 쌍대 문제의 점이 따라오며 두 값의 차이는 정확히 m/t 이다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, compact-space, convex-set, self-concordant-barrier, heine-borel-in-rn, self-concordant-function, newton-decrement-and-quadratic-convergence, minimizers-of-closed-convex-functions, curves-and-mean-value-inequality, matrix, lagrange-dual-problem, saddle-points-and-kkt-conditions, first-order-optimality-and-normal-cone, growth-of-self-concordant-functions, rn-identifications-and-concatenation, hessian-matrix, continuously-differentiable-rules, implicit-function-theorem, continuously-differentiable-map, derivative-and-monotonicity]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "5.3.1 The barrier method p.319, 5.3.4 ν-self-concordant barriers, (5.10), (5.11) p.325, 5.3.5 Path-following scheme, Theorem 5.6 의 증명 p.327"
    checked: original
    note: "중심 경로의 정의는 5.3.1 에 있다. (2)의 위쪽 부등식은 (5.10)이고 출처는 증명하지 않고 다른 책을 가리킨다. (3)은 (5.11)의 계산을 따랐고, 상수 2 는 Theorem 5.6 의 증명에 나오는 어림이다."
  - ref: chewi-lectures-on-optimization
    loc: "13.2 Following the central path pp.133–134, 13.4 Convergence analysis, Lemma 13.16 과 증명 pp.138–139"
    checked: original
    note: "중심 경로의 정의와 (2), (3)의 논법이 여기에 있다. (4)와 (5)는 이 항목에서 증명을 새로 적은 것이다. (5)의 쌍대 문제는 이 사이트의 라그랑주 쌍대이다."
  - ref: khademi-azarshab-duality-zoo
    loc: "6.1 Linear programming duality, 식 (17) 과 그 뒤의 문단 p.18"
    checked: original
    note: "출처는 등식 꼴의 선형계획의 짝 (17)에서 두 문제가 모두 엄격히 가능하면 중심 경로의 점이 모든 j 에서 x_jr_j = µ 를 만족하고 두 값의 차가 nµ 라고 증명 없이 적는다. (5)는 부등식 꼴의 문제에서 µ = 1/t 로 둔 같은 꼴의 관계이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 [[compact-space|콤팩트]] [[convex-set|볼록집합]]이고 $\operatorname{Int} K \ne \emptyset$이며, $F : \operatorname{Int} K \to \mathbb{R}$는 $K$의 [[self-concordant-barrier|ν-자기일치 장벽]]이고, $c \in \mathbb{R}^n$은 영벡터가 아니다. $m_* = \min\{\langle c, y \rangle : y \in K\}$로 쓴다. 이 최솟값은 있다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)).

양수 $t$와 $x \in \operatorname{Int} K$에 대하여
$$
F_t(x) = t\langle c, x \rangle + F(x)
$$
로 정한다. $F_t : \operatorname{Int} K \to \mathbb{R}$는 비퇴화 [[self-concordant-function|자기일치 함수]]이고, 그 국소 노름은 모든 $t$에서 $F$의 국소 노름 $\lVert \cdot \rVert_x$와 같다. $\operatorname{dec}_{F_t}$는 [[newton-decrement-and-quadratic-convergence|뉴턴 감소량]]이다.

1. (중심 경로) 모든 $t > 0$에서 $F_t$는 [[minimizers-of-closed-convex-functions|최소점]]을 정확히 하나 갖는다. 이것을 $x(t)$로 쓴다. $x \in \operatorname{Int} K$가 $x(t)$인 것은 정확히 $tc + \operatorname{grad} F(x) = 0_{\mathbb{R}^n}$일 때이다. $t$에서의 값이 $x(t)$인 [[curves-and-mean-value-inequality|곡선]] $\{t \in \mathbb{R} : t > 0\} \to \mathbb{R}^n$을 $F$와 $c$의 **중심 경로**(central path)라 한다.
2. (경로 위의 값) 모든 $t > 0$에서
   $$
   0 < \langle c, x(t) \rangle - m_* \le \frac{\nu}{t}
   $$
   이다.
3. (경로 가까이의 값) $t > 0$, $x \in \operatorname{Int} K$이고 $\lambda = \operatorname{dec}_{F_t}(x) < 1$이면
   $$
   \begin{aligned}
   &\langle c, x \rangle - m_* \\
   &\quad \le \frac{1}{t}\left(\nu + \frac{\lambda(\lambda + \sqrt{\nu})}{1 - \lambda}\right)
   \end{aligned}
   $$
   이다. 특히 $\lambda \le \tfrac{1}{4}$이면 $\langle c, x \rangle - m_* \le \dfrac{2\nu}{t}$이다.
4. (매끈한 경로) 중심 경로는 연속미분가능하고 모든 $t > 0$에서 $x'(t) = -\operatorname{Hess} F(x(t))^{-1}c$이다. $\langle c, x(t) \rangle$는 $t$에 대하여 순감소한다.
5. (로그 장벽과 쌍대 문제) $m$이 자연수이고 $A$가 $i$번째 행이 $r_i$인 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$이며 $K = \{x \in \mathbb{R}^n : Ax \le b\}$가 콤팩트이고 모든 $i$에서 $s_i(x) = b_i - \langle r_i, x \rangle > 0$인 $x$가 있다고 하자. $F$는 부등식계 $Ax \le b$의 로그 장벽이고 $\nu = m$이다. $K$에서 $\langle c, x \rangle$를 가장 작게 하는 문제를, 집합이 $\mathbb{R}^n$, 목적함수가 $\langle c, x \rangle$, 부등식 조건이 $\langle r_i, x \rangle - b_i \le 0$ $(1 \le i \le m)$이고 등식 조건이 없는 [[lagrange-dual-problem|제약이 있는 최소화 문제]]로 적고(볼록계획 문제이다), $q : Q \to \mathbb{R}$를 그 쌍대함수라 하자. $t > 0$에서
   $$
   \lambda(t)_i = \frac{1}{t\,s_i(x(t))} \quad (1 \le i \le m)
   $$
   로 정한 $\lambda(t)$는 $Q$의 원소이고
   $$
   q(\lambda(t)) = \langle c, x(t) \rangle - \frac{m}{t}
   $$
   이다. 곧 $x(t)$에서의 목적함수의 값과 $\lambda(t)$에서의 쌍대함수의 값의 차이는 정확히 $\dfrac{m}{t}$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ be a compact convex set with $\operatorname{Int} K \ne \emptyset$, let $F : \operatorname{Int} K \to \mathbb{R}$ be a $\nu$-self-concordant barrier of $K$, and let $c \in \mathbb{R}^n$ be nonzero. Write $m_* = \min\{\langle c, y \rangle : y \in K\}$; this minimum exists.

For positive $t$ and $x \in \operatorname{Int} K$ define
$$
F_t(x) = t\langle c, x \rangle + F(x).
$$
$F_t : \operatorname{Int} K \to \mathbb{R}$ is a nondegenerate self-concordant function, and its local norm is the local norm $\lVert \cdot \rVert_x$ of $F$ for every $t$. $\operatorname{dec}_{F_t}$ is the Newton decrement.

1. (Central path) For every $t > 0$ the function $F_t$ has exactly one minimizer, denoted $x(t)$. A point $x \in \operatorname{Int} K$ is $x(t)$ if and only if $tc + \operatorname{grad} F(x) = 0_{\mathbb{R}^n}$. The curve $\{t \in \mathbb{R} : t > 0\} \to \mathbb{R}^n$ with value $x(t)$ at $t$ is called the **central path** of $F$ and $c$.
2. (Values on the path) For all $t > 0$,
   $$
   0 < \langle c, x(t) \rangle - m_* \le \frac{\nu}{t}.
   $$
3. (Values near the path) If $t > 0$, $x \in \operatorname{Int} K$ and $\lambda = \operatorname{dec}_{F_t}(x) < 1$, then
   $$
   \begin{aligned}
   &\langle c, x \rangle - m_* \\
   &\quad \le \frac{1}{t}\left(\nu + \frac{\lambda(\lambda + \sqrt{\nu})}{1 - \lambda}\right).
   \end{aligned}
   $$
   In particular, if $\lambda \le \tfrac{1}{4}$, then $\langle c, x \rangle - m_* \le \dfrac{2\nu}{t}$.
4. (Smoothness) The central path is continuously differentiable, and $x'(t) = -\operatorname{Hess} F(x(t))^{-1}c$ for all $t > 0$. The number $\langle c, x(t) \rangle$ is strictly decreasing in $t$.
5. (Logarithmic barriers and the dual problem) Let $m$ be a natural number, $A$ an $m \times n$ matrix with $i$-th row $r_i$, $b \in \mathbb{R}^m$, and suppose that $K = \{x \in \mathbb{R}^n : Ax \le b\}$ is compact and that there is $x$ with $s_i(x) = b_i - \langle r_i, x \rangle > 0$ for all $i$. Let $F$ be the logarithmic barrier of the system $Ax \le b$ and $\nu = m$. Write the problem of minimizing $\langle c, x \rangle$ over $K$ as the constrained minimization problem with set $\mathbb{R}^n$, objective $\langle c, x \rangle$, inequality constraints $\langle r_i, x \rangle - b_i \le 0$ $(1 \le i \le m)$ and no equality constraints (a convex program), and let $q : Q \to \mathbb{R}$ be its dual function. For $t > 0$ the vector $\lambda(t)$ defined by
   $$
   \lambda(t)_i = \frac{1}{t\,s_i(x(t))} \quad (1 \le i \le m)
   $$
   is an element of $Q$, and
   $$
   q(\lambda(t)) = \langle c, x(t) \rangle - \frac{m}{t}.
   $$
   That is, the difference between the value of the objective at $x(t)$ and the value of the dual function at $\lambda(t)$ is exactly $\dfrac{m}{t}$.
:::

## 직관

일차함수의 최솟값은 집합의 가장자리에서 이루어집니다. 그런데 뉴턴 방법은 가장자리를 다루지 못합니다. 그래서 문제를 조금 바꿉니다. 가장자리로 가면 끝없이 커지는 장벽 $F$를 더하면 최소점이 안쪽에 생깁니다. 두 가지 힘이 맞서는 것으로 볼 수 있습니다. $tc$는 목적함수를 낮추는 쪽으로 밀고, 장벽은 벽에서 떨어지라고 밉니다. 두 힘이 비기는 점이 $x(t)$입니다.

$t$를 키우면 목적함수의 힘이 세져서 $x(t)$는 가장자리의 최적해 쪽으로 다가갑니다. $\langle c, x(t) \rangle$는 계속 줄고, 최솟값과의 차이는 $\nu/t$ 이하입니다. 이 어림에 나오는 것은 집합의 크기나 모양이 아니라 장벽의 매개변수 $\nu$뿐입니다. [[self-concordant-barrier|자기일치 장벽]]의 (1)의 (i), 곧 접평면은 집합의 끝까지 가도 $\nu$ 넘게 오르지 않는다는 사실을 $t$로 나눈 것입니다.

경로 위의 점을 정확히 계산할 필요는 없습니다. (3)은 감소량이 $\tfrac{1}{4}$ 이하인 점이면 어림이 두 배로만 늘어난다고 말합니다.

로그 장벽에서는 덤이 있습니다. 비기는 조건 $tc + \sum_i r_i/s_i = 0$을 $t$로 나누면 $c + A^T\lambda(t) = 0$이 되어, $x(t)$를 구하는 순간 쌍대 문제의 점 $\lambda(t)$도 함께 얻습니다. 쌍대함수의 값은 최솟값보다 클 수 없으므로 $\lambda(t)$는 $x(t)$가 얼마나 좋은지를 보여 주는 증명서입니다. [[saddle-points-and-kkt-conditions|KKT 조건]]과 견주면 다른 것은 상보성 하나입니다. 최적해에서는 $\lambda_is_i = 0$이어야 하는데, 경로 위에서는 모든 $i$에서 $\lambda(t)_is_i(x(t)) = 1/t$입니다. 이 작은 어긋남 $m$개를 더한 것이 $m/t$입니다.

## 증명

:::idea
(2)와 (3)은 $tc = \operatorname{grad} F_t(x) - \operatorname{grad} F(x)$로 바꾸어 두 항을 따로 누릅니다. $\operatorname{grad} F$의 몫은 장벽의 부등식이, $\operatorname{grad} F_t$의 몫은 감소량이 누릅니다. (4)는 $tc + \operatorname{grad} F(x) = 0$을 $x$에 대하여 푸는 음함수 정리입니다.
:::

:::hint
(2)에서 $y \in K$가 $\langle c, y \rangle = m_*$인 점이면 $t(\langle c, x(t) \rangle - m_*)$는 $\operatorname{grad} F(x(t))$로 어떻게 쓸 수 있을까요?
:::

:::hint
(5)에서는 $q(\lambda) = -\langle b, \lambda \rangle$입니다. $b_i = s_i(x) + \langle r_i, x \rangle$를 넣어 보세요.
:::

:::proof
"자기일치 (n)", "장벽 (n)", "감소량 (n)"은 자기일치 함수, 자기일치 장벽, [[newton-decrement-and-quadratic-convergence|뉴턴 감소량과 이차 수렴]]의 번호이다. 콤팩트 집합은 닫혀 있고 유계이다. $F_t$의 성질은 자기일치 (4)의 (i), (iv)에서 배수를 $1$로 둔 것이고, [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)에 의해 $\operatorname{grad} F_t(x) = tc + \operatorname{grad} F(x)$이다.

**(1).** [[growth-of-self-concordant-functions|자기일치 함수의 어림]]의 (4)에 의해 $F_t$는 닫힌 볼록함수이고 정의역 $\operatorname{Int} K$는 공집합이 아니고 유계이므로 닫힌 볼록함수의 최소점의 (1)에 의해 최소점이 있다. 감소량 (3)에 의해 하나뿐이고, 감소량 (1)의 (iii)에 의해 최소점인 것은 정확히 그래디언트가 영벡터일 때이다.

**(2).** $\langle c, y \rangle = m_*$인 $y \in K$를 잡는다. $tc = -\operatorname{grad} F(x(t))$와 장벽 (1)의 (i)에 의해
$$
\begin{aligned}
&t(\langle c, x(t) \rangle - m_*) \\
&\quad = \langle \operatorname{grad} F(x(t)), y - x(t) \rangle \le \nu
\end{aligned}
$$
이다. 또 $x(t) \in \operatorname{Int} K$이므로 $x(t) - \varepsilon c \in K$인 양수 $\varepsilon$이 있고, $c \ne 0_{\mathbb{R}^n}$이므로 $m_* \le \langle c, x(t) \rangle - \varepsilon\lVert c \rVert^2 < \langle c, x(t) \rangle$이다.

**(3).** 감소량 (3)에 의해 $r = \lVert x(t) - x \rVert_x \le \lambda(1 - \lambda)^{-1}$이다. $tc = \operatorname{grad} F_t(x) - \operatorname{grad} F(x)$이므로 감소량 (1)의 (ii)와 장벽의 정의에 의해
$$
\begin{aligned}
&t\langle c, x - x(t) \rangle \\
&\quad \le (\lambda + \sqrt{\nu})\,r \le \frac{\lambda(\lambda + \sqrt{\nu})}{1 - \lambda}
\end{aligned}
$$
이다. (2)와 더하면 첫 부등식이다. $\lambda \le \tfrac{1}{4}$이면 $\lambda(1 - \lambda)^{-1} \le \tfrac{1}{3}$이고, 장벽 (1)의 (iii)에 의해 $\nu \ge 1$이므로 $\sqrt{\nu} \le \nu$이다. 따라서 괄호 안은
$$
\begin{aligned}
&\nu + \frac{1}{3}\left(\frac{1}{4} + \sqrt{\nu}\right) \\
&\quad \le \nu + \frac{\nu}{12} + \frac{\nu}{3} \le 2\nu
\end{aligned}
$$
이하이다.

**(4).** $\mathbb{R}^{1+n}$의 부분집합 $U = \{te_1 \frown y : t > 0,\ y \in \operatorname{Int} K\}$는 열린집합이다([[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (vi)). $\Phi(te_1 \frown y) = tc + \operatorname{grad} F(y)$로 정한 $\Phi : U \to \mathbb{R}^n$의 $\ell$번째 성분은 $tc_\ell + \partial_\ell F(y)$이고, [[hessian-matrix|헤세 행렬]]의 (1)에 의해 $\partial_\ell F$가 연속미분가능하므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (2), (3), (6)에 의해 $\Phi$는 연속미분가능하다. $\Phi$의 전미분에서 $\mathbb{R}^1$ 쪽 부분은 $e_1$을 $c$로 보내고, $\mathbb{R}^n$ 쪽 부분의 행렬은 $\operatorname{Hess} F(y)$이다. 이 행렬은 양의 정부호이므로 가역이다.

$t_0 > 0$이라 하자. $\Phi(t_0e_1 \frown x(t_0)) = 0_{\mathbb{R}^n}$이므로 [[implicit-function-theorem|음함수 정리]]의 (1)에 의해 $t_0e_1$을 품는 열린집합 $W \subseteq \mathbb{R}^1$과 연속미분가능한 $g : W \to \mathbb{R}^n$이 있어, 모든 $te_1 \in W$에서 $te_1 \frown g(te_1) \in U$이고 $tc + \operatorname{grad} F(g(te_1)) = 0_{\mathbb{R}^n}$이다. (1)에 의해 $g(te_1) = x(t)$이다. 따라서 [[continuously-differentiable-map|연속미분가능한 사상]]의 (4)에 의해 중심 경로는 $t_0$을 품는 어떤 열린구간에서 연속미분가능하고, 음함수 정리의 (2)에 의해 $x'(t_0) = -\operatorname{Hess} F(x(t_0))^{-1}c$이다. $t_0$은 임의이다.

$H = \operatorname{Hess} F(x(t))$, $u = H^{-1}c$로 쓰면 $\langle c, x(t) \rangle$의 도함수는 $-\langle c, u \rangle = -\langle Hu, u \rangle$이다. $c \ne 0_{\mathbb{R}^n}$이므로 $u \ne 0_{\mathbb{R}^n}$이고 이 수는 음수이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순감소한다.

**(5).** $K$가 유계이고 자기일치 (5)의 (i), (ii)에 의해 $F$는 $\operatorname{Int} K$에서 자기일치이므로, 자기일치 (2)의 (ii)에 의해 비퇴화이다. 자기일치 (5)의 (iii)에 의해 행들은 $\mathbb{R}^n$을 생성하고, 장벽 (3)의 (ii)에 의해 $F$는 $K$의 $m$-자기일치 장벽이다.

$x = x(t)$, $\lambda = \lambda(t)$로 쓰자. $s_i(x) > 0$이므로 $\lambda_i > 0$이다. 자기일치 (5)의 (ii)의 그래디언트의 식을 $tc + \operatorname{grad} F(x) = 0_{\mathbb{R}^n}$에 넣고 $t$로 나누면
$$
c + \lambda_1r_1 + \cdots + \lambda_mr_m = 0_{\mathbb{R}^n}
$$
곧 $A^T\lambda = -c$이다. 제약이 있는 최소화 문제와 라그랑주 쌍대의 (4)의 (i)을 $c$ 대신 $-c$로 쓰면 $\lambda \in Q$이고 $q(\lambda) = -\langle b, \lambda \rangle$이다. $b_i = s_i(x) + \langle r_i, x \rangle$이고 $\lambda_is_i(x) = t^{-1}$이므로
$$
\begin{aligned}
q(\lambda) &= -\sum_{i=1}^{m} \lambda_is_i(x) - \langle A^T\lambda, x \rangle \\
&= -\frac{m}{t} + \langle c, x \rangle
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[구간의 중심 경로]
$K = [0, 1]$에서 $x$를 가장 작게 합시다. 로그 장벽은 $F(x) = -\ln x - \ln(1 - x)$이고 $\nu = 2$, 최솟값은 $0$입니다. 비기는 조건 $t - 1/x + 1/(1 - x) = 0$은 $tx^2 - (t + 2)x + 1 = 0$이고, $(0, 1)$에 있는 근은
$$
x(t) = \frac{2}{t + 2 + \sqrt{t^2 + 4}}
$$
입니다. $t$가 $0$에 가까우면 해석적 중심 $1/2$에 가깝고, $t = 10$이면 약 $0.0901$, $t = 100$이면 약 $0.0099$입니다. $t\,x(t)$는 $1$보다 작으므로 (2)의 어림 $2/t$는 여기서 두 배 넘게 넉넉합니다.
:::

:::example[같은 예의 쌍대 문제의 점]
위의 예에서 부등식은 $-x \le 0$과 $x \le 1$이므로 $\lambda(t)_1 = 1/(t\,x(t))$, $\lambda(t)_2 = 1/(t(1 - x(t)))$입니다. $c + A^T\lambda = 0$은 $1 - \lambda_1 + \lambda_2 = 0$이고 $q(\lambda) = -\lambda_2$입니다. $t = 10$이면 $\lambda_2$는 약 $0.1099$이고, $x(10) - q(\lambda(10))$은 약 $0.0901 + 0.1099 = 0.2$로 $m/t = 2/10$과 같습니다. 최솟값을 모르는 사람도 이 두 수에서 최솟값이 $-0.11$과 $0.0901$ 사이에 있다는 것을 압니다.
:::

:::counterexample[유계가 아닌 집합]
$K = \{x \in \mathbb{R} : x \ge 0\}$, $F(x) = -\ln x$, $c = -1$이면 $F_t(x) = -tx - \ln x$는 순감소하므로 최소점이 없습니다. 이 $K$에서는 $-x$도 최솟값을 갖지 않습니다. $K$가 콤팩트라는 가정은 (1)에서 쓰입니다.
:::

## 확인 질문

:::check[목적함수가 없을 때]
$c = 0_{\mathbb{R}^n}$이면 중심 경로에 해당하는 것은 무엇입니까? 어느 결론이 깨집니까?

---

모든 $t$에서 $F_t = F$이므로 최소점은 늘 해석적 중심입니다. 경로가 한 점에 머물러 (4)의 순감소가 깨지고, $\langle c, x \rangle$가 늘 $0$이므로 (2)의 왼쪽 부등호 $<$도 깨집니다.
:::

:::check[정확도에서 매개변수로]
부등식 $30$개로 적은 콤팩트한 다면체에서 최솟값과의 차이가 $0.001$ 이하인 점을 얻으려면 로그 장벽의 중심 경로에서 $t$를 얼마로 잡으면 충분합니까? 경로 위의 점이 아니라 감소량이 $\tfrac{1}{4}$ 이하인 점이면 어떻습니까?

---

$\nu = 30$이므로 (2)에서 $30/t \le 0.001$, 곧 $t = 30000$이면 충분합니다. 감소량이 $\tfrac{1}{4}$ 이하인 점만 알면 (3)에서 $60/t \le 0.001$, 곧 $t = 60000$이면 충분합니다.
:::
