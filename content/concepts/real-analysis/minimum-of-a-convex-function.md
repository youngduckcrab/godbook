---
title: 볼록함수의 최솟값
title_en: Minima of Convex Functions
aliases: [볼록함수의 최솟점, 극소이면 최소, 이차함수의 최솟값, local minimum is global, minimizer of a convex function]
kind: theorem
field: real-analysis
msc: ["26B25", "90C25"]
level: undergrad
summary: 볼록함수가 한 점에서 극소이면 그 점에서 최솟값을 갖는다. 최솟값을 갖는 점 전체는 볼록집합이고, 순볼록이면 그런 점은 많아야 하나이다. 열린 볼록집합에서는 미분가능한 점에서 최솟값을 갖는 것이 편도함수가 모두 0 인 것과 같다.
requires: [real-function-space, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, matrix, matrix-vector-product, self-adjoint-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, quadratic-form, positive-definite-matrix, open-set-in-metric-space, euclidean-metric-on-rn, total-derivative, partial-derivative, interior-extremum, extreme-value-theorem, local-extremum-and-partial-derivatives, exponential-function, convex-set, convex-function, convexity-by-derivatives, convexity-by-hessian]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "2.2절 convex functions, Definition 2.14, Proposition 2.15 (p.22), Theorem 2.16 (p.23)"
    checked: original
    note: "출처의 Definition 2.14 는 점 x* 를 최소라 부르고, 이 항목은 '점에서 최솟값을 갖는다'라고 적는다. (3)에서 편도함수가 모두 0 이면 최소라는 방향은 Proposition 2.15 이다. 출처의 진술에는 f 가 볼록이라는 말이 없지만, 증명은 'By the first-order characterization of convexity'로 시작해 볼록을 쓴다. 최소이면 기울기가 0 이라는 방향은 Theorem 2.16 이고, 출처는 x* 가 정의역의 내부에 있다고 가정한다. 이 항목은 정의역이 열린집합이라고 가정한다."
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/Convex/Function.lean:870 (StrictConvexOn.eq_of_isMinOn); Mathlib/Analysis/Convex/Deriv.lean:695–711 (isMinOn_of_leftDeriv_nonpos_of_rightDeriv_nonneg 등)"
    checked: original
    note: "(2)의 순볼록 부분은 StrictConvexOn.eq_of_isMinOn 이고 증명도 두 최솟점의 가운데 점을 쓴다. Deriv.lean 의, 한 변수의 미분계수로 최소를 판정하는 보조정리들은 (3)과 견줄 수 있다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$V$는 [[inner-product-space|내적공간]]이고 $\lVert \cdot \rVert$는 그 [[norm-in-inner-product-space|노름]]이다. 볼록과 순볼록은 [[convex-function|볼록함수]]의 것이다. $K \subseteq V$는 볼록집합이고 $f : K \to \mathbb{R}$는 함수이며 $p \in K$이다. $V = \mathbb{R}$이면 노름은 절댓값이다(내적공간의 노름의 (8)). $n$은 자연수이고, $V = \mathbb{R}^n$일 때는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다.

$f$가 $p$에서 **최솟값을 갖는다**는 것은 정확히 모든 $x \in K$에서 $f(p) \le f(x)$일 때이다. $f$가 $p$에서 **극소**라는 것은 정확히, 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in K$에서 $f(p) \le f(x)$일 때이다. $V = \mathbb{R}^n$이고 $K$가 열린집합이면 이 극소는 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 극소와 같은 조건이고, $V = \mathbb{R}$이면 [[interior-extremum|극값에서 미분계수는 0 이다]]의 극소와 같은 조건이다.

다음이 성립한다.

