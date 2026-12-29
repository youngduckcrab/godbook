---
title: 라그랑주 쌍대로 푸는 세 문제
title_en: Three Problems Solved by Lagrange Duality
aliases: [최소 노름 해, 물 채우기, 확률 단체로의 사영, 라그랑주 쌍대의 예, minimum norm solution, water-filling, projection onto the probability simplex, examples of Lagrange duality]
kind: proposition
field: optimization
msc: ["90C25", "90C46", "15A06"]
level: undergrad
summary: "연립방정식의 해 가운데 노름이 가장 작은 것, 정해진 양을 로그의 합이 가장 크도록 나누는 물 채우기, 성분이 0 이상이고 합이 1 인 벡터 전체로의 사영을 KKT 조건으로 푼다. 뒤의 두 문제는 수면의 높이에 해당하는 수 하나를 찾는 문제로 줄고, 그 수는 유한개의 평균 가운데 가장 작은 것이다. 사영 문제에서는 등식만 승수로 옮겨 변수가 하나인 쌍대 문제로 푸는 것도 보인다."
requires: [set, subset, finite-set, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, finite-sum-of-reals, natural-logarithm, convexity-by-derivatives, matrix, transpose, matrix-vector-product, invertible-matrix, kernel-and-range, kernel-of-transpose-product, linear-independence, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, partial-derivative, total-derivative, continuously-differentiable-map, continuously-differentiable-rules, convex-set, convex-function, minimum-of-a-convex-function, polyhedron, matrix-game, projection-onto-a-closed-convex-set, first-order-optimality-and-normal-cone, lagrange-dual-problem, slater-condition-and-strong-duality, saddle-points-and-kkt-conditions]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "C Worked examples, Example C.6, p.54; 4.3 Strong duality and KKT conditions, Property 4.14, p.11"
    checked: original
    note: "Example C.6 은 두 흐름이 용량 2 인 한 연결을 나누어 쓰며 log(1 + r₁) + log(1 + r₂) 를 가장 크게 하는 문제를, 용량의 제약만 승수로 옮겨 흐름마다 따로 푼다. (3)은 항이 n 개이고 로그 안의 상수가 저마다 다르며 흐름마다의 상한이 없는 비슷한 문제이고, (5)는 등식만 승수로 옮겨 성분마다 따로 푸는 같은 방법을 사영에 쓴 것이다. Property 4.14 는 KKT 조건을 만족하면 최적이라는 진술이다. 이 항목의 증명은 출처의 것이 아니다."
  - ref: chewi-lectures-on-optimization
    loc: "10 의 연습문제 Exercise 10.4, p.88"
    checked: original
    note: "확률 벡터의 집합으로 사영할 때 합으로 나누기만 하면 되는 것은 거리를 엔트로피에서 나온 브레그만 발산으로 바꾸었을 때라는 것을 증명하게 하는 문제이다. 유클리드 거리에서는 그렇지 않다는 것이 이 항목의 반례 '음수를 $0$으로 바꾸고 합으로 나누기'이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 문제와 승수의 쌍 $(\lambda, \kappa)$, 쌍대함수 $q : Q \to \mathbb{R}$, 최적해는 [[lagrange-dual-problem|제약이 있는 최소화 문제와 라그랑주 쌍대]]의 것이고, KKT 조건은 [[saddle-points-and-kkt-conditions|라그랑지언의 안장점과 KKT 조건]]의 것이다. $\operatorname{Mix}_n$은 성분이 $0$ 이상이고 합이 $1$인 $x \in \mathbb{R}^n$ 전체의 집합이고([[matrix-game|행렬 게임]]), $\operatorname{near}_K(z)$는 닫힌 볼록집합 $K$에서 $z$에 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이다.

