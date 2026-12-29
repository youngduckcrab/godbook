---
title: 일계 최적성 조건과 법선 뿔
title_en: First-Order Optimality Condition and the Normal Cone
aliases: [일계 최적성 조건, 법선 뿔, first-order optimality condition, normal cone, variational inequality]
kind: theorem
field: optimization
msc: ["90C25", "52A20"]
level: undergrad
summary: 미분가능한 점의 편도함수를 모은 벡터를 그래디언트라 하고, 볼록집합의 한 점에서 바깥을 향하는 벡터를 모은 것을 법선 뿔이라 한다. 볼록집합 위에서 볼록함수가 한 점에서 최솟값을 갖는 것은 그래디언트의 부호를 바꾼 벡터가 그 점의 법선 뿔에 들 때이다. 연립방정식과 일차부등식계의 해집합에서 법선 뿔을 계산한다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, total-derivative, partial-derivative, convex-set, convex-function, finitely-generated-convex-cone, minimum-of-a-convex-function, vector-fields-and-forms, matrix, self-adjoint-map, projection-onto-a-closed-convex-set, componentwise-order-on-rn, matrix-game, jacobian-matrix, differentiation-rules-in-rn, chain-rule-for-total-derivative, cauchy-schwarz-inequality, continuity-of-maps-into-rn, convexity-by-derivatives, closed-set, supporting-hyperplane-theorem, farkas-lemma, polyhedron]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "1.3 Why convexity?, Proposition 1.3 과 증명 p.238, 3 Dimension-free convex optimization, Lemma 3.1 p.263"
    checked: original
    note: "Proposition 1.3 은 닫힌 볼록집합 위에서 (4)의 (ii)와 같은 판정이다. 출처의 증명은 선분 위의 한 변수 함수의 미분계수를 본다. (4)도 같은 길이고, 집합이 닫혀 있다는 것은 쓰지 않으며, 볼록이 아닌 함수에서도 성립하는 반쪽을 (i)로 따로 적는다. Lemma 3.1 은 가장 가까운 점이 (5)의 조건을 만족한다는 쪽이고, 출처는 Proposition 1.3 에서 얻는다고 적는다."
  - ref: habring-convex-optimization
    loc: "2.2 Convex functions, Theorem 2.13 과 증명 pp.21–22, Proposition 2.15 p.22, Theorem 2.16 과 Theorem 2.17 p.23, 3 Subgradients, Definition 3.2 와 (3.3) p.30, Example 3.4 의 (ii) pp.31–32"
    checked: original
    note: "Definition 3.2 는 그래디언트를 전미분을 내적으로 나타내는 하나뿐인 벡터로 정의한다. 이 항목은 편도함수를 모은 벡터로 정의하고 (1)의 (i)에서 둘이 같다는 것을 밝힌다. 법선 뿔의 정의는 Example 3.4 의 (ii)에 있다. 이 쪽들에서 법선 뿔을 계산한 예는 단위 공의 것이다. (6)과 (7)은 기존 항목의 파르카스 보조정리와 유한생성 볼록 뿔의 판정으로 증명한다. Theorem 2.13 과 Theorem 2.17 은 연속미분가능한 함수에서 (2)의 (ii)의 (a)가 (b), (c)와 각각 같은 말이라는 것이다. Theorem 2.17 은 (c)에서 (a)로 가는 쪽을 적분으로 증명한다. Proposition 2.15 와 Theorem 2.16 은 그래디언트가 영벡터인 점이 최소점이라는 것과, 내부의 점에서는 거꾸로도 성립한다는 것으로, (4)의 (ii), (iii)에 해당한다."
  - ref: chewi-lectures-on-optimization
    loc: "1.2 Preliminaries on convexity and smoothness, Proposition 1.6 과 증명 pp.8–9, Lemma 1.8 과 증명 pp.9–10, Lemma 1.9 p.10, 6.1 Convex analysis, Lemma 6.12 p.44"
    checked: original
    note: "Proposition 1.6 의 1 에서 상수가 0 인 경우가 공간 전체에서 정의된 연속미분가능한 함수의 (2)의 (ii)이다. Lemma 1.8 의 1 과 Lemma 1.9 는 제약이 없을 때의 최소점의 조건이고, (4)에서 K 가 공간 전체인 경우이다. Lemma 6.12 는 가장 가까운 점을 (5)와 같은 부등식으로 판정한다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.2 Convex sets and cones p.4"
    checked: original
    note: "볼록집합의 법선 뿔의 정의이다."
  - ref: optlib-lean
    loc: "Optlib/Convex/ConvexFunction.lean:233, 302, Optlib/Optimality/OptimalityConditionOfUnconstrainedProblem.lean:127"
    checked: original
    note: "233행은 (2)의 (ii)의 (a)와 (b), 302행은 (a)와 (c)가 같은 말이라는 것이고, 볼록집합의 모든 점에서 그래디언트가 있다고 가정한다. 127행은 공간 전체에서 정의되고 그래디언트가 연속인 볼록함수의 최소점이 그래디언트가 영벡터인 점과 같다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $U \subseteq \mathbb{R}^n$은 [[open-set-in-metric-space|열린집합]]이고 $f, g : U \to \mathbb{R}$는 함수이다. 한 점에서의 미분가능은 [[total-derivative|전미분]]의 것이고, 편도함수 $\partial_j f$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. 볼록집합, 볼록함수는 [[convex-set|볼록집합]], [[convex-function|볼록함수]]의 것이고, 볼록 뿔은 [[finitely-generated-convex-cone|유한생성 볼록 뿔]]의 것이다. 함수가 $p$에서 최솟값을 갖는다는 것과 극소라는 것은 [[minimum-of-a-convex-function|볼록함수의 최솟값]]의 것이며, 정의역이 볼록집합이면 함수가 볼록이 아니어도 같은 말을 쓴다.