1. (극소이면 최소) $f$가 볼록이고 $p$에서 극소이면, $f$는 $p$에서 최솟값을 갖는다.
2. (최솟값을 갖는 점 전체) $f$가 볼록이면 $f$가 최솟값을 갖는 점 전체의 집합은 볼록집합이다. 이 집합은 공집합일 수 있다. $f$가 순볼록이면 이 집합의 원소는 많아야 하나이다.
3. (편도함수로 판정) $V = \mathbb{R}^n$이고 $K$가 $\mathbb{R}^n$의 열린집합이고 $f$가 볼록이며 $p$에서 [[total-derivative|미분가능]]하다고 하자. $f$가 $p$에서 최솟값을 갖는 것은 정확히 모든 $j \in \{1, \dots, n\}$에서 $\partial_j f(p) = 0$일 때이다.
4. (이차함수) $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]]이고 $b \in \mathbb{R}^n$이며 $c$가 실수이고, $q : \mathbb{R}^n \to \mathbb{R}$를 $q(x) = q_A(x) + \langle b, x \rangle + c$로 정하자. $q_A$는 [[quadratic-form|이차형식]]이고 양의 준정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다.
   - (i) 모든 $p, h \in \mathbb{R}^n$에서 $q(p + h) = q(p) + \langle 2Ap + b, h \rangle + q_A(h)$이다.
   - (ii) $q$가 $p$에서 최솟값을 갖는 것은 정확히 $A$가 양의 준정부호이고 $2Ap + b = 0$일 때이다. $A$가 양의 정부호이면 $q$가 최솟값을 갖는 점이 정확히 하나 있다.
:::

:::english
Let $V$ be an inner product space and $\lVert \cdot \rVert$ its norm. Convex and strictly convex are as in the entry on convex functions. Let $K \subseteq V$ be a convex set, $f : K \to \mathbb{R}$ a function and $p \in K$. If $V = \mathbb{R}$, the norm is the absolute value (by (8) of the entry on the norm in an inner product space). Let $n$ be a natural number; when $V = \mathbb{R}^n$ we give it the standard inner product and the Euclidean metric.

We say that $f$ **attains its minimum at $p$** exactly when $f(p) \le f(x)$ for all $x \in K$. We say that $f$ has a **relative minimum at $p$** exactly when there is a positive number $\delta$ such that $f(p) \le f(x)$ for all $x \in K$ with $\lVert x - p \rVert < \delta$. If $V = \mathbb{R}^n$ and $K$ is open, this is the same condition as a relative minimum in the entry on extrema and partial derivatives, and if $V = \mathbb{R}$, it is the same condition as a relative minimum in the entry on derivatives at extrema.

The following hold.

1. (Relative minimum implies minimum) If $f$ is convex and has a relative minimum at $p$, then $f$ attains its minimum at $p$.
2. (The set of points where the minimum is attained) If $f$ is convex, the set of all points at which $f$ attains its minimum is a convex set. This set may be empty. If $f$ is strictly convex, this set has at most one element.
3. (Test by partial derivatives) Let $V = \mathbb{R}^n$, let $K$ be an open subset of $\mathbb{R}^n$ and let $f$ be convex and differentiable at $p$. Then $f$ attains its minimum at $p$ exactly when $\partial_j f(p) = 0$ for all $j \in \{1, \dots, n\}$.
4. (Quadratic functions) Let $A$ be an $n \times n$ symmetric matrix, $b \in \mathbb{R}^n$ and $c$ a real number, and define $q : \mathbb{R}^n \to \mathbb{R}$ by $q(x) = q_A(x) + \langle b, x \rangle + c$. Here $q_A$ is the quadratic form and positive semidefinite is as in the entry on positive definite matrices.
   - (i) For all $p, h \in \mathbb{R}^n$, $q(p + h) = q(p) + \langle 2Ap + b, h \rangle + q_A(h)$.
   - (ii) $q$ attains its minimum at $p$ exactly when $A$ is positive semidefinite and $2Ap + b = 0$. If $A$ is positive definite, there is exactly one point at which $q$ attains its minimum.
:::

## 직관

산길에서 주위를 둘러보아 더 낮은 곳이 없다고 해서 그곳이 가장 낮은 골짜기인 것은 아닙니다. 산 너머에 더 깊은 골짜기가 있을 수 있습니다. 볼록함수에서는 그런 일이 없습니다. 멀리 $x$에 더 낮은 곳이 있다면, $p$에서 $x$로 곧장 가는 길의 그래프는 $p$에서 $x$로 내려가는 막대보다 높지 않으므로 $p$를 떠나자마자 낮아집니다. 그러면 $p$는 극소가 아닙니다.

그래서 볼록함수에서는 편도함수가 $0$인 점을 찾는 것으로 최솟값을 찾는 일이 끝납니다. 일반 함수라면 그런 점이 극대이거나 극대도 극소도 아닐 수 있어 더 따져야 합니다.

순볼록은 최솟점이 둘 이상인 것을 막지만 최솟점이 있다는 것까지 주지는 않습니다(아래 반례의 $\exp$).

## 증명

