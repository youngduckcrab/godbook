---
title: 볼록집합의 방향공간과 차원
title_en: Direction Space and Dimension of a Convex Set
aliases: [방향공간, 볼록집합의 차원, direction space, dimension of a convex set]
kind: definition
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: 공집합이 아닌 볼록집합의 두 점의 차에 실수를 곱한 벡터 전체는 부분공간이고, 이것을 방향공간, 그 차원을 볼록집합의 차원이라 한다. 유클리드 공간의 볼록집합에서 내부가 공집합이 아닌 것, 차원이 전체 공간의 차원과 같은 것, 한 초평면에 들지 않는 것이 서로 같은 조건임을 증명하고, 방향공간의 벡터와의 내적이 일정한 볼록 부분집합은 차원이 더 작다는 것을 보인다.
requires: [set, subset, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, disjoint-union-count, finite-preimages-lemma, real-number-arithmetic, vector-space, vector-space-over-a-field, real-function-space, subspace, linear-combination-and-span, linear-independence, dimension, dimension-of-subspace, finite-sum-of-vectors, standard-basis, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthogonal-complement, euclidean-metric-on-rn, open-ball, interior-and-closure, closure-in-a-metric-space, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, geometric-simplex, convex-set, convex-hull-of-a-set, half-space, supporting-hyperplane-theorem]
sources:
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Definition 3.1, Proposition 3.3 과 증명, p.25"
    checked: original
    note: "출처는 아핀공간의 공집합이 아닌 볼록집합 S 의 차원을 S 를 품는 가장 작은 아핀 부분집합의 차원으로 정의하고, S 의 내부가 공집합이 아닌 것은 S 의 차원이 전체의 차원과 같은 것이라고 진술한다. 이 항목은 두 점의 차가 만드는 부분공간의 차원으로 정의하고, (3)의 (a)와 (b)가 출처의 진술이다. 출처의 증명은 한 방향에서 S 에 든 d + 1 개의 점으로 된 틀의 무게중심이 내부의 점이라고 적고 그 까닭은 따로 적지 않는다. 이 항목은 표준기저를 두 점의 차의 배수로 나타내는 유한 개의 점을 모으고, 그 무게중심이 볼록 껍질의 내부에 든다는 것을 받침 초평면 정리의 (1)로 보인다. 출처는 이 명제가 무한차원에서는 거짓이라고도 적는다."
  - ref: habring-convex-optimization
    loc: "3 separation theorems, Lemma 3.10 과 증명, pp.34–35"
    checked: original
    note: "출처는 ℝ^d 의 볼록집합의 내부가 공집합이면 그 집합을 품는 초평면이 있다고 진술한다. (3)에서 (a)가 성립하지 않으면 (c)도 성립하지 않는다는 방향이다. 출처의 증명은 0 을 집합의 점으로 옮긴 뒤 일차독립인 d 개의 점의 합에 1/(2d) 를 곱한 점이 내부에 든다는 것을 계수로 직접 보인다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$V$는 [[vector-space|벡터공간]]이고 $0_V$는 그 영벡터이다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, 볼록 껍질 $\operatorname{conv} A$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. $n$이 자연수이면 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[euclidean-metric-on-rn|유클리드 거리]], 그 거리위상을 준다. 초평면 $H(a, \beta)$는 [[half-space|초평면과 반공간]]의 것이다.

**방향공간과 차원.** $K \subseteq V$가 공집합이 아닌 볼록집합이라 하자.
$$
\begin{aligned}
&\operatorname{Dir} K \\
&\quad = \{s(x - y) : x, y \in K,\ s \in \mathbb{R}\}
\end{aligned}
$$
을 $K$의 **방향공간**(direction space)이라 한다. 아래 (1)에 의해 이것은 $V$의 [[subspace|부분공간]]이다. $\operatorname{Dir} K$가 [[dimension|유한차원]]이면 그 차원을 $K$의 **차원**(dimension)이라 하고 $\dim K$로 쓴다. $V = \mathbb{R}^n$이면 $\operatorname{Dir} K$는 늘 유한차원이다. 공집합의 방향공간과 차원은 정의하지 않는다.