**그래디언트.** $f$가 $p \in U$에서 미분가능할 때
$$
\begin{aligned}
&\operatorname{grad} f(p) \\
&\quad = (\partial_1 f(p), \dots, \partial_n f(p)) \in \mathbb{R}^n
\end{aligned}
$$
을 $f$의 $p$에서의 **그래디언트**(gradient)라 한다. $f$가 연속미분가능하면 $p$를 $\operatorname{grad} f(p)$로 보내는 사상은 [[vector-fields-and-forms|벡터장과 미분형식]]의 $\operatorname{grad} f$이다. $I$가 열린구간이고 $u : I \to \mathbb{R}$가 $t$에서 미분가능하면, $xe_1$에서의 값이 $u(x)$인 함수의 $te_1$에서의 그래디언트는 $u'(t)e_1$이다. $\mathbb{R}$ 위의 함수에서는 이것을 $u'(t)$와 같은 것으로 본다.

**법선 뿔.** $K \subseteq \mathbb{R}^n$이 공집합이 아닌 볼록집합이고 $p \in K$일 때
$$
\begin{aligned}
&N_K(p) = \{z \in \mathbb{R}^n : \\
&\quad \text{모든 } x \in K \text{에서 } \langle z, x - p \rangle \le 0\}
\end{aligned}
$$
을 $K$의 $p$에서의 **법선 뿔**(normal cone)이라 한다.

다음이 성립한다. $K$는 $\mathbb{R}^n$의 공집합이 아닌 볼록집합이고 $p \in K$이다.

1. (그래디언트의 계산) $f$와 $g$가 $p \in U$에서 미분가능하다고 하자.
   - (i) $\operatorname{grad} f(p)$는 전미분의 (5)의 (ii)의 벡터이다. 곧 모든 양수 $\varepsilon$마다 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in U$에서 $|f(x) - f(p) - \langle a, x - p \rangle| \le \varepsilon\lVert x - p \rVert$인 $a \in \mathbb{R}^n$은 $\operatorname{grad} f(p)$ 하나뿐이다. 모든 $v \in \mathbb{R}^n$에서 $f$의 $p$에서의 $v$ 방향의 미분계수는 $\langle \operatorname{grad} f(p), v \rangle$이다.
   - (ii) $\alpha$, $\beta$가 실수이면 $\operatorname{grad}(\alpha f + \beta g)(p) = \alpha\operatorname{grad} f(p) + \beta\operatorname{grad} g(p)$이다.
   - (iii) $m$이 자연수이고 $A$가 $n \times m$ [[matrix|행렬]], $b \in \mathbb{R}^n$, $w \in \mathbb{R}^m$이며 $Aw + b = p$이면, $\{y \in \mathbb{R}^m : Ay + b \in U\}$에서 $y$에서의 값이 $f(Ay + b)$인 함수는 $w$에서 미분가능하고 그 그래디언트는 $A^T\operatorname{grad} f(p)$이다.
   - (iv) $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]], $b \in \mathbb{R}^n$이고 $c$가 실수이면, $q(x) = \tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$로 정한 $q : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능하고 $\operatorname{grad} q(x) = Ax + b$이다. 특히 $\tfrac{1}{2}\lVert x - b \rVert^2$의 그래디언트는 $x - b$이다.
2. (접평면 부등식) $K \subseteq U$라 하자.
   - (i) $f|_K$가 볼록이고 $f$가 $x \in K$에서 미분가능하면 모든 $y \in K$에서
     $$
     \begin{aligned}
     &f(x) + \langle \operatorname{grad} f(x), y - x \rangle \\
     &\quad \le f(y)
     \end{aligned}
     $$
     이다.
   - (ii) $f$가 $K$의 모든 점에서 미분가능하면 다음 셋은 서로 같은 말이다. (a) $f|_K$는 볼록이다. (b) 모든 $x, y \in K$에서 (i)의 부등식이 성립한다. (c) 모든 $x, y \in K$에서 $\langle \operatorname{grad} f(y) - \operatorname{grad} f(x), y - x \rangle \ge 0$이다.