:::idea
$p$가 극소일 때 $x$로 가는 선분에서 $p$에 아주 가까운 점을 잡아 극소의 부등식과 볼록의 부등식을 함께 쓴다. (4)의 (ii)에서는 $2Ap + b$의 반대 방향으로 조금 움직이면 값이 작아진다는 것을 본다.
:::

:::hint
$p$에서 $x$로 $t$만큼 간 점 $z$에서 $f(p) \le f(z) \le (1 - t)f(p) + tf(x)$이다. 여기서 $f(p) \le f(x)$를 끌어내 보라.
:::

:::hint
순볼록이고 최솟값을 갖는 점이 둘이면 그 가운데 점에서의 값은 어떤가?
:::

:::proof
**(1).** $\delta$를 극소의 조건에 나오는 양수라 하고 $x \in K$라 하자. $x = p$이면 등호이다. $x \ne p$이면 $0 < \lVert x - p \rVert$이므로 $t = \min\{1, \delta(2\lVert x - p \rVert)^{-1}\}$로 둘 수 있고 $0 < t \le 1$이다. $z = (1 - t)p + tx$는 $K$의 원소이고 $z - p = t(x - p)$이므로 $\lVert z - p \rVert = t\lVert x - p \rVert \le \delta/2 < \delta$이다. 따라서
$$
\begin{aligned}
f(p) &\le f(z) \\
&\le (1 - t)f(p) + tf(x)
\end{aligned}
$$
이고, 양쪽에서 $(1 - t)f(p)$를 빼면 $tf(p) \le tf(x)$이다. $0 < t$이므로 $f(p) \le f(x)$이다.

**(2).** $f$가 최솟값을 갖는 점이 없으면 그 집합은 공집합이고 볼록집합이다. $p$에서 최솟값을 가지면, $f$가 최솟값을 갖는 점 전체의 집합은 $\{x \in K : f(x) \le f(p)\}$이다. $f(x) \le f(p)$이면 모든 $y \in K$에서 $f(x) \le f(p) \le f(y)$이고, 거꾸로 $x$에서 최솟값을 가지면 $f(x) \le f(p)$이기 때문이다. [[convex-function|볼록함수]]의 (4)에 의해 이 집합은 볼록집합이다.

$f$가 순볼록이고 서로 다른 $p$, $p'$에서 최솟값을 갖는다고 하자. $f(p) = f(p')$이고, $w = \tfrac{1}{2}p + \tfrac{1}{2}p' \in K$에서 $f(w) < \tfrac{1}{2}f(p) + \tfrac{1}{2}f(p') = f(p)$이다. 이것은 $p$에서 최솟값을 갖는다는 것과 어긋난다.