1. (노름이 가장 작은 해) $l$이 자연수이고 $A$가 $l \times n$ [[matrix|행렬]], $b \in \mathbb{R}^l$이며 $Ax = b$인 $x \in \mathbb{R}^n$이 있다고 하자. $K = \mathbb{R}^n$이고 $m = 0$이며 등식이 $Ax = b$일 때 $f(x) = \tfrac{1}{2}\lVert x \rVert^2$을 최소화하는 문제를 생각하자. $A$의 행이 [[linear-independence|일차독립]]이라고 가정하지 않는다.
   - (i) $Q = \mathbb{R}^l$이고 $q(\kappa) = -\tfrac{1}{2}\lVert A^T\kappa \rVert^2 - \langle b, \kappa \rangle$이다.
   - (ii) 최적해는 정확히 하나이다. 그것을 $p$라 하면, $x = p$인 것은 정확히 $Ax = b$이고 $x = -A^T\kappa$인 $\kappa \in \mathbb{R}^l$이 있을 때이다.
   - (iii) 쌍대 문제의 최적해 전체의 집합은 $\{\kappa \in \mathbb{R}^l : AA^T\kappa = -b\}$이고 공집합이 아니다. 이 집합의 모든 $\kappa$에서 $-A^T\kappa = p$이다. 원소가 하나인 것은 정확히 $A$의 행이 일차독립일 때이고, 이때 $AA^T$는 [[invertible-matrix|가역]]이며 $p = A^T(AA^T)^{-1}b$이다.
2. (수면의 높이) $a \in \mathbb{R}^n$이면
   $$
   \sum_{i=1}^{n} \max\{\tau - a_i, 0\} = 1
   $$
   인 실수 $\tau$가 정확히 하나 있다. $\{1, \dots, n\}$의 공집합이 아닌 부분집합 $I$에 대하여 $|I|$를 그 원소의 개수라 하고
   $$
   \tau_I = \frac{1}{|I|}\Bigl(1 + \sum_{i \in I} a_i\Bigr)
   $$
   라 하면, $\tau$는 이 $\tau_I$들 가운데 최솟값이다. $a_1 \le \cdots \le a_n$이면
   $$
   \begin{aligned}
   &\tau = \min\Bigl\{\frac{1 + a_1 + \cdots + a_k}{k} : \\
   &\qquad 1 \le k \le n\Bigr\}
   \end{aligned}
   $$
   이다.
3. (물 채우기) $a \in \mathbb{R}^n$이고 모든 $i$에서 $a_i > 0$이라 하자. $\operatorname{Mix}_n$ 위에서
   $$
   \sum_{i=1}^{n} \ln(a_i + x_i)
   $$
   를 가장 크게 하는 $x$는 정확히 하나이고, 그것은 (2)의 $\tau$에 대하여 $x_i = \max\{\tau - a_i, 0\}$인 $x$이다.
4. ($\operatorname{Mix}_n$으로의 사영) $z \in \mathbb{R}^n$이라 하자. $\sum_{i=1}^{n} \max\{z_i - \theta, 0\} = 1$인 실수 $\theta$가 정확히 하나 있고, $\operatorname{near}_{\operatorname{Mix}_n}(z)$의 $i$번째 성분은 $\max\{z_i - \theta, 0\}$이다. $z_1 \ge \cdots \ge z_n$이면
   $$
   \begin{aligned}
   &\theta = \max\Bigl\{\frac{z_1 + \cdots + z_k - 1}{k} : \\
   &\qquad 1 \le k \le n\Bigr\}
   \end{aligned}
   $$
   이다. 특히 (3)의 $x$는 $\operatorname{near}_{\operatorname{Mix}_n}(-a)$이다.
5. (등식만 승수로 옮기기) $z \in \mathbb{R}^n$이고 $K = \{x \in \mathbb{R}^n : x \ge 0\}$, $f(x) = \tfrac{1}{2}\lVert x - z \rVert^2$, $m = 0$이며 등식이 $x_1 + \cdots + x_n = 1$ 하나라 하자. 이 문제의 최적해는 $\operatorname{near}_{\operatorname{Mix}_n}(z)$이다. 또 $Q = \mathbb{R}$이고 모든 실수 $\kappa$에서
   $$
   \begin{aligned}
   &q(\kappa) = \frac{1}{2}\lVert z \rVert^2 - \kappa \\
   &\quad - \frac{1}{2}\sum_{i=1}^{n} \bigl(\max\{z_i - \kappa, 0\}\bigr)^2
   \end{aligned}
   $$
   이다. 쌍대 문제의 최적해는 (4)의 $\theta$ 하나이고 쌍대 틈은 $0$이다.
:::