3. (법선 뿔의 성질) $N_K(p)$는 볼록 뿔이고 $\mathbb{R}^n$의 닫힌집합이다. $N_K(p) = \{0_{\mathbb{R}^n}\}$인 것은 정확히 $p \in \operatorname{Int} K$일 때이다. $K = \{p\}$이면 $N_K(p) = \mathbb{R}^n$이다.
4. (일계 최적성 조건) $K \subseteq U$이고 $f$가 $p$에서 미분가능하다고 하자.
   - (i) $f|_K$가 $p$에서 극소이면 $-\operatorname{grad} f(p) \in N_K(p)$, 곧 모든 $x \in K$에서 $\langle \operatorname{grad} f(p), x - p \rangle \ge 0$이다. $f$가 볼록이라고 가정하지 않는다.
   - (ii) $f|_K$가 볼록이면, $f|_K$가 $p$에서 최솟값을 갖는 것은 정확히 $-\operatorname{grad} f(p) \in N_K(p)$일 때이다.
   - (iii) $p \in \operatorname{Int} K$이면 $-\operatorname{grad} f(p) \in N_K(p)$는 $\operatorname{grad} f(p) = 0_{\mathbb{R}^n}$과 같은 말이다.
5. (가장 가까운 점) $K$가 닫힌집합이고 $x, w \in \mathbb{R}^n$이면, $w$가 [[projection-onto-a-closed-convex-set|가장 가까운 점]] $\operatorname{near}_K(x)$인 것은 정확히 $w \in K$이고 $x - w \in N_K(w)$일 때이다.
6. (연립방정식) $l$이 자연수이고 $E$가 $l \times n$ 행렬, $d \in \mathbb{R}^l$이며 $K = \{x \in \mathbb{R}^n : Ex = d\}$이면
   $$
   N_K(p) = \{E^T\kappa : \kappa \in \mathbb{R}^l\}
   $$
   이다.
7. (일차부등식계) $m$이 자연수이고 $A$가 $i$번째 행이 $r_i$인 $m \times n$ 행렬, $b \in \mathbb{R}^m$이라 하자. 벡터 사이의 $\le$와 $\ge$는 [[componentwise-order-on-rn|성분별 순서]]이다.
   - (i) $K = \{x \in \mathbb{R}^n : Ax \le b\}$이면, $N_K(p)$는 $\lambda \ge 0$이고 $\langle r_i, p \rangle < b_i$인 모든 $i$에서 $\lambda_i = 0$인 $\lambda \in \mathbb{R}^m$에 대한 $A^T\lambda$ 전체의 집합이다.
   - (ii) (6)의 $E$, $d$에 대하여 $K = \{x \in \mathbb{R}^n : Ax \le b,\ Ex = d\}$이면, $N_K(p)$는 (i)의 $\lambda$와 $\kappa \in \mathbb{R}^l$에 대한 $A^T\lambda + E^T\kappa$ 전체의 집합이다.
8. (합이 $1$인 음이 아닌 벡터) $K$가 [[matrix-game|행렬 게임]]의 $\operatorname{Mix}_n = \{x \in \mathbb{R}^n : x \ge 0,\ x_1 + \cdots + x_n = 1\}$이고 $K \subseteq U$이며 $f|_K$가 볼록이고 $f$가 $p$에서 미분가능하다고 하자. $f|_K$가 $p$에서 최솟값을 갖는 것은 정확히 $p_i > 0$인 모든 $i$에서 $\partial_i f(p) = \min\{\partial_1 f(p), \dots, \partial_n f(p)\}$일 때이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the euclidean metric. $U \subseteq \mathbb{R}^n$ is an open set and $f, g : U \to \mathbb{R}$ are functions. Differentiability at a point is as in the entry on the total derivative, and the partial derivatives $\partial_j f$ are as in the entry on partial and directional derivatives. Convex sets and convex functions are as in their own entries, and convex cones are as in the entry on finitely generated convex cones. That a function attains its minimum at $p$, and that it has a local minimum at $p$, are as in the entry on the minimum of a convex function; the same words are used for functions on a convex set that are not convex.