**(3).** $f$가 $p$에서 최솟값을 가지면 $f(p)$는 상 $f(K)$의 최솟값이므로, [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (1)에 의해 $p$에서 극소이고 (3)에 의해 모든 $j$에서 $\partial_j f(p) = 0$이다. 거꾸로 모든 $\partial_j f(p)$가 $0$이면 [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (1)에 의해 모든 $x \in K$에서 $f(p) \le f(x)$이다.

**(4)의 (i).** $A$가 대칭행렬이므로 $\langle Ap, h \rangle = \langle Ah, p \rangle$이고
$$
\begin{aligned}
&q_A(p + h) \\
&\quad = \langle A(p + h), p + h \rangle \\
&\quad = q_A(p) + 2\langle Ap, h \rangle + q_A(h)
\end{aligned}
$$
이다. $\langle b, p + h \rangle + c = \langle b, p \rangle + c + \langle b, h \rangle$를 더하면 된다.

**(4)의 (ii).** $w = 2Ap + b$로 두자. $A$가 양의 준정부호이고 $w = 0$이면 (i)에 의해 모든 $h$에서 $q(p + h) = q(p) + q_A(h) \ge q(p)$이다. 모든 $x \in \mathbb{R}^n$는 $h = x - p$로 $p + h$ 꼴이므로 $q$는 $p$에서 최솟값을 갖는다.

거꾸로 $q$가 $p$에서 최솟값을 갖는다고 하자. (i)에 의해 모든 $h$에서 $0 \le \langle w, h \rangle + q_A(h)$이다.

- $A$가 양의 준정부호이다. $q_A(v) < 0$인 $v$가 있다고 하자. $q_A(-v) = q_A(v)$이고 $\langle w, v \rangle$와 $\langle w, -v \rangle$ 가운데 하나는 $0$ 이하이므로, $h$를 $v$나 $-v$로 잡으면 $\langle w, h \rangle + q_A(h) < 0$이다. 이것은 모순이다.
- $w = 0$이다. $w \ne 0$이라 하자. $a = q_A(w)$는 $0$ 이상이고 $s = \lVert w \rVert^2 (a + 1)^{-1}$은 양수이다. $h = -sw$이면 $\langle w, h \rangle + q_A(h) = -s\lVert w \rVert^2 + s^2 a = s(sa - \lVert w \rVert^2)$이고, $\lVert w \rVert^2 = s(a + 1)$이므로 이 값은 $-s^2 < 0$이다. 이것은 모순이다.

$A$가 양의 정부호이면 양의 정부호 행렬의 (2)의 (i)에 의해 양의 준정부호이고 (6)의 (i)에 의해 가역이므로, $2Ap + b = 0$인 $p$는 $p = -\tfrac{1}{2}A^{-1}b$ 정확히 하나이다.
:::

## 예시와 반례

:::example[이차함수의 최솟값]
$q(x) = 2x_1^2 + 2x_1x_2 + x_2^2 - 2x_1$은 $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $b = (-2, 0)$인 경우입니다. $q_A(x) = x_1^2 + (x_1 + x_2)^2$이므로 $A$는 양의 정부호입니다. $2Ap + b = 0$은 $4p_1 + 2p_2 = 2$, $2p_1 + 2p_2 = 0$이고 풀면 $p = (1, -1)$입니다. 최솟값은 $q(p) = 2 - 2 + 1 - 2 = -1$입니다.
:::

:::example[최솟점이 선분 하나를 이루는 볼록함수]
$f(x) = \max\{|x| - 1, 0\}$으로 정한 $f : \mathbb{R} \to \mathbb{R}$는 볼록함수의 (2)의 (ii)에 의해 볼록입니다. 최솟값은 $0$이고 최솟값을 갖는 점 전체는 $[-1, 1]$입니다. (2)의 말대로 볼록집합이고, $f$가 순볼록이 아니므로 원소가 여럿이어도 됩니다.
:::

:::counterexample[순볼록이지만 최솟값이 없는 $\exp$]
$\exp$는 $\mathbb{R}$에서 순볼록이고([[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (i)) 값이 모두 양수입니다. [[exponential-function|지수함수]]의 (4)에 의해 어떤 양수보다도 작은 값을 가지므로 어느 점에서도 최솟값을 갖지 않습니다. (2)의 "많아야 하나"는 하나도 없는 경우를 품습니다.
:::

:::counterexample[극소이지만 최솟값이 아닌 점이 있는 사차함수]
$f(x) = x^4 - 4x^2 + x$를 봅시다. 연속함수 $f$는 닫힌구간 $[0, 2]$에서 [[extreme-value-theorem|최솟값을 갖고]], $f(0) = 0$, $f(1) = -2$, $f(2) = 2$이므로 그 점은 $0$과 $2$가 아닙니다. 그래서 그 점에서 $f$는 극소입니다. $0 \le x \le 2$이면 $f(x) = (x^2 - 2)^2 - 4 + x \ge -4$인데 $f(-1) = -4$이고 $f(-\tfrac{3}{2}) = \tfrac{81}{16} - 9 - \tfrac{3}{2} = -\tfrac{87}{16} < -5$입니다. 따라서 $[0, 2]$ 안의 극소인 점에서 $f$는 $\mathbb{R}$ 전체의 최솟값을 갖지 않습니다.
:::

## 확인 질문

:::check[볼록함수가 정의역의 끝점에서 최솟값을 가지면 그 점의 미분계수도 $0$인가?]
아닐 수 있습니다. $[0, 1]$ 위의 $f(x) = x$는 볼록이고 $0$에서 최솟값을 갖지만 $0$에서의 미분계수는 $1$입니다. (3)은 정의역이 열린집합이라고 가정합니다.
:::

:::check[$A$가 양의 준정부호이면 $q$는 늘 최솟값을 갖는가?]
아닙니다. $A$가 영행렬이고 $b \ne 0$이면 $2Ap + b = b \ne 0$이므로 (4)의 (ii)를 만족하는 $p$가 없습니다. 이때 $q(x) = \langle b, x \rangle + c$는 아래로 얼마든지 작아집니다. $A$가 양의 정부호이면 $A$가 가역이므로 그런 일이 없습니다.
:::