:::english
$n$ is a natural number. The problem, pairs of multipliers $(\lambda, \kappa)$, the dual function $q : Q \to \mathbb{R}$ and optimal solutions are those of the entry on constrained minimization and the Lagrange dual, and the KKT conditions are those of the entry on saddle points of the Lagrangian. $\operatorname{Mix}_n$ is the set of all $x \in \mathbb{R}^n$ whose components are at least $0$ and have sum $1$ (the entry on matrix games), and $\operatorname{near}_K(z)$ is the point of a closed convex set $K$ nearest to $z$.

1. (The solution of least norm) Let $l$ be a natural number, $A$ an $l \times n$ matrix and $b \in \mathbb{R}^l$, and suppose there is $x \in \mathbb{R}^n$ with $Ax = b$. Consider the problem of minimizing $f(x) = \tfrac{1}{2}\lVert x \rVert^2$ with $K = \mathbb{R}^n$, $m = 0$ and the equalities $Ax = b$. We do not assume that the rows of $A$ are linearly independent.
   - (i) $Q = \mathbb{R}^l$ and $q(\kappa) = -\tfrac{1}{2}\lVert A^T\kappa \rVert^2 - \langle b, \kappa \rangle$.
   - (ii) There is exactly one optimal solution. Calling it $p$, we have $x = p$ exactly when $Ax = b$ and there is $\kappa \in \mathbb{R}^l$ with $x = -A^T\kappa$.
   - (iii) The set of all optimal solutions of the dual problem is $\{\kappa \in \mathbb{R}^l : AA^T\kappa = -b\}$, and it is nonempty. We have $-A^T\kappa = p$ for every $\kappa$ in this set. It has one element exactly when the rows of $A$ are linearly independent, and then $AA^T$ is invertible and $p = A^T(AA^T)^{-1}b$.
2. (The water level) If $a \in \mathbb{R}^n$, there is exactly one real number $\tau$ with
   $$
   \sum_{i=1}^{n} \max\{\tau - a_i, 0\} = 1.
   $$
   For a nonempty subset $I$ of $\{1, \dots, n\}$ let $|I|$ be the number of its elements and let
   $$
   \tau_I = \frac{1}{|I|}\Bigl(1 + \sum_{i \in I} a_i\Bigr).
   $$
   Then $\tau$ is the minimum of these $\tau_I$. If $a_1 \le \cdots \le a_n$, then
   $$
   \begin{aligned}
   &\tau = \min\Bigl\{\frac{1 + a_1 + \cdots + a_k}{k} : \\
   &\qquad 1 \le k \le n\Bigr\}.
   \end{aligned}
   $$
3. (Water-filling) Let $a \in \mathbb{R}^n$ with $a_i > 0$ for all $i$. There is exactly one $x$ that maximizes
   $$
   \sum_{i=1}^{n} \ln(a_i + x_i)
   $$
   on $\operatorname{Mix}_n$, and it is the $x$ with $x_i = \max\{\tau - a_i, 0\}$ for the $\tau$ of (2).
4. (Projection onto $\operatorname{Mix}_n$) Let $z \in \mathbb{R}^n$. There is exactly one real number $\theta$ with $\sum_{i=1}^{n} \max\{z_i - \theta, 0\} = 1$, and the $i$-th component of $\operatorname{near}_{\operatorname{Mix}_n}(z)$ is $\max\{z_i - \theta, 0\}$. If $z_1 \ge \cdots \ge z_n$, then
   $$
   \begin{aligned}
   &\theta = \max\Bigl\{\frac{z_1 + \cdots + z_k - 1}{k} : \\
   &\qquad 1 \le k \le n\Bigr\}.
   \end{aligned}
   $$
   In particular the $x$ of (3) is $\operatorname{near}_{\operatorname{Mix}_n}(-a)$.
5. (Pricing only the equality) Let $z \in \mathbb{R}^n$, $K = \{x \in \mathbb{R}^n : x \ge 0\}$, $f(x) = \tfrac{1}{2}\lVert x - z \rVert^2$ and $m = 0$, and let the only equality be $x_1 + \cdots + x_n = 1$. The optimal solution of this problem is $\operatorname{near}_{\operatorname{Mix}_n}(z)$. Moreover $Q = \mathbb{R}$, and for every real number $\kappa$
   $$
   \begin{aligned}
   &q(\kappa) = \frac{1}{2}\lVert z \rVert^2 - \kappa \\
   &\quad - \frac{1}{2}\sum_{i=1}^{n} \bigl(\max\{z_i - \kappa, 0\}\bigr)^2.
   \end{aligned}
   $$
   The only optimal solution of the dual problem is the $\theta$ of (4), and the duality gap is $0$.