**Gradient.** When $f$ is differentiable at $p \in U$,
$$
\begin{aligned}
&\operatorname{grad} f(p) \\
&\quad = (\partial_1 f(p), \dots, \partial_n f(p)) \in \mathbb{R}^n
\end{aligned}
$$
is called the **gradient** of $f$ at $p$. If $f$ is continuously differentiable, the map sending $p$ to $\operatorname{grad} f(p)$ is the $\operatorname{grad} f$ of the entry on vector fields and differential forms. If $I$ is an open interval and $u : I \to \mathbb{R}$ is differentiable at $t$, the gradient at $te_1$ of the function whose value at $xe_1$ is $u(x)$ is $u'(t)e_1$. For functions on $\mathbb{R}$ this is identified with $u'(t)$.

**Normal cone.** When $K \subseteq \mathbb{R}^n$ is a nonempty convex set and $p \in K$,
$$
\begin{aligned}
&N_K(p) = \{z \in \mathbb{R}^n : \\
&\quad \langle z, x - p \rangle \le 0 \text{ for all } x \in K\}
\end{aligned}
$$
is called the **normal cone** of $K$ at $p$.

The following hold. $K$ is a nonempty convex subset of $\mathbb{R}^n$ and $p \in K$.

1. (Computing gradients) Let $f$ and $g$ be differentiable at $p \in U$.
   - (i) $\operatorname{grad} f(p)$ is the vector of (5)(ii) in the entry on the total derivative. That is, $\operatorname{grad} f(p)$ is the only $a \in \mathbb{R}^n$ such that for every positive $\varepsilon$ there is a positive $\delta$ with $|f(x) - f(p) - \langle a, x - p \rangle| \le \varepsilon\lVert x - p \rVert$ for all $x \in U$ with $\lVert x - p \rVert < \delta$. For every $v \in \mathbb{R}^n$ the directional derivative of $f$ at $p$ in the direction $v$ is $\langle \operatorname{grad} f(p), v \rangle$.
   - (ii) If $\alpha$, $\beta$ are real, then $\operatorname{grad}(\alpha f + \beta g)(p) = \alpha\operatorname{grad} f(p) + \beta\operatorname{grad} g(p)$.
   - (iii) If $m$ is a natural number, $A$ is an $n \times m$ matrix, $b \in \mathbb{R}^n$, $w \in \mathbb{R}^m$ and $Aw + b = p$, then the function on $\{y \in \mathbb{R}^m : Ay + b \in U\}$ whose value at $y$ is $f(Ay + b)$ is differentiable at $w$ and its gradient there is $A^T\operatorname{grad} f(p)$.
   - (iv) If $A$ is a symmetric $n \times n$ matrix, $b \in \mathbb{R}^n$ and $c$ is real, then $q : \mathbb{R}^n \to \mathbb{R}$ defined by $q(x) = \tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$ is differentiable at every point and $\operatorname{grad} q(x) = Ax + b$. In particular the gradient of $\tfrac{1}{2}\lVert x - b \rVert^2$ is $x - b$.
2. (Tangent plane inequality) Let $K \subseteq U$.
   - (i) If $f|_K$ is convex and $f$ is differentiable at $x \in K$, then for all $y \in K$
     $$
     \begin{aligned}
     &f(x) + \langle \operatorname{grad} f(x), y - x \rangle \\
     &\quad \le f(y).
     \end{aligned}
     $$
   - (ii) If $f$ is differentiable at every point of $K$, the following three are equivalent. (a) $f|_K$ is convex. (b) The inequality of (i) holds for all $x, y \in K$. (c) $\langle \operatorname{grad} f(y) - \operatorname{grad} f(x), y - x \rangle \ge 0$ for all $x, y \in K$.
3. (Properties of the normal cone) $N_K(p)$ is a convex cone and a closed subset of $\mathbb{R}^n$. $N_K(p) = \{0_{\mathbb{R}^n}\}$ exactly when $p \in \operatorname{Int} K$. If $K = \{p\}$ then $N_K(p) = \mathbb{R}^n$.
4. (First-order optimality condition) Let $K \subseteq U$ and let $f$ be differentiable at $p$.
   - (i) If $f|_K$ has a local minimum at $p$, then $-\operatorname{grad} f(p) \in N_K(p)$, that is, $\langle \operatorname{grad} f(p), x - p \rangle \ge 0$ for all $x \in K$. Convexity of $f$ is not assumed.
   - (ii) If $f|_K$ is convex, then $f|_K$ attains its minimum at $p$ exactly when $-\operatorname{grad} f(p) \in N_K(p)$.
   - (iii) If $p \in \operatorname{Int} K$, then $-\operatorname{grad} f(p) \in N_K(p)$ is equivalent to $\operatorname{grad} f(p) = 0_{\mathbb{R}^n}$.
5. (Nearest point) If $K$ is closed and $x, w \in \mathbb{R}^n$, then $w$ is the nearest point $\operatorname{near}_K(x)$ exactly when $w \in K$ and $x - w \in N_K(w)$.
6. (Systems of equations) If $l$ is a natural number, $E$ is an $l \times n$ matrix, $d \in \mathbb{R}^l$ and $K = \{x \in \mathbb{R}^n : Ex = d\}$, then
   $$
   N_K(p) = \{E^T\kappa : \kappa \in \mathbb{R}^l\}.
   $$