다음이 성립한다. 아래에서 $K \subseteq V$는 공집합이 아닌 볼록집합이다.

1. (부분공간) $\operatorname{Dir} K$는 $V$의 부분공간이고, 모든 $x, y \in K$에서 $x - y \in \operatorname{Dir} K$이다. $p \in K$이고 $E$가 모든 $x \in K$에서 $x - p \in E$인 $V$의 부분공간이면 $\operatorname{Dir} K \subseteq E$이다.
2. (비교와 작은 경우)
   - (i) $D \subseteq K$가 공집합이 아닌 볼록집합이면 $\operatorname{Dir} D \subseteq \operatorname{Dir} K$이다. 따라서 $\dim K$가 정해지면 $\dim D$도 정해지고 $\dim D \le \dim K$이다.
   - (ii) $K$가 한 점 집합인 것은 정확히 $\dim K = 0$일 때이다.
   - (iii) $U$가 $V$의 부분공간이면 $\operatorname{Dir} U = U$이다. 따라서 $U$가 유한차원이면 볼록집합으로서의 차원과 부분공간으로서의 차원은 같다.
   - (iv) $b \in V$이면 $\{x + b : x \in K\}$의 방향공간은 $\operatorname{Dir} K$이다.
3. ($\mathbb{R}^n$에서의 내부) $V = \mathbb{R}^n$이면 $0 \le \dim K \le n$이고 다음 셋은 서로 같은 말이다.
   - (a) $\operatorname{Int} K \ne \emptyset$이다.
   - (b) $\dim K = n$이다.
   - (c) $K$를 품는 초평면은 없다. 곧 $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이고 $\beta$가 실수이면 $K \subseteq H(a, \beta)$가 아니다.
4. (초평면으로 자르면 차원이 줄어든다) $V = \mathbb{R}^n$이고 $a \in \operatorname{Dir} K$, $a \ne 0_{\mathbb{R}^n}$이라 하자. $D \subseteq K$가 공집합이 아닌 볼록집합이고 모든 $x, y \in D$에서 $\langle a, x \rangle = \langle a, y \rangle$이면 $\dim D < \dim K$이다.
5. (기하적 단체) $V = \mathbb{R}^n$이고 $A \subseteq \mathbb{R}^n$이 [[geometric-simplex|기하적으로 독립]]인 공집합이 아닌 유한집합이면 $\dim(\operatorname{conv} A) = |A| - 1$이다. 곧 기하적 단체의 차원은 볼록집합으로서의 차원과 같다.
:::

:::english
$V$ is a vector space with zero vector $0_V$. Convex sets are as in the entry on convex sets, and the convex hull $\operatorname{conv} A$ is as in the entry on the convex hull of a set. For a natural number $n$, $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the Euclidean metric and its metric topology. Hyperplanes $H(a, \beta)$ are as in the entry on hyperplanes and half-spaces.

**Direction space and dimension.** Let $K \subseteq V$ be a nonempty convex set. The set
$$
\begin{aligned}
&\operatorname{Dir} K \\
&\quad = \{s(x - y) : x, y \in K,\ s \in \mathbb{R}\}
\end{aligned}
$$
is called the **direction space** of $K$. By (1) below it is a subspace of $V$. If $\operatorname{Dir} K$ is finite-dimensional, its dimension is called the **dimension** of $K$ and written $\dim K$. If $V = \mathbb{R}^n$, then $\operatorname{Dir} K$ is always finite-dimensional. The direction space and the dimension of the empty set are not defined.

The following hold, where $K \subseteq V$ is a nonempty convex set.

