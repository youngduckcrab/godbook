---
title: 부분기울기의 예
title_en: Examples of Subgradients
aliases: [부분기울기의 예, 노름의 부분기울기, 중앙값과 절댓값의 합, 라쏘의 최적성 조건, subdifferential of a norm, median minimizes absolute deviations, lasso optimality conditions]
kind: proposition
field: optimization
msc: ["90C25", "52A41"]
level: undergrad
summary: 노름, 절댓값의 합, 가장 큰 좌표, 볼록집합까지의 거리의 부분기울기를 모두 구한다. 그 결과로 수직선 위의 점들까지의 거리의 합을 최소로 하는 점이 중앙값이라는 것과, 최소제곱에 절댓값의 합을 더한 라쏘 문제의 최소점을 열벡터와 나머지의 내적으로 판정하는 법을 얻는다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, subgradient, standard-basis, convex-hull-of-a-set, convex-set, distance-to-a-set, first-order-optimality-and-normal-cone, interior-and-closure, projection-onto-a-closed-convex-set, minimizers-of-closed-convex-functions, matrix, convex-function, cauchy-schwarz-inequality, continuity-of-maps-into-rn, existence-of-subgradients, subgradient-of-a-maximum, partial-minimization-and-perspective, subgradient-sum-and-chain-rule, convex-function-examples, transpose]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "3 Subgradients, Example 3.4 의 (i) p.31, Example 3.6 p.32, 5 Proximal gradient methods, Example 5.6 의 (iii) p.48"
    checked: original
    note: "Example 3.6 의 (i)이 (1)이고, Example 3.4 의 (i)은 절댓값의 합의 0 에서의 부분기울기를 쌍대 노름의 단위 공으로 적는다. (2)는 모든 점에서의 것이다. (4)와 (5)는 정의와 앞 항목에서 직접 증명한다. 예시 '변수가 하나인 라쏘'의 최소점은 Example 5.6 의 (iii)의 식과 같은 대상이다."
  - ref: chewi-lectures-on-optimization
    loc: "1.1 Overview of the course, Example 1.3 pp.6–7, 6 의 연습문제 Exercise 6.4 의 1 p.56, 8.1 Algorithms and examples, Example 8.3 pp.62–63"
    checked: original
    note: "Exercise 6.4 의 1 은 (1)을 구하라는 문제이다. Example 1.3 은 (6)의 라쏘 문제를 표본의 개수로 나눈 꼴로 소개한다. (6)의 판정은 이 단원의 규칙에서 증명한다. Example 8.3 은 예시 '변수가 하나인 라쏘'와 같은 최소점을 적고 계산을 연습으로 남긴다."
  - ref: optlib-lean
    loc: "Optlib/Convex/Subgradient.lean:644(노름, 영벡터에서), 661(절댓값), Optlib/Algorithm/LASSO.lean:204"
    checked: original
    note: "644 는 내적공간의 노름의 영벡터에서의 부분기울기이고 661 은 절댓값의 모든 점에서의 부분기울기이다. LASSO.lean 의 204행은 예시 '변수가 하나인 라쏘'의 최소점을 좌표마다 적은 정리이다."
  - ref: bubeck-convex-optimization
    loc: "1.1 Some convex optimization problems in machine learning p.233, 5.1 Sum of a smooth and a simple non-smooth term p.311"
    checked: original
    note: "p.233 은 라쏘 문제를 소개한다. p.311 은 한 변수의 라쏘의 최소점을 계산 없이 식으로 적는다. 예시 '변수가 하나인 라쏘'와 같은 대상이다."
  - ref: khademi-azarshab-duality-zoo
    loc: "Appendix C, Example C.1 pp.51–52"
    checked: original
    note: "(6)에서 γ 가 1 인 문제를 펜셸 쌍대로 다루고, 최소점의 조건에서 열과 나머지의 내적의 크기가 1 보다 작은 좌표는 0 이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $\partial f(p)$는 [[subgradient|부분기울기]] 전체의 집합이고, $\mathbb{R}$ 위의 함수에서는 실수의 집합으로 본다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. 다음이 성립한다. 아래의 함수는 모두 볼록이다.