7. (Systems of linear inequalities) Let $m$ be a natural number, $A$ an $m \times n$ matrix with $i$-th row $r_i$, and $b \in \mathbb{R}^m$. The relations $\le$ and $\ge$ between vectors are the componentwise order.
   - (i) If $K = \{x \in \mathbb{R}^n : Ax \le b\}$, then $N_K(p)$ is the set of all $A^T\lambda$ with $\lambda \in \mathbb{R}^m$, $\lambda \ge 0$, and $\lambda_i = 0$ for all $i$ with $\langle r_i, p \rangle < b_i$.
   - (ii) If $K = \{x \in \mathbb{R}^n : Ax \le b,\ Ex = d\}$ with $E$, $d$ as in (6), then $N_K(p)$ is the set of all $A^T\lambda + E^T\kappa$ with $\lambda$ as in (i) and $\kappa \in \mathbb{R}^l$.
8. (Nonnegative vectors with sum $1$) Let $K$ be the set $\operatorname{Mix}_n = \{x \in \mathbb{R}^n : x \ge 0,\ x_1 + \cdots + x_n = 1\}$ of the entry on matrix games, let $K \subseteq U$, let $f|_K$ be convex and let $f$ be differentiable at $p$. Then $f|_K$ attains its minimum at $p$ exactly when $\partial_i f(p) = \min\{\partial_1 f(p), \dots, \partial_n f(p)\}$ for all $i$ with $p_i > 0$.
:::

## 직관

그래디언트는 함수가 가장 빨리 커지는 방향을 가리킵니다. 막힌 데가 없으면 그래디언트가 영벡터가 아닌 점에서는 반대 방향으로 조금 움직여 값을 줄일 수 있으므로, 최솟값을 갖는 점에서는 그래디언트가 영벡터입니다. 그런데 움직일 수 있는 곳이 집합 $K$로 제한되면 이야기가 달라집니다. 울타리에 기대어 선 사람은 울타리 너머가 더 낮더라도 갈 수 없습니다. 그래디언트가 영벡터가 아니어도, 내려가고 싶은 방향 $-\operatorname{grad} f(p)$가 울타리를 똑바로 미는 방향이면 그 자리가 가장 낮은 자리입니다.

법선 뿔은 "울타리를 미는 방향"을 모은 집합입니다. 영벡터가 아닌 $z$가 $N_K(p)$에 든다는 것은 $p$에서 $K$의 다른 어느 점을 바라보아도 그 방향이 $z$와 직각이거나 무딘 각을 이룬다는 뜻입니다. 안쪽 점에는 울타리가 없으므로 영벡터뿐이고, 매끈한 벽에서는 반직선 하나, 모서리에서는 두 벽의 법선이 만드는 부채꼴이 됩니다. (7)이 이것을 식으로 적습니다. 다면체의 점 $p$에서 실제로 닿아 있는 벽, 곧 등호가 성립하는 부등식의 행들만이 음이 아닌 배수로 모여 법선 뿔을 만듭니다. 닿아 있지 않은 벽은 밀 수 없습니다.

(8)은 일정한 양을 $n$곳에 나누어 쓰는 문제로 읽을 수 있습니다. 최선으로 나누었다면, 조금이라도 쓴 곳들에서는 조금 더 썼을 때의 변화가 모두 같고, 쓰지 않은 곳에서는 그보다 나을 것이 없습니다. 그렇지 않다면 옮겨서 값을 줄일 수 있기 때문입니다.

## 증명

:::idea
$p$에서 $x$로 가는 선분 위의 한 변수 함수 $f(p + t(x - p))$의 $0$에서의 미분계수가 $\langle \operatorname{grad} f(p), x - p \rangle$이다. 볼록함수에서는 이것이 접선의 기울기이고, 극소인 점에서는 $0$ 이상이다. (6)과 (7)은 법선 뿔에 드는지를 "움직일 수 있는 모든 방향 $v$에서 $\langle z, v \rangle \le 0$"으로 바꾼 뒤, 파르카스 보조정리의 꼴로 읽는다.
:::

:::hint
(7)에서 등호가 성립하는 모든 $i$에 대하여 $\langle r_i, v \rangle \le 0$이면, 작은 양수 $s$에서 $p + sv \in K$입니다.
:::