1. (Subspace) $\operatorname{Dir} K$ is a subspace of $V$, and $x - y \in \operatorname{Dir} K$ for all $x, y \in K$. If $p \in K$ and $E$ is a subspace of $V$ with $x - p \in E$ for all $x \in K$, then $\operatorname{Dir} K \subseteq E$.
2. (Comparison and small cases)
   - (i) If $D \subseteq K$ is a nonempty convex set, then $\operatorname{Dir} D \subseteq \operatorname{Dir} K$. Hence, if $\dim K$ is defined, so is $\dim D$, and $\dim D \le \dim K$.
   - (ii) $K$ is a one-point set exactly when $\dim K = 0$.
   - (iii) If $U$ is a subspace of $V$, then $\operatorname{Dir} U = U$. Hence, if $U$ is finite-dimensional, its dimension as a convex set equals its dimension as a subspace.
   - (iv) If $b \in V$, then the direction space of $\{x + b : x \in K\}$ is $\operatorname{Dir} K$.
3. (Interior in $\mathbb{R}^n$) If $V = \mathbb{R}^n$, then $0 \le \dim K \le n$ and the following three are equivalent.
   - (a) $\operatorname{Int} K \ne \emptyset$.
   - (b) $\dim K = n$.
   - (c) No hyperplane contains $K$. That is, $K \subseteq H(a, \beta)$ holds for no $a \in \mathbb{R}^n$ with $a \ne 0_{\mathbb{R}^n}$ and no real $\beta$.
4. (Cutting by a hyperplane lowers the dimension) Let $V = \mathbb{R}^n$ and $a \in \operatorname{Dir} K$, $a \ne 0_{\mathbb{R}^n}$. If $D \subseteq K$ is a nonempty convex set with $\langle a, x \rangle = \langle a, y \rangle$ for all $x, y \in D$, then $\dim D < \dim K$.
5. (Geometric simplices) If $V = \mathbb{R}^n$ and $A \subseteq \mathbb{R}^n$ is a nonempty finite set that is geometrically independent, then $\dim(\operatorname{conv} A) = |A| - 1$. That is, the dimension of a geometric simplex equals its dimension as a convex set.
:::

## 직관

공간에 놓인 종이 한 장은 두께가 없는 판이고, 그 위에서는 두 방향으로만 움직일 수 있습니다. 공간은 $3$차원이지만 종이는 $2$차원이라고 말하고 싶습니다. 방향공간은 이 말을 정확하게 만듭니다. $K$ 안의 두 점을 잇는 벡터 $x - y$들이 $K$ 안에서 움직일 수 있는 방향이고, 그 배수까지 모두 모으면 부분공간이 됩니다. 그 부분공간의 차원이 $K$의 차원입니다.

$K$가 볼록이라는 것이 여기서 일을 합니다. 두 방향 $x - y$와 $x' - y'$의 합도 다시 $K$의 두 점의 차의 배수여야 부분공간이 되는데, $x$와 $x'$의 중점과 $y$와 $y'$의 중점이 $K$에 들기 때문에 그렇게 됩니다. 볼록이 아닌 집합에서는 두 점의 차의 배수만 모아서는 부분공간이 되지 않을 수 있습니다.

(3)은 "내부가 있다"는 위상의 말을 선형대수의 말로 바꿉니다. $\mathbb{R}^n$의 볼록집합은 내부가 있거나, 아니면 초평면 하나에 통째로 들어 있습니다. 볼록집합이 아니면 이런 양자택일이 성립하지 않습니다. 평면의 원은 내부가 없지만 어느 직선에도 들지 않습니다.

(4)는 차원에 대한 귀납을 돌리는 톱니바퀴입니다. $K$ 안에서 실제로 움직일 수 있는 방향 $a$를 골라 $\langle a, x \rangle$의 값을 고정하면 방향공간의 차원이 적어도 $1$ 줄어듭니다. $a$가 $\operatorname{Dir} K$에 든다는 가정은 필요합니다. 종이에 수직인 $a$를 고르면 $\langle a, x \rangle$는 처음부터 종이 위에서 일정하므로 아무것도 잘리지 않습니다.