:::

## 직관

바닥의 높이가 칸마다 $a_1, \dots, a_n$으로 다른 수조를 생각해 봅시다. 칸 사이는 물이 자유롭게 오갑니다. 여기에 물을 모두 $1$만큼 부으면 수면은 어디서나 같은 높이 $\tau$가 됩니다. 바닥이 $\tau$보다 낮은 칸에는 $\tau - a_i$만큼 물이 고이고, 바닥이 $\tau$ 이상인 칸은 마른 채로 있습니다. (3)은 로그의 합을 가장 크게 하도록 양을 나누는 방법이 바로 이 물이라고 말합니다. 까닭은 KKT 조건에 있습니다. $\ln(a_i + x_i)$를 조금 늘리는 효과는 $\dfrac{1}{a_i + x_i}$인데, 물이 든 칸에서는 이 효과가 모두 같아야 합니다. 다르면 효과가 작은 칸에서 큰 칸으로 조금 옮기는 것이 낫기 때문입니다. 마른 칸은 처음부터 효과가 그보다 크지 않은 칸입니다.

사영 문제도 같은 물입니다. $z$의 성분에서 모두 같은 수 $\theta$를 빼고 음수가 된 것은 $0$으로 바꾸면, 합이 $1$인 가장 가까운 점이 나옵니다. $z_i$가 큰 것은 바닥 $-z_i$가 낮은 것과 같습니다. 두 문제의 목적함수는 전혀 다르게 생겼지만 답을 정하는 식은 같습니다.

(5)는 쌍대가 계산을 덜어 주는 모습입니다. 변수들을 묶고 있는 것은 등식 하나뿐입니다. 그것을 승수로 옮기면 성분마다 따로 최소화할 수 있고, 남는 것은 변수가 하나인 문제입니다.

이 항목의 문제에서는 쌍대 틈이 없고 쌍대 문제에 최적해가 있습니다. 그렇지 않은 문제는 [[lagrange-dual-problem|라그랑주 쌍대]]의 (5)와 [[slater-condition-and-strong-duality|슬레이터 조건과 강 쌍대성]]의 (3)에 있습니다.

## 증명

:::idea
세 문제 모두 볼록계획 문제이므로 KKT 조건을 만족하는 점을 하나 찾으면 최적해이다. 목적함수가 순볼록이므로 최적해는 하나뿐이다. 수면의 높이 $\tau$는 $\sum_{i \in I} (\tau - a_i)$를 가장 크게 하는 $I$가 $a_i < \tau$인 $i$ 전체라는 것에서 나온다.
:::

:::hint
(3)에서 $a_i + x_i = \max\{\tau, a_i\}$입니다. 등식의 승수를 $\tau^{-1}$로 두고 부등식 $-x_i \le 0$의 승수를 정류 조건에서 읽어 봅시다.
:::

:::proof
**(1).** $\kappa \in \mathbb{R}^l$이면 [[standard-inner-product|표준내적]]의 (4)에 의해
$$
\begin{aligned}
\Lambda(x, \kappa) &= \tfrac{1}{2}\lVert x \rVert^2 + \langle A^T\kappa, x \rangle - \langle b, \kappa \rangle \\
&= \tfrac{1}{2}\lVert x + A^T\kappa \rVert^2 \\
&\quad - \tfrac{1}{2}\lVert A^T\kappa \rVert^2 - \langle b, \kappa \rangle
\end{aligned}
$$
이다. 따라서 $\Lambda(\cdot, \kappa)$의 최소점은 $-A^T\kappa$ 하나뿐이고 (i)이 성립한다.

$P = \{x \in \mathbb{R}^n : Ax = b\}$는 공집합이 아닌 다면체이므로 닫힌 볼록집합이다([[polyhedron|다면체]]의 (2)의 (iii)과 (5)). 최적해는 $P$에서 $0$에 가장 가까운 점이므로 정확히 하나 있다. $f$는 볼록이고 $K = \mathbb{R}^n$이며 $m = 0$이므로 $P$의 모든 점이 슬레이터 점이다. 안장점과 KKT 조건 항목의 (3)과 (1)의 (c)에 의해, $x \in P$가 최적해인 것은 정확히 $x$가 $\Lambda(\cdot, \kappa)$의 최소점인 $\kappa$, 곧 $x = -A^T\kappa$인 $\kappa$가 있을 때이다. 이것이 (ii)이다.