:::proof
$x, y \in K \subseteq U$이면 $K$가 볼록이므로 $\varphi(t) = f(x + t(y - x))$로 $\varphi : [0, 1] \to \mathbb{R}$가 정해진다. $f$가 $x + t(y - x)$에서 미분가능하면, 편도함수와 방향 미분계수의 (2)와 아래 (1)의 (i)에 의해 $\varphi$는 $t$에서 미분가능하고
$$
\begin{aligned}
&\varphi'(t) \\
&\quad = \langle \operatorname{grad} f(x + t(y - x)), y - x \rangle
\end{aligned}
$$
이다. $t$가 $0$이나 $1$이어도 된다. 아래에서 "선분 위의 도함수"는 이 등식을 가리킨다.

**(1).** (i)은 [[jacobian-matrix|야코비 행렬]]의 (4)와 전미분의 (5)의 (ii)이다. (ii)는 [[differentiation-rules-in-rn|미분의 계산 법칙]]의 (6)이다. (iii)에서 $y$를 $Ay + b$로 보내는 사상의 전미분은 전미분의 (3)에 의해 행렬이 $A$인 선형사상이고, 이 사상이 연속이므로 새 함수의 정의역은 열린집합이다. [[chain-rule-for-total-derivative|전미분의 연쇄 법칙]]의 (5)에 의해 그 벡터 $a$는 모든 $h$에서 $\langle a, h \rangle = \langle \operatorname{grad} f(p), Ah \rangle = \langle A^T\operatorname{grad} f(p), h \rangle$이다. (iv)는 볼록함수의 최솟값의 (4)의 (i)을 $\tfrac{1}{2}A$에 쓴다. 모든 $x$, $h$에서
$$
\begin{aligned}
q(x + h) &= q(x) + \langle Ax + b, h \rangle \\
&\quad + \tfrac{1}{2}\langle Ah, h \rangle
\end{aligned}
$$
이고, $|\langle Ah, h \rangle| \le C\lVert h \rVert^2$인 실수 $C$가 있으므로([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 사상의 연속]]의 (4)의 (iii)) (i)의 조건이 $a = Ax + b$로 성립한다. $\tfrac{1}{2}\lVert x - b \rVert^2 = \tfrac{1}{2}\langle x, x \rangle - \langle b, x \rangle + \tfrac{1}{2}\lVert b \rVert^2$이므로 마지막 문장은 $A = I_n$인 경우이다.

**(2).** (i)에서 $\varphi$는 볼록함수의 (3)에 의해 볼록이고 선분 위의 도함수가 있으므로 $0$에서 미분가능하다. [[convexity-by-derivatives|도함수로 하는 볼록 판정]]의 (1)에 의해 $\varphi(0) + \varphi'(0) \le \varphi(1)$이고 이것이 부등식이다.

(ii)를 보인다. (a)이면 (i)에 의해 (b)이다. (b)이면 $x$, $y$의 부등식과 $y$, $x$의 부등식을 더해 (c)를 얻는다. (c)라 하자. $0 \le s < t \le 1$이고 $x_s = x + s(y - x)$, $x_t = x + t(y - x)$이면 $x_t - x_s = (t - s)(y - x)$이므로 선분 위의 도함수와 (c)에 의해
$$
\begin{aligned}
&(t - s)(\varphi'(t) - \varphi'(s)) \\
&\quad = \langle \operatorname{grad} f(x_t) - \operatorname{grad} f(x_s), \\
&\qquad\quad x_t - x_s \rangle \ge 0
\end{aligned}
$$
이다. 곧 $\varphi'$은 단조증가이므로 도함수로 하는 볼록 판정의 (2)에 의해 $\varphi$는 볼록이다. $x$, $y$가 아무 점이므로 볼록함수의 (3)에 의해 $f|_K$는 볼록이다.

**(3).** $0_{\mathbb{R}^n} \in N_K(p)$이고, $z, z' \in N_K(p)$와 $\lambda \ge 0$에서 $z + z'$과 $\lambda z$가 정의의 부등식을 만족하므로 볼록 뿔이다. $x \in K$마다 $\{z : \langle z, x - p \rangle \le 0\}$은 닫힌집합이고 $N_K(p)$는 이들의 교집합이므로 [[closed-set|닫힌집합]]의 (2)에 의해 닫힌집합이다. $B(p, r) \subseteq K$이고 $z \in N_K(p)$, $z \ne 0_{\mathbb{R}^n}$이면 $x = p + \tfrac{r}{2}\lVert z \rVert^{-1}z \in K$에서 $\langle z, x - p \rangle = \tfrac{r}{2}\lVert z \rVert > 0$이므로 모순이다. $p \notin \operatorname{Int} K$이면 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)에 의해 모든 $x \in K$에서 $\langle a, x \rangle \le \langle a, p \rangle$인 $a \ne 0_{\mathbb{R}^n}$이 있고 $a \in N_K(p)$이다. $K = \{p\}$이면 정의의 부등식은 $0 \le 0$이다.