## 증명

:::idea
(1)의 합은 두 차의 계수를 $0$ 이상으로 맞춘 뒤 볼록 결합으로 묶는다. (3)에서 (b)이면 (a)라는 부분은 표준기저의 벡터를 하나씩 $K$의 두 점의 차의 배수로 쓰고, 쓰인 유한 개의 점의 무게중심이 그 볼록 껍질의 내부에 든다는 것을 받침 초평면 정리의 (1)로 확인한다. (4)는 $a$가 $\operatorname{Dir} K$에는 들고 $\operatorname{Dir} D$에는 들지 않는다는 것이다.
:::

:::hint
$s(x - y) + s'(x' - y')$에서 $s < 0$이면 $s(x - y) = (-s)(y - x)$이므로 $s, s' \ge 0$이라고 해도 됩니다. $\sigma = s + s' > 0$일 때 $\tfrac{s}{\sigma}x + \tfrac{s'}{\sigma}x'$은 $K$의 점입니다.
:::

:::hint
유한집합 $A$의 무게중심 $q$에서는 $\sum_{x \in A} \langle a, x - q \rangle = 0$입니다. 모든 항이 $0$ 이하이면 모든 항이 $0$입니다.
:::

:::proof
**(1)의 증명.** $K \ne \emptyset$이므로 $x \in K$를 잡으면 $0_V = 0(x - x) \in \operatorname{Dir} K$이다. $\operatorname{Dir} K$의 원소의 실수배는 정의에 의해 $\operatorname{Dir} K$에 든다. $u = s(x - y)$, $u' = s'(x' - y')$이고 $x, y, x', y' \in K$라 하자. $s < 0$이면 $s(x - y) = (-s)(y - x)$이므로 $x$와 $y$를 바꾸어 $s \ge 0$이라 할 수 있고, $s' \ge 0$이라고도 할 수 있다. $\sigma = s + s'$으로 두자. $\sigma = 0$이면 $s = s' = 0$이고 $u + u' = 0_V \in \operatorname{Dir} K$이다. $\sigma > 0$이면
$$
\begin{aligned}
w &= \tfrac{s}{\sigma}x + \tfrac{s'}{\sigma}x', \\
w' &= \tfrac{s}{\sigma}y + \tfrac{s'}{\sigma}y'
\end{aligned}
$$
은 $K$의 두 점의 볼록 결합이므로 $K$에 들고, $u + u' = \sigma(w - w') \in \operatorname{Dir} K$이다. 따라서 $\operatorname{Dir} K$는 부분공간이다. $s = 1$로 두면 $x - y \in \operatorname{Dir} K$이다.

$E$가 진술의 부분공간이면 $x, y \in K$와 실수 $s$에 대하여 $s(x - y) = s\bigl((x - p) - (y - p)\bigr) \in E$이므로 $\operatorname{Dir} K \subseteq E$이다. $V = \mathbb{R}^n$이면 [[dimension|유한차원과 차원]]의 4와 [[dimension-of-subspace|부분공간의 차원]]의 1, 2에 의해 $\operatorname{Dir} K$는 유한차원이고 그 차원은 $0$ 이상 $n$ 이하이다.

**(2)의 증명.** (i) 포함은 정의에서 나오고, 나머지는 부분공간의 차원의 5이다.

(ii) $K = \{x\}$이면 $\operatorname{Dir} K = \{0_V\}$이고 유한차원과 차원의 3에 의해 $\dim K = 0$이다. 거꾸로 $\dim K = 0$이면 같은 번호에 의해 $\operatorname{Dir} K = \{0_V\}$이므로 모든 $x, y \in K$에서 $x - y = 0_V$이다. $K \ne \emptyset$이므로 $K$는 한 점 집합이다.