그런 $\kappa$에서는 $Ap = b$이므로 $AA^T\kappa = -b$이고, 안장점과 KKT 조건 항목의 (2)에 의해 $\kappa$는 쌍대 문제의 최적해이다. 따라서 (iii)의 집합과 쌍대 문제의 최적해 전체의 집합은 공집합이 아니다. $\kappa$가 쌍대 문제의 최적해이면 같은 항목의 (2)에 의해 $(p, \kappa)$는 (1)의 (c)를 만족하므로 $p = -A^T\kappa$이고 $AA^T\kappa = -b$이다. 거꾸로 $AA^T\kappa = -b$이면 $x = -A^T\kappa$는 가능한 점이고 $\Lambda(\cdot, \kappa)$의 최소점이므로 $\kappa$는 쌍대 문제의 최적해이다. 따라서 (iii)의 앞의 두 문장이 성립하고, 쌍대 문제의 최적해 전체의 집합은 $A^T\kappa = -p$인 $\kappa$ 전체이기도 하다. 이 집합의 원소가 하나인 것은 정확히 $A^T\kappa = 0$인 $\kappa$가 $0$뿐일 때이다. $A^T$의 열은 $A$의 행이므로 이것은 $A$의 행이 일차독립이라는 것이다. 이때 [[kernel-of-transpose-product|AᵀA 의 핵과 가역성]]의 (4)를 행렬 $A^T$에 쓰면 $AA^T$는 가역이고, $\kappa = -(AA^T)^{-1}b$를 넣으면 $p$의 식이 나온다.

**(2).** 실수 $\tau$에 대하여 $s(\tau) = \sum_{i=1}^{n} \max\{\tau - a_i, 0\}$이라 하자. $I \subseteq \{1, \dots, n\}$이면
$$
\sum_{i \in I} (\tau - a_i) \le s(\tau)
$$
이고, $I$가 $\tau - a_i > 0$인 $i$ 전체이면 등호가 성립한다. $I \ne \emptyset$일 때 왼쪽은 $|I|(\tau - \tau_I) + 1$이다. $s(\tau) = 1$이면 모든 $I \ne \emptyset$에서 $\tau \le \tau_I$이고, $\tau - a_i > 0$인 $i$ 전체의 집합은 공집합이 아니며 거기서 등호가 성립한다. 따라서 $\tau$는 $\tau_I$들의 최솟값이고, 그런 $\tau$는 많아야 하나이다. 거꾸로 $\tau$를 $\tau_I$들의 최솟값이라 하자. 모든 $I \ne \emptyset$에서 $\sum_{i \in I} (\tau - a_i) \le 1$이고 최솟값을 주는 $I$에서는 등호가 성립한다. 뒤의 것에서 $s(\tau) \ge 1$이다. 따라서 $\tau - a_i > 0$인 $i$ 전체의 집합은 공집합이 아니고, 앞의 것에서 $s(\tau) \le 1$이다. 곧 $s(\tau) = 1$이다.

$a_1 \le \cdots \le a_n$이면, 원소가 $k$개인 $I$ 가운데 $\{1, \dots, k\}$에서 $\sum_{i \in I} a_i$가 가장 작으므로 마지막 식이 성립한다.