**(4).** (i)에서 $x \in K$이고 선분 위의 도함수를 $p$에서 $x$로 가는 선분에 쓰면 $\varphi'(0) = \langle \operatorname{grad} f(p), x - p \rangle$이다. $p$에서 극소이므로 $0$에 충분히 가까운 $0 < t \le 1$에서 $(\varphi(t) - \varphi(0))t^{-1} \ge 0$이다. $\varphi'(0) < 0$이면 $0$ 가까이에서 이 차분몫이 음수여야 하므로 $\varphi'(0) \ge 0$이다. (ii)에서 최솟값을 가지면 극소이므로 (i)이고, 거꾸로 $-\operatorname{grad} f(p) \in N_K(p)$이면 (2)의 (i)에 의해 모든 $x \in K$에서 $f(p) \le f(p) + \langle \operatorname{grad} f(p), x - p \rangle \le f(x)$이다. (iii)은 (3)이다.

**(5).** $w \in K$일 때 $x - w \in N_K(w)$는 모든 $y \in K$에서 $\langle x - w, y - w \rangle \le 0$이라는 것이고, 이것은 가장 가까운 점의 (2)의 판정이다.

**(6).** $x \in K$이면 $E(x - p) = 0$이므로 $\langle E^T\kappa, x - p \rangle = \langle \kappa, E(x - p) \rangle = 0$이고(표준내적의 (4)), $E^T\kappa \in N_K(p)$이다. 거꾸로 $z \in N_K(p)$인데 $E^T\kappa = z$인 $\kappa$가 없다고 하자. [[farkas-lemma|파르카스 보조정리]]의 (4)를 행렬 $E^T$와 벡터 $z$에 쓰면 $Ev = 0$이고 $\langle z, v \rangle < 0$인 $v \in \mathbb{R}^n$이 있다. $p - v \in K$이고 $\langle z, (p - v) - p \rangle > 0$이므로 모순이다.

**(7).** $I = \{i : \langle r_i, p \rangle = b_i\}$로 두자. $p \in K$이므로 $i \notin I$이면 $\langle r_i, p \rangle < b_i$이다. (i)의 $\lambda$와 $x \in K$에 대하여
$$
\begin{aligned}
&\langle A^T\lambda, x - p \rangle = \langle \lambda, Ax - Ap \rangle
\end{aligned}
$$
이다. 오른쪽은 $\lambda_i(\langle r_i, x \rangle - \langle r_i, p \rangle)$의 합이고, $i \in I$이면 괄호 안이 $\langle r_i, x \rangle - b_i \le 0$, $i \notin I$이면 $\lambda_i = 0$이므로 $0$ 이하이다. 곧 $A^T\lambda \in N_K(p)$이다.

거꾸로 $z \in N_K(p)$라 하자. 먼저 모든 $i \in I$에서 $\langle r_i, v \rangle \le 0$이면 $\langle z, v \rangle \le 0$임을 보인다. $i \notin I$인 $i$는 유한개이고 $b_i - \langle r_i, p \rangle > 0$이므로, 이런 모든 $i$에서 $s\langle r_i, v \rangle \le b_i - \langle r_i, p \rangle$인 $s > 0$이 있다. 그러면 $p + sv \in K$이고 $s\langle z, v \rangle = \langle z, (p + sv) - p \rangle \le 0$이다. $I = \emptyset$이면 모든 $v$에서 $\langle z, v \rangle \le 0$이므로 $v = z$로 두어 $z = 0_{\mathbb{R}^n} = A^T0$이다. $I \ne \emptyset$이면, 방금 본 것을 $-v$에 써서 "모든 $i \in I$에서 $\langle r_i, v \rangle \ge 0$이면 $\langle z, v \rangle \ge 0$"을 얻는다. 유한생성 볼록 뿔의 (5)에 의해 $z$는 $r_i$($i \in I$)들의 음이 아닌 배수의 합이다. 그 계수를 $\lambda_i$로, $i \notin I$에서는 $\lambda_i = 0$으로 두면 $z = A^T\lambda$이다.

(ii)의 $K$는 [[polyhedron|다면체]]의 (2)의 (iii)에 의해 $A$, $E$, $-E$를 쌓은 행렬과 $b$, $d$, $-d$를 이어 붙인 벡터로 정한 일차부등식계의 해집합이다. $Ep = d$이므로 $E$와 $-E$의 행에서는 늘 등호가 성립한다. (i)과 다면체의 (1)의 (iv)에 의해 $N_K(p)$는 (i)의 $\lambda$와 $\kappa' \ge 0$, $\kappa'' \ge 0$에 대한 $A^T\lambda + E^T(\kappa' - \kappa'')$ 전체이고, $\mathbb{R}^l$의 모든 원소는 성분별 순서의 (8)에 의해 $\kappa' - \kappa''$의 꼴이다.