1. (노름) $f(x) = \lVert x \rVert$이면 $\partial f(0_{\mathbb{R}^n}) = \{z \in \mathbb{R}^n : \lVert z \rVert \le 1\}$이고, $x \ne 0_{\mathbb{R}^n}$이면 $\partial f(x) = \{\lVert x \rVert^{-1}x\}$이다.
2. (절댓값의 합) $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$으로 쓴다. $x$에서의 값이 $\lVert x \rVert_1$인 함수의 $x$에서의 부분기울기는, 모든 $i$에서 다음을 만족하는 $z \in \mathbb{R}^n$ 전체이다. $x_i > 0$이면 $z_i = 1$, $x_i < 0$이면 $z_i = -1$, $x_i = 0$이면 $|z_i| \le 1$이다.
3. (가장 큰 좌표) $f(x) = \max\{x_1, \dots, x_n\}$이면 $\partial f(x)$는 $x_i = f(x)$인 $i$에 대한 $e_i$ 전체의 [[convex-hull-of-a-set|볼록 껍질]]이다. 곧 $z_1, \dots, z_n \ge 0$이고 $z_1 + \cdots + z_n = 1$이며 $x_i < f(x)$인 모든 $i$에서 $z_i = 0$인 $z$ 전체이다.
4. (볼록집합까지의 거리) $K \subseteq \mathbb{R}^n$이 공집합이 아닌 닫힌 [[convex-set|볼록집합]]이고 $f(x) = \operatorname{dist}(x, K)$라 하자([[distance-to-a-set|거리]]).
   - (i) $x \in K$이면 $\partial f(x) = \{z \in N_K(x) : \lVert z \rVert \le 1\}$이다. $N_K(x)$는 [[first-order-optimality-and-normal-cone|법선 뿔]]이다. 특히 $x$가 $K$의 [[interior-and-closure|내부]]의 점이면 $\partial f(x) = \{0_{\mathbb{R}^n}\}$이다.
   - (ii) $x \notin K$이고 $w = \operatorname{near}_K(x)$가 $K$에서 $x$에 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이면 $\partial f(x) = \{\lVert x - w \rVert^{-1}(x - w)\}$이다.
5. (중앙값) $N$이 자연수이고 $a_1 \le \cdots \le a_N$이 실수이며 $F(x) = |x - a_1| + \cdots + |x - a_N|$으로 정한 함수가 $F : \mathbb{R} \to \mathbb{R}$라 하자. 실수 $x$에 대하여 $a_i < x$인 $i$의 개수를 $l$, $a_i > x$인 $i$의 개수를 $r$, $a_i = x$인 $i$의 개수를 $q$라 하자.
   - (i) $\partial F(x) = \{s \in \mathbb{R} : l - r - q \le s \le l - r + q\}$이다.
   - (ii) $x$가 $F$의 [[minimizers-of-closed-convex-functions|최소점]]인 것은 정확히 $l \le \tfrac{N}{2}$이고 $r \le \tfrac{N}{2}$일 때이다.
   - (iii) $N = 2k - 1$이면 최소점은 $a_k$ 하나뿐이고, $N = 2k$이면 최소점 전체는 $a_k \le x \le a_{k+1}$인 $x$ 전체이다.