(iii) $U$는 볼록집합의 (2)의 (i)에 의해 볼록이다. $x, y \in U$이면 $s(x - y) \in U$이고, $x \in U$이면 $x = 1(x - 0_V) \in \operatorname{Dir} U$이다.

(iv) $\{x + b : x \in K\}$는 볼록집합의 (2)의 (iv)에 의해 볼록이고, $(x + b) - (y + b) = x - y$이다.

**(3)의 증명.** $0 \le \dim K \le n$은 (1)의 증명에서 보였다.

(a)이면 (c)임을 보인다. $p \in \operatorname{Int} K$이면 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 $B(p, r) \subseteq K$인 $r > 0$이 있다. $a \ne 0_{\mathbb{R}^n}$이라 하고 $q = p + \tfrac{r}{2}\lVert a \rVert^{-1}a$로 두면 $\lVert q - p \rVert = \tfrac{r}{2}$이므로 $p, q \in K$이고 $\langle a, q \rangle - \langle a, p \rangle = \tfrac{r}{2}\lVert a \rVert > 0$이다. 따라서 $K$는 어떤 $H(a, \beta)$에도 포함되지 않는다.

(c)이면 (b)임을 보인다. $\dim K \ne n$이라 하자. $L = \operatorname{Dir} K$로 두면 $L \ne \mathbb{R}^n$이다. [[orthogonal-complement|직교 여공간]]의 (3)에 의해 $\mathbb{R}^n$의 모든 원소는 $L$의 원소와 $L^\perp$의 원소의 합이므로, $L^\perp = \{0_{\mathbb{R}^n}\}$이면 $L = \mathbb{R}^n$이 되어 어긋난다. 따라서 $a \in L^\perp$, $a \ne 0_{\mathbb{R}^n}$이 있다. $p \in K$를 하나 잡으면 모든 $x \in K$에서 $x - p \in L$이므로 $\langle a, x \rangle = \langle a, p \rangle$이다. 곧 $K \subseteq H(a, \langle a, p \rangle)$이고 (c)가 성립하지 않는다.

(b)이면 (a)임을 보인다. $\dim K = n$이면 부분공간의 차원의 3에 의해 $\operatorname{Dir} K = \mathbb{R}^n$이다. $e_1, \dots, e_n$을 [[standard-basis|표준기저]]라 하자. $k \in \{1, \dots, n\}$마다 $e_k = s(x - y)$인 실수 $s$와 $(x, y) \in K \times K$가 있으므로, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해, 모든 $k$에서 $e_k$가 $x_k - y_k$의 실수배인 $K \times K$의 원소의 열 $(x_1, y_1), \dots, (x_n, y_n)$이 있다. $A = \{x_1, \dots, x_n\} \cup \{y_1, \dots, y_n\}$은 [[image-of-finite-set|유한집합의 상]]의 1과 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $K$의 공집합이 아닌 유한 부분집합이다. $q = \sum_{x \in A} |A|^{-1}x$로 두자. $q \in \operatorname{Int}(\operatorname{conv} A)$임을 받침 초평면 정리의 (1)로 보인다.

$\lVert a \rVert = 1$이고 모든 $x \in A$에서 $\langle a, x - q \rangle \le 0$인 $a \in \mathbb{R}^n$이 있다고 하자. $x$에서의 값이 $\langle a, x \rangle$인 함수는 선형이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)에 의해 $\sum_{x \in A} \langle a, x \rangle = |A|\langle a, q \rangle$이고, 따라서
$$
\sum_{x \in A} \langle a, x - q \rangle = 0
$$
이다. 항이 모두 $0$ 이하이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)을 부호를 바꾼 항에 쓰면 항은 모두 $0$이다. 곧 모든 $x \in A$에서 $\langle a, x \rangle = \langle a, q \rangle$이다. 그러면 모든 $k$에서 $\langle a, x_k - y_k \rangle = 0$이고 $\langle a, e_k \rangle = 0$이므로 $a = 0_{\mathbb{R}^n}$이다. 이것은 $\lVert a \rVert = 1$에 어긋난다. 그러므로 $\lVert a \rVert = 1$인 모든 $a$에 대하여 $\langle a, x - q \rangle > 0$인 $x \in A$가 있고, [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (1)에 의해 $q \in \operatorname{Int}(\operatorname{conv} A)$이다. 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} A \subseteq K$이므로 [[interior-and-closure|내부와 폐포]]의 4에 의해 $q \in \operatorname{Int} K$이다.