**(8).** $a = \operatorname{grad} f(p)$라 하고 $L = \min\{a_1, \dots, a_n\}$으로 두자. (4)의 (ii)에 의해 $f|_K$가 $p$에서 최솟값을 갖는 것은 정확히 모든 $x \in \operatorname{Mix}_n$에서 $\langle a, p \rangle \le \langle a, x \rangle$일 때이다. 행이 $a$ 하나인 $1 \times n$ 행렬과 $y = e_1$에 행렬 게임의 (3)의 (ii)를 쓰면, $\operatorname{Mix}_n$에서 $\langle a, x \rangle$의 최솟값은 $L$이고 $\langle a, p \rangle = L$인 것은 정확히 $a_k > L$인 모든 $k$에서 $p_k = 0$일 때이다. 이것은 $p_i > 0$인 모든 $i$에서 $a_i = L$이라는 말과 같다.
:::

## 예시와 반례

:::example[정사각형의 세 점에서의 법선 뿔]
$K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이라 합시다. (7)에서 부등식은 $x_1 \le 1$, $x_2 \le 1$, $-x_1 \le 0$, $-x_2 \le 0$의 넷입니다. 안쪽 점 $(\tfrac{1}{2}, \tfrac{1}{2})$에서는 등호가 하나도 없으므로 $N_K = \{(0, 0)\}$이고, 변 위의 점 $(1, \tfrac{1}{2})$에서는 $\{(\lambda, 0) : \lambda \ge 0\}$, 꼭짓점 $(1, 1)$에서는 $\{(\lambda_1, \lambda_2) : \lambda_1, \lambda_2 \ge 0\}$입니다.
:::

:::example[울타리에서 멈추는 최소점]
같은 정사각형에서 $f(x) = (x_1 - 2)^2 + (x_2 - \tfrac{1}{2})^2$을 가장 작게 합시다. $p = (1, \tfrac{1}{2})$에서 $\operatorname{grad} f(p) = (-2, 0)$이고 $-\operatorname{grad} f(p) = (2, 0) \in N_K(p)$이므로, (4)의 (ii)에 의해 $f$는 $p$에서 최솟값 $1$을 갖습니다. $f(x)$는 $(2, \tfrac{1}{2})$까지의 거리의 제곱이므로 이것은 (5)의 가장 가까운 점이기도 합니다.
:::

:::example[합이 정해진 이차함수]
$\operatorname{Mix}_3$에서 $f(x) = \tfrac{1}{2}(x_1^2 + x_2^2 + x_3^2) + 2x_3$을 가장 작게 합시다. $f$는 볼록이고 $\operatorname{grad} f(x) = (x_1, x_2, x_3 + 2)$입니다. $p = (\tfrac{1}{2}, \tfrac{1}{2}, 0)$에서 $\operatorname{grad} f(p) = (\tfrac{1}{2}, \tfrac{1}{2}, 2)$이고, 양수인 성분의 자리 $1$, $2$에서 값이 가장 작으므로 (8)에 의해 $p$에서 최솟값 $\tfrac{1}{4}$을 갖습니다. $p_3 = 0$인 자리의 편도함수는 더 커도 됩니다.
:::

:::counterexample[볼록이 아니면 조건을 만족해도 최솟값이 아닐 수 있다]
$K = [-1, 1]$에서 $f(x) = x^3$이라 합시다. $f'(0) = 0$이므로 $-\operatorname{grad} f(0) \in N_K(0)$이지만, $f$는 $0$에서 극소도 아닙니다. (4)의 (ii)에서 볼록이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[반직선의 끝점]
$K = \{x \in \mathbb{R} : x \ge 0\}$이고 $f$가 $\mathbb{R}$에서 미분가능한 볼록함수일 때, $f|_K$가 $0$에서 최솟값을 가질 조건을 $f'(0)$으로 적으면 무엇입니까?

---

$f'(0) \ge 0$입니다. $N_K(0) = \{z : z \le 0\}$이므로 $-f'(0) \le 0$입니다. $x > 0$이면 $x$는 $K$의 내부에 들므로, $x$에서 최솟값을 가질 조건은 $f'(x) = 0$입니다.
:::

:::check[부등식을 하나 더 적으면]
$K = \{x \in \mathbb{R}^n : Ax \le b\}$의 부등식 목록에 이미 있는 부등식을 한 번 더 적으면 $N_K(p)$는 달라집니까? (7)의 $\lambda$는 달라집니까?

---

$K$가 그대로이므로 $N_K(p)$는 그대로입니다. $\lambda$를 고르는 방법은 늘어납니다. 같은 행 두 개에 $\lambda_i$를 어떻게 나누어도 합이 같으면 같은 $A^T\lambda$를 줍니다. $\lambda$는 하나로 정해지지 않을 수 있습니다.
:::