6. (라쏘) $m$이 자연수이고 $A$가 $j$번째 열이 $\mathbf{a}_j$인 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $\gamma > 0$이며 $\Phi : \mathbb{R}^n \to \mathbb{R}$를
   $$
   \Phi(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert_1
   $$
   로 정하자. $p \in \mathbb{R}^n$이 $\Phi$의 최소점인 것은 정확히 모든 $j \in \{1, \dots, n\}$에서 다음이 성립할 때이다. $p_j > 0$이면 $\langle \mathbf{a}_j, b - Ap \rangle = \gamma$, $p_j < 0$이면 $\langle \mathbf{a}_j, b - Ap \rangle = -\gamma$, $p_j = 0$이면 $|\langle \mathbf{a}_j, b - Ap \rangle| \le \gamma$이다. 특히 $0_{\mathbb{R}^n}$이 최소점인 것은 정확히 모든 $j$에서 $|\langle \mathbf{a}_j, b \rangle| \le \gamma$일 때이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. $\partial f(p)$ is the set of all subgradients, and for functions on $\mathbb{R}$ it is regarded as a set of real numbers. $e_1, \dots, e_n$ is the standard basis. The following hold. All functions below are convex.

1. (The norm) If $f(x) = \lVert x \rVert$, then $\partial f(0_{\mathbb{R}^n}) = \{z \in \mathbb{R}^n : \lVert z \rVert \le 1\}$, and $\partial f(x) = \{\lVert x \rVert^{-1}x\}$ if $x \ne 0_{\mathbb{R}^n}$.
2. (Sum of absolute values) Write $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$. The subgradients at $x$ of the function whose value at $x$ is $\lVert x \rVert_1$ are all $z \in \mathbb{R}^n$ satisfying the following for all $i$: $z_i = 1$ if $x_i > 0$, $z_i = -1$ if $x_i < 0$, and $|z_i| \le 1$ if $x_i = 0$.
3. (The largest coordinate) If $f(x) = \max\{x_1, \dots, x_n\}$, then $\partial f(x)$ is the convex hull of all $e_i$ with $x_i = f(x)$. That is, it is the set of all $z$ with $z_1, \dots, z_n \ge 0$, $z_1 + \cdots + z_n = 1$ and $z_i = 0$ for all $i$ with $x_i < f(x)$.
4. (Distance to a convex set) Let $K \subseteq \mathbb{R}^n$ be a nonempty closed convex set and $f(x) = \operatorname{dist}(x, K)$.
   - (i) If $x \in K$, then $\partial f(x) = \{z \in N_K(x) : \lVert z \rVert \le 1\}$, where $N_K(x)$ is the normal cone. In particular $\partial f(x) = \{0_{\mathbb{R}^n}\}$ if $x$ is an interior point of $K$.
   - (ii) If $x \notin K$ and $w = \operatorname{near}_K(x)$ is the point of $K$ nearest to $x$, then $\partial f(x) = \{\lVert x - w \rVert^{-1}(x - w)\}$.
5. (The median) Let $N$ be a natural number, $a_1 \le \cdots \le a_N$ real numbers and $F : \mathbb{R} \to \mathbb{R}$ the function $F(x) = |x - a_1| + \cdots + |x - a_N|$. For real $x$ let $l$ be the number of $i$ with $a_i < x$, $r$ the number of $i$ with $a_i > x$ and $q$ the number of $i$ with $a_i = x$.
   - (i) $\partial F(x) = \{s \in \mathbb{R} : l - r - q \le s \le l - r + q\}$.
   - (ii) $x$ is a minimizer of $F$ if and only if $l \le \tfrac{N}{2}$ and $r \le \tfrac{N}{2}$.
   - (iii) If $N = 2k - 1$, then $a_k$ is the only minimizer; if $N = 2k$, then the minimizers are all $x$ with $a_k \le x \le a_{k+1}$.
6. (The lasso) Let $m$ be a natural number, $A$ an $m \times n$ matrix with $j$-th column $\mathbf{a}_j$, $b \in \mathbb{R}^m$ and $\gamma > 0$, and define $\Phi : \mathbb{R}^n \to \mathbb{R}$ by
   $$
   \Phi(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert_1 .
   $$
   A point $p \in \mathbb{R}^n$ is a minimizer of $\Phi$ if and only if the following holds for all $j \in \{1, \dots, n\}$: $\langle \mathbf{a}_j, b - Ap \rangle = \gamma$ if $p_j > 0$, $\langle \mathbf{a}_j, b - Ap \rangle = -\gamma$ if $p_j < 0$, and $|\langle \mathbf{a}_j, b - Ap \rangle| \le \gamma$ if $p_j = 0$. In particular $0_{\mathbb{R}^n}$ is a minimizer if and only if $|\langle \mathbf{a}_j, b \rangle| \le \gamma$ for all $j$.
:::

## 직관

노름의 그래프는 끝이 뾰족한 원뿔입니다. 꼭짓점에서는 원뿔 밖으로 나오지 않는 한 판을 어느 쪽으로든 기울일 수 있으므로 부분기울기가 공 하나를 채우고, 옆면에서는 접평면이 하나로 정해집니다. 집합까지의 거리는 꼭짓점을 집합 전체로 넓힌 것입니다. 집합 안에서는 바닥이 평평하고, 가장자리에서는 바깥쪽으로만 기울일 수 있으며, 밖에서는 가장 가까운 점에서 멀어지는 쪽으로 기울기 $1$로 올라갑니다.

중앙값은 줄다리기로 볼 수 있습니다. 점 $x$에서 보면 왼쪽의 점과 오른쪽의 점이 각각 세기 $1$로 당깁니다. $x$와 겹친 점은 $1$까지의 힘으로 어느 쪽이든 버텨 줍니다. 양쪽 힘의 차이를 겹친 점들이 메울 수 있으면 $x$는 움직이지 않습니다. 멀리 있는 점도 가까운 점과 똑같이 $1$로 당기므로, 한 점이 아주 멀리 떨어져 있어도 결과가 끌려가지 않습니다.

라쏘에서는 좌표마다 이 버티는 힘이 $\gamma$입니다. 어떤 열이 나머지 $b - Ap$를 설명하는 힘이 $\gamma$에 못 미치면 그 좌표는 $0$에서 움직이지 않습니다. 절댓값의 합을 더하면 해의 좌표가 정확히 $0$이 되는 일이 생기는 까닭이 이것입니다.

## 증명

:::idea
(1)과 (4)는 정의의 부등식에 알맞은 점을 넣고, 노름이 $1$ 이하인 두 벡터의 내적이 $1$이면 두 벡터가 같다는 것을 쓴다. (2)는 좌표마다 나누고, (3)은 최댓값의 규칙, (5)는 합의 규칙, (6)은 미분가능한 함수를 더하는 규칙을 쓴다.
:::

:::hint
$\lVert u \rVert = 1$, $\lVert z \rVert \le 1$이고 $\langle z, u \rangle \ge 1$이면 $\lVert z - u \rVert^2 \le 1 - 2 + 1 = 0$이다.
:::

:::hint
(4)의 (i)에서 $y \in \mathbb{R}^n$이고 $v = \operatorname{near}_K(y)$이면 $\langle z, y - x \rangle = \langle z, y - v \rangle + \langle z, v - x \rangle$이다.
:::

:::hint
(5)의 (ii)에서 $0 \in \partial F(x)$는 $|l - r| \le q$이고, $l + r + q = N$이다.
:::

:::proof
**(가).** $u, z \in \mathbb{R}^n$이 $\lVert u \rVert = 1$, $\lVert z \rVert \le 1$, $\langle z, u \rangle \ge 1$을 만족하면 노름의 (5)에 의해 $\lVert z - u \rVert^2 = \lVert z \rVert^2 - 2\langle z, u \rangle + 1 \le 0$이므로 $z = u$이다.

**(1).** $f$가 볼록인 것은 [[convex-function|볼록함수]]의 (5)의 (ii)이다. $\lVert z \rVert \le 1$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 모든 $y$에서 $\langle z, y \rangle \le \lVert y \rVert$이므로 $z \in \partial f(0_{\mathbb{R}^n})$이다. $f$는 $1$-립시츠이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)) [[existence-of-subgradients|부분기울기의 존재]]의 (2)에 의해 모든 점의 부분기울기의 노름은 $1$ 이하이다.