**(4)의 증명.** $\operatorname{Dir} D$의 모든 원소 $s(x - y)$($x, y \in D$)에서 $\langle a, s(x - y) \rangle = 0$이다. $\langle a, a \rangle > 0$이므로 $a \notin \operatorname{Dir} D$이다. (2)의 (i)에 의해 $\operatorname{Dir} D \subseteq \operatorname{Dir} K$이고 $a \in \operatorname{Dir} K$이므로 두 부분공간은 다르다. 부분공간의 차원의 5에 의해 $\dim D < \dim K$이다.

**(5)의 증명.** $|A| = m + 1$이라 하고 $a_0 \in A$를 하나 잡자. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 전단사 $h : \{1, \dots, m\} \to A - \{a_0\}$이 있다. $v_k = h(k) - a_0$으로 두고 $E = \operatorname{span}(v_1, \dots, v_m)$이라 하자($m = 0$이면 $E = \{0_{\mathbb{R}^n}\}$이다).

$\operatorname{Dir}(\operatorname{conv} A) = E$이다. 볼록 껍질의 (2)의 (i)에 의해 $A \subseteq \operatorname{conv} A$이므로 (1)에 의해 $v_k \in \operatorname{Dir}(\operatorname{conv} A)$이고, [[linear-combination-and-span|일차결합과 생성]]의 (N3)에 의해 $E \subseteq \operatorname{Dir}(\operatorname{conv} A)$이다. 거꾸로 $x \in \operatorname{conv} A$이고 $t$가 $x = \sum_{a \in A} t(a)\,a$인 $A$ 위의 볼록 계수이면
$$
\begin{aligned}
&x - a_0 = \sum_{a \in A} t(a)(a - a_0) \\
&\quad = t(h(1))v_1 + \cdots + t(h(m))v_m
\end{aligned}
$$
은 $E$의 원소이다. $a_0 \in \operatorname{conv} A$이므로 (1)에 의해 $\operatorname{Dir}(\operatorname{conv} A) \subseteq E$이다.

$v_1, \dots, v_m$은 [[linear-independence|일차독립]]이다. 실수의 열 $\alpha_1, \dots, \alpha_m$이 $\alpha_1 v_1 + \cdots + \alpha_m v_m = 0_{\mathbb{R}^n}$을 만족한다고 하고, $c(h(k)) = \alpha_k$, $c(a_0) = -(\alpha_1 + \cdots + \alpha_m)$으로 함수 $c : A \to \mathbb{R}$를 정하자. 그러면 $\sum_{a \in A} c(a) = 0$이고
$$
\begin{aligned}
\sum_{a \in A} c(a)\,a &= \sum_{a \in A} c(a)(a - a_0) \\
&= \alpha_1 v_1 + \cdots + \alpha_m v_m \\
&= 0_{\mathbb{R}^n}
\end{aligned}
$$
이다. $A$가 기하적으로 독립이므로 $c$의 값은 모두 $0$이고 $\alpha_k$는 모두 $0$이다. 따라서 부분공간의 차원의 4에 의해 $\dim E = m = |A| - 1$이다.
:::

## 예시와 반례