**(3).** $K = U = \{x \in \mathbb{R}^n : x_i > -a_i \ (1 \le i \le n)\}$, $f(x) = -\sum_{i=1}^{n} \ln(a_i + x_i)$, $g_i(x) = -x_i$이고 등식이 $x_1 + \cdots + x_n = 1$ 하나인 최소화 문제를 생각하자. $a_i > 0$이므로 가능한 점 전체의 집합은 $\operatorname{Mix}_n$이다. $K$는 볼록인 열린집합이고, $\ln$이 순오목이므로([[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (ii)) $f$는 볼록이다. $x \ne y$이면 $x_i \ne y_i$인 $i$가 있고 그 항에서 엄격한 부등식이 성립하므로 $f$는 순볼록이다. [[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (2)에 의해 최적해는 많아야 하나이다. $f$는 연속미분가능하므로 미분가능하고, $\operatorname{grad} f(x)$의 $i$번째 성분은 $-(a_i + x_i)^{-1}$이다.

(2)의 $\tau$에 대하여 $x_i = \max\{\tau - a_i, 0\}$이라 하면 $x \in \operatorname{Mix}_n$이고 $a_i + x_i = \max\{\tau, a_i\}$이다. $\tau$는 $\tau_I$ 가운데 하나이므로 $\tau > 0$이다. $\kappa_1 = \tau^{-1}$, $\lambda_i = \tau^{-1} - (a_i + x_i)^{-1}$로 두자. $a_i + x_i \ge \tau$이므로 $\lambda_i \ge 0$이다. $x_i > 0$이면 $a_i + x_i = \tau$이므로 $\lambda_i = 0$이고, 따라서 $\lambda_ig_i(x) = 0$이다. $\operatorname{grad} g_i(x) = -e_i$이므로 정류 조건의 벡터의 $i$번째 성분은
$$
-\frac{1}{a_i + x_i} - \lambda_i + \kappa_1 = 0
$$
이다. KKT 조건을 만족하므로 안장점과 KKT 조건 항목의 (4)의 (ii)에 의해 $x$는 최적해이다.

**(4).** $a = -z$로 두면 $\max\{\tau - a_i, 0\} = \max\{z_i + \tau, 0\}$이므로 $\theta = -\tau$로 두어 (2)를 쓰면 $\theta$에 관한 말이 모두 나온다. $K = \mathbb{R}^n$, $f(x) = \tfrac{1}{2}\lVert x - z \rVert^2$, $g_i(x) = -x_i$이고 등식이 $x_1 + \cdots + x_n = 1$ 하나인 문제의 최적해는 $\operatorname{near}_{\operatorname{Mix}_n}(z)$이다. $x_i = \max\{z_i - \theta, 0\}$, $\kappa_1 = \theta$, $\lambda_i = x_i - z_i + \theta = \max\{0, \theta - z_i\}$로 두자. $x \in \operatorname{Mix}_n$이고 $\lambda_i \ge 0$이다. $x_i > 0$이면 $z_i > \theta$이므로 $\lambda_i = 0$이다. $f$의 $x$에서의 그래디언트는 $x - z$이므로 정류 조건의 벡터의 $i$번째 성분은 $x_i - z_i - \lambda_i + \kappa_1 = 0$이다. KKT 조건을 만족하므로 $x$는 최적해이다. $z = -a$이면 $x_i = \max\{\tau - a_i, 0\}$이므로 마지막 말도 성립한다.

**(5).** 가능한 점 전체의 집합은 $\operatorname{Mix}_n$이므로 최적해는 $p = \operatorname{near}_{\operatorname{Mix}_n}(z)$이다. 실수 $\kappa$에 대하여
$$
\begin{aligned}
&\Lambda(x, \kappa) = -\kappa \\
&\quad + \sum_{i=1}^{n} \Bigl(\tfrac{1}{2}(x_i - z_i)^2 + \kappa x_i\Bigr)
\end{aligned}
$$
이다. $c = z_i - \kappa$라 하면 $i$번째 항은 $\tfrac{1}{2}(x_i - c)^2 + \tfrac{1}{2}z_i^2 - \tfrac{1}{2}c^2$이다. $x_i \ge 0$에서 이 항은 $x_i = \max\{c, 0\}$에서만 가장 작고, 그 값은 $c \ge 0$이면 $\tfrac{1}{2}z_i^2 - \tfrac{1}{2}c^2$, $c < 0$이면 $\tfrac{1}{2}z_i^2$이다. 항마다 다른 성분만 들어 있으므로 $\Lambda(\cdot, \kappa)$의 $K$에서의 최소점은 $i$번째 성분이 $\max\{z_i - \kappa, 0\}$인 점 하나뿐이고 $q$의 식이 성립한다. $\kappa = \theta$이면 이 점은 (4)에 의해 $p$이고 가능한 점이다. $m = 0$이므로 안장점과 KKT 조건 항목의 (1)의 (c)가 성립하고, 그 항목의 (2)에 의해 $\theta$는 쌍대 문제의 최적해이고 두 최적값은 같다. $\kappa$가 쌍대 문제의 최적해이면 다시 그 항목의 (2)에 의해 $p$는 $\Lambda(\cdot, \kappa)$의 최소점이므로 $p_i = \max\{z_i - \kappa, 0\}$이다. 이것의 합이 $1$이므로 (4)의 유일성에 의해 $\kappa = \theta$이다.
:::

## 예시와 반례

:::example[칸이 셋인 물 채우기]
$a = \bigl(\tfrac{3}{10}, 1, 2\bigr)$이면 (2)의 세 수는 차례로 $\tfrac{13}{10}$, $\tfrac{23}{20}$, $\tfrac{43}{30}$이고 가장 작은 것은 $\tau = \tfrac{23}{20}$입니다. 따라서 $x = \bigl(\tfrac{17}{20}, \tfrac{3}{20}, 0\bigr)$입니다. 셋째 칸의 바닥 $2$는 수면보다 높아서 물이 들지 않습니다. 셋째 부등식의 승수는 $\lambda_3 = \tfrac{20}{23} - \tfrac{1}{2} = \tfrac{17}{46}$입니다.
:::

:::example[수면이 바닥에 꼭 닿을 때]
$a = (1, 2)$이면 두 수 $\tfrac{2}{1}$와 $\tfrac{4}{2}$가 모두 $2$이므로 $\tau = 2$이고 $x = (1, 0)$입니다. 둘째 칸에서는 $x_2 = 0$이면서 승수도 $\lambda_2 = \tfrac{1}{2} - \tfrac{1}{2} = 0$입니다. 상보성은 두 수 가운데 적어도 하나가 $0$이라는 말이고, 둘 다 $0$일 수도 있습니다. $a = (1, 1)$처럼 성분이 겹치면 $\tau = \tfrac{3}{2}$이고 $x = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$입니다. $n = 1$이면 늘 $\tau = 1 + a_1$이고 $x = (1)$입니다.
:::

:::example[행이 일차종속인 연립방정식]
$A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, $b = (5, 10)$이면 $Ax = b$는 $x_1 + 2x_2 = 5$와 같은 말입니다. $-A^T\kappa = -(\kappa_1 + 2\kappa_2)(1, 2)$이므로 노름이 가장 작은 해는 $p = (1, 2)$이고, 쌍대 문제의 최적해는 $\kappa_1 + 2\kappa_2 = -1$인 $\kappa$ 전체입니다. $AA^T$는 가역이 아니어서 $A^T(AA^T)^{-1}b$라는 식은 쓸 수 없지만, $p$는 여전히 하나로 정해집니다.
:::

:::counterexample[음수를 $0$으로 바꾸고 합으로 나누기]
$z = \bigl(1, \tfrac{1}{2}\bigr)$에서 $\operatorname{Mix}_2$의 가장 가까운 점은 $\theta = \max\bigl\{0, \tfrac{1}{4}\bigr\} = \tfrac{1}{4}$이므로 $\bigl(\tfrac{3}{4}, \tfrac{1}{4}\bigr)$입니다. $z$를 성분의 합 $\tfrac{3}{2}$로 나눈 $\bigl(\tfrac{2}{3}, \tfrac{1}{3}\bigr)$도 $\operatorname{Mix}_2$의 점이지만 가장 가까운 점은 아닙니다. $z$에서 앞의 점까지의 거리의 제곱은 $\tfrac{1}{8}$이고 뒤의 점까지의 거리의 제곱은 $\tfrac{5}{36}$입니다.
:::

## 확인 질문

:::check[이미 $\operatorname{Mix}_n$에 있는 점]
$z \in \operatorname{Mix}_n$이면 (4)의 $\theta$는 얼마입니까?

---

$\theta = 0$입니다. $z_i \ge 0$이므로 $\max\{z_i - 0, 0\} = z_i$이고 그 합이 $1$입니다. 이런 $\theta$는 하나뿐입니다.
:::

:::check[모두 같은 수를 더하면]
$z$의 모든 성분에 실수 $c$를 더하면 $\operatorname{Mix}_n$에서 가장 가까운 점은 어떻게 됩니까?

---

그대로입니다. $\max\{z_i + c - (\theta + c), 0\} = \max\{z_i - \theta, 0\}$이므로 $\theta$만 $c$만큼 커집니다. 수조의 바닥 전체를 같은 높이만큼 내리면 수면도 그만큼 내려갈 뿐 칸마다 고이는 물은 같습니다.
:::