$x \ne 0_{\mathbb{R}^n}$이고 $u = \lVert x \rVert^{-1}x$라 하자. $\langle u, x \rangle = \lVert x \rVert$이므로 모든 $y$에서 $\lVert x \rVert + \langle u, y - x \rangle = \langle u, y \rangle \le \lVert y \rVert$, 곧 $u \in \partial f(x)$이다. $z \in \partial f(x)$이면 정의에 $0_{\mathbb{R}^n}$을 넣어 $0 \ge \lVert x \rVert - \langle z, x \rangle$, 곧 $\langle z, u \rangle \ge 1$을 얻는다. $\lVert z \rVert \le 1$이므로 (가)에 의해 $z = u$이다.

**(2).** 볼록인 것은 볼록함수의 (2)의 (i), (iii)과 (5)의 (ii)이다. 부분기울기의 (7)의 (iii)에 의해 조건은 모든 $i$에서 $z_i$가 $|\cdot|$의 $x_i$에서의 부분기울기라는 것이다. 그러면 모든 $y$에서 $|y_i| \ge |x_i| + z_i(y_i - x_i)$이고, $i$에 대하여 더하면 $z$는 부분기울기이다. 거꾸로 $z$가 부분기울기이고 $i$와 실수 $s$가 주어지면, $i$번째 성분만 $s$로 바꾼 $x$를 $y$로 넣는다. 다른 성분의 항은 지워지고 $|s| \ge |x_i| + z_i(s - x_i)$가 남는다.

**(3).** $i$번째 좌표 함수는 볼록이고 그래디언트는 $e_i$이다. [[subgradient-of-a-maximum|최댓값의 부분기울기]]의 (4)에 의해 첫 문장이 성립하고, (3)에 의해 $\partial f(x)$는 $t_1e_1 + \cdots + t_ne_n = (t_1, \dots, t_n)$ 전체이다. 여기서 $t_i \ge 0$, $t_1 + \cdots + t_n = 1$이고 $x_i < f(x)$이면 $t_i = 0$이다.