:::example[평면의 선분]
$\mathbb{R}^2$에서 $K = \operatorname{conv}\{(1, 0), (0, 1)\}$이라 합시다. $K$의 점은 $(1 - t, t)$($0 \le t \le 1$)의 꼴이므로 두 점의 차는 $(t' - t)(1, -1)$의 꼴이고, $\operatorname{Dir} K = \{s(1, -1) : s \in \mathbb{R}\}$, $\dim K = 1$입니다. $K$는 직선 $x_1 + x_2 = 1$에 들어 있고 내부는 공집합입니다. $K$ 자신은 원점을 지나지 않지만 방향공간은 부분공간이므로 원점을 지납니다.
:::

:::example[원판을 자른 두 가지 방법]
$K = C(0_{\mathbb{R}^2}, 1)$이면 $\dim K = 2$입니다. $a = (1, 0)$이라 할 때 $\{x \in K : x_1 = 0\}$은 길이 $2$인 선분이고 차원은 $1$이며, $\{x \in K : x_1 = 1\}$은 한 점 $(1, 0)$이고 차원은 $0$입니다. (4)는 차원이 줄어든다고만 말하고 꼭 $1$만큼 줄어든다고 말하지 않습니다.
:::

:::counterexample[볼록이 아닌 세 점 집합]
$S = \{(0, 0), (1, 0), (0, 1)\} \subseteq \mathbb{R}^2$에서 두 점의 차의 실수배를 모두 모으면 세 직선 $\{s(1, 0)\}$, $\{s(0, 1)\}$, $\{s(1, -1)\}$의 합집합입니다. $(1, 0) + (0, 1) = (1, 1)$은 여기에 들지 않으므로 이 집합은 부분공간이 아닙니다. (1)의 증명에서 $w$와 $w'$이 집합에 든다는 것이 볼록이라는 가정에서 나왔습니다.
:::

:::counterexample[방향공간에 들지 않는 벡터로 자르기]
$K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ x_2 = 0\}$이고 $a = (0, 1)$이면 모든 $x, y \in K$에서 $\langle a, x \rangle = 0 = \langle a, y \rangle$입니다. $D = K$로 두면 (4)의 다른 조건은 모두 성립하지만 $\dim D = \dim K = 1$입니다. $a$는 $\operatorname{Dir} K = \{s(1, 0) : s \in \mathbb{R}\}$의 원소가 아닙니다.
:::

## 확인 질문

:::check[열린집합이 아닌 볼록집합의 내부]
$K = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 \le x_2 \le x_1\}$의 내부는 공집합이 아닙니까? 내부의 점을 찾지 않고 답해 봅시다.

---

공집합이 아닙니다. $K$는 일차부등식으로 정한 집합들의 교집합이므로 볼록이고, $p = \bigl(\tfrac{1}{2}, 0\bigr)$, $\bigl(\tfrac{1}{4}, 0\bigr)$, $\bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$은 $K$의 점입니다. 뒤의 두 점에서 $p$를 뺀 $\bigl(-\tfrac{1}{4}, 0\bigr)$과 $\bigl(0, \tfrac{1}{2}\bigr)$은 $\operatorname{Dir} K$에 들고 $\mathbb{R}^2$를 생성하므로 $\dim K = 2$입니다. (3)에 의해 $\operatorname{Int} K \ne \emptyset$입니다.
:::

:::check[차원이 같은 볼록 부분집합]
$D \subseteq K \subseteq \mathbb{R}^n$이 둘 다 공집합이 아닌 볼록집합이고 $\dim D = \dim K$이면 $D = K$입니까?

---

아닐 수 있습니다. $\mathbb{R}^2$에서 $D = C(0_{\mathbb{R}^2}, 1)$, $K = C(0_{\mathbb{R}^2}, 2)$는 둘 다 내부가 공집합이 아니므로 차원이 $2$이지만 서로 다릅니다. 같아지는 것은 방향공간입니다. $\operatorname{Dir} D \subseteq \operatorname{Dir} K$이고 차원이 같으므로 두 부분공간은 같습니다. 부분공간끼리는 차원이 같으면 같지만, 볼록집합은 방향공간만으로 정해지지 않습니다.
:::