**(4).** $f$가 볼록인 것은 [[partial-minimization-and-perspective|부분 최소화와 원근함수]]의 (2)이다. $f$는 $1$-립시츠이므로(점과 집합 사이의 거리의 (3)) 부분기울기의 존재의 (2)에 의해 모든 점의 부분기울기의 노름은 $1$ 이하이다.

(i) $x \in K$이면 $f(x) = 0$이다. $z \in \partial f(x)$이고 $y \in K$이면 $0 = f(y) \ge \langle z, y - x \rangle$이므로 $z \in N_K(x)$이다. 거꾸로 $z \in N_K(x)$, $\lVert z \rVert \le 1$이고 $y \in \mathbb{R}^n$이라 하자. $v = \operatorname{near}_K(y)$로 두면 $\langle z, v - x \rangle \le 0$이므로
$$
\begin{aligned}
\langle z, y - x \rangle &= \langle z, y - v \rangle + \langle z, v - x \rangle \\
&\le \lVert y - v \rVert = f(y)
\end{aligned}
$$
이다. 내부의 점에서는 법선 뿔이 $\{0_{\mathbb{R}^n}\}$이다(일계 최적성 조건과 법선 뿔의 (3)).

(ii) $x \notin K$이면 $\rho = \lVert x - w \rVert = f(x) > 0$이다. $u = \rho^{-1}(x - w)$로 두자. $y \in \mathbb{R}^n$이고 $v = \operatorname{near}_K(y)$이면, 가장 가까운 점의 (2)에 의해 $\langle u, v - w \rangle \le 0$이므로
$$
\begin{aligned}
f(y) &= \lVert y - v \rVert \ge \langle u, y - v \rangle \\
&= \langle u, y - x \rangle + \langle u, x - w \rangle \\
&\quad - \langle u, v - w \rangle \\
&\ge f(x) + \langle u, y - x \rangle
\end{aligned}
$$
이다. 곧 $u \in \partial f(x)$이다. $z \in \partial f(x)$이면 정의에 $w$를 넣어 $0 \ge \rho + \langle z, w - x \rangle$, 곧 $\langle z, u \rangle \ge 1$을 얻고, $\lVert z \rVert \le 1$이므로 (가)에 의해 $z = u$이다.

**(5).** $x$에서의 값이 $|x - a_i|$인 함수의 $x$에서의 부분기울기 전체는, 부분기울기의 (7)의 (iii)과 [[subgradient-sum-and-chain-rule|부분기울기의 계산 법칙]]의 (3)의 (ii)에 의해 $a_i < x$이면 $\{1\}$, $a_i > x$이면 $\{-1\}$, $a_i = x$이면 $[-1, 1]$이다. 계산 법칙의 (2)의 (iii)에 의해 $\partial F(x)$는 이 집합들에서 하나씩 잡은 수의 합 전체이다. $[-1, 1]$의 수 $q$개의 합은 $-q$ 이상 $q$ 이하인 실수 전체이므로 (i)이 성립한다. 부분기울기의 (2)의 (i)에 의해 $x$가 최소점인 것은 $l - r - q \le 0 \le l - r + q$, 곧 $l \le r + q$이고 $r \le l + q$인 것이다. $l + r + q = N$이므로 이것은 $2l \le N$이고 $2r \le N$이라는 것과 같다. 이것이 (ii)이다.

(iii) $N = 2k$라 하자. $x < a_k$이면 $a_k, \dots, a_N$이 모두 $x$보다 크므로 $r \ge k + 1$이고, $x > a_{k+1}$이면 $l \ge k + 1$이다. $a_k \le x \le a_{k+1}$이면 $x$보다 작은 것은 $a_1, \dots, a_k$ 가운데에만, 큰 것은 $a_{k+1}, \dots, a_N$ 가운데에만 있으므로 $l \le k$, $r \le k$이다. $N = 2k - 1$이라 하자. $x < a_k$이면 $r \ge k > \tfrac{N}{2}$이고 $x > a_k$이면 $l \ge k > \tfrac{N}{2}$이다. $x = a_k$이면 $l \le k - 1$, $r \le k - 1$이다.

**(6).** $g(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2$은 볼록이고([[convex-function-examples|볼록함수의 예]]의 (3)), 일계 최적성 조건과 법선 뿔의 (1)의 (iii), (iv)에 의해 $\operatorname{grad} g(p) = A^T(Ap - b)$이다. (2)의 함수의 $p$에서의 부분기울기 전체를 $B$라 하면, 부분기울기의 (3)의 (i)과 계산 법칙의 (1)에 의해
$$
\begin{aligned}
&\partial\Phi(p) \\
&\quad = \{\gamma z + A^T(Ap - b) : z \in B\}
\end{aligned}
$$
이다. $p$가 최소점인 것은 $0_{\mathbb{R}^n}$이 이 집합에 드는 것, 곧 $\gamma^{-1}A^T(b - Ap) \in B$인 것이다. [[transpose|전치행렬]]의 (2)에 의해 $A^T(b - Ap)$의 $j$번째 성분은 $\langle \mathbf{a}_j, b - Ap \rangle$이므로 (2)의 조건이 주장한 조건이다.
:::

## 예시와 반례

:::example[점이 겹치거나 짝수 개일 때의 중앙값]
$1, 2, 2, 9$이면 $N = 4$, $a_2 = a_3 = 2$이므로 최소점은 $2$ 하나뿐입니다. $x = 2$에서 $l = 1$, $r = 1$, $q = 2$이고 $\partial F(2) = [-2, 2]$입니다. $1, 2, 4, 9$이면 $2 \le x \le 4$인 $x$가 모두 최소점이고, 그 사이에서 $F$의 값은 $(x - 1) + (x - 2) + (4 - x) + (9 - x) = 10$입니다.
:::

:::example[반평면까지의 거리]
$\mathbb{R}^2$에서 $K = \{x : x_2 \le 0\}$이면 $\operatorname{dist}(x, K) = \max\{x_2, 0\}$입니다. $x_2 > 0$이면 부분기울기는 $(0, 1)$뿐이고, $x_2 < 0$이면 영벡터뿐입니다. $x_2 = 0$인 가장자리에서는 법선 뿔이 $\{(0, s) : s \ge 0\}$이므로 부분기울기는 $0 \le s \le 1$인 $(0, s)$ 전체입니다. 최댓값의 부분기울기로 계산해도 $(0, 1)$과 $(0, 0)$의 볼록 껍질로 같습니다.
:::

:::example[변수가 하나인 라쏘]
$n = m = 1$이고 $A$의 성분이 $1$이면 $\Phi(x) = \tfrac{1}{2}(x - b)^2 + \gamma|x|$입니다. $p > 0$이 최소점인 것은 $b - p = \gamma$, 곧 $p = b - \gamma$일 때이므로 $b > \gamma$여야 합니다. 같은 방법으로 $b < -\gamma$이면 $p = b + \gamma$이고, $|b| \le \gamma$이면 $p = 0$입니다. $b$를 $0$ 쪽으로 $\gamma$만큼 당기고, $0$을 지나칠 만큼이면 $0$에 멈춥니다.
:::

:::counterexample[중앙값과 평균은 다르다]
$0, 0, 9$에서 $F(x) = 2|x| + |x - 9|$의 최소점은 $0$이고 $F(0) = 9$입니다. 평균 $3$에서는 $F(3) = 6 + 6 = 12$로 더 큽니다. 거리의 합을 최소로 하는 점을 평균에서 찾으면 안 됩니다.
:::

## 확인 질문

:::check[가장자리에서의 거리]
$K = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$이고 $\lVert x \rVert = 1$일 때, $\operatorname{dist}(\cdot, K)$의 $x$에서의 부분기울기는 무엇입니까?

---

$0 \le s \le 1$인 $sx$ 전체입니다. $z \in N_K(x)$이면 모든 $\lVert y \rVert \le 1$에서 $\langle z, y \rangle \le \langle z, x \rangle$이고, $z \ne 0_{\mathbb{R}^n}$일 때 $y = \lVert z \rVert^{-1}z$를 넣으면 $\lVert z \rVert \le \langle z, x \rangle$이므로 $z = \lVert z \rVert x$입니다. 거꾸로 $s \ge 0$이면 $\langle sx, y - x \rangle \le s - s = 0$입니다.
:::

:::check[라쏘의 해가 영벡터가 되는 γ]
$b$와 $A$가 주어졌을 때 $\gamma$가 얼마나 크면 $0_{\mathbb{R}^n}$이 $\Phi$의 최소점입니까?

---

$\gamma$가 $|\langle \mathbf{a}_1, b \rangle|, \dots, |\langle \mathbf{a}_n, b \rangle|$의 최댓값 이상이면 됩니다. (6)의 마지막 문장이 이것이 필요충분하다고 말합니다.
:::
