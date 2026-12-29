---
title: 짧은 일차독립 격자벡터
title_en: Short Linearly Independent Lattice Vectors
aliases: [격자의 짧은 일차독립 벡터, 민코프스키 둘째 정리의 약한 꼴, short independent lattice vectors, successive minima, weak form of Minkowski's second theorem]
kind: lemma
field: convex-geometry
msc: ["11H06", "52C07"]
level: undergrad
summary: k 차원 유클리드 공간의 격자에는 일차독립인 벡터 k 개로서, 앞의 것들이 생성하는 부분공간 밖의 격자점보다 길지 않게 차례로 고른 것이 있다. 그 길이의 곱은 여부피의 상수배 이하이고 상수는 k 의 제곱근의 k 제곱이다.
requires: [set, function, finite-set, maximum-of-finite-set, mathematical-induction, real-function-space, power-of-a-real-number, square-root-exists, finite-product-of-reals, vector-space, linear-combination-and-span, linear-independence, basis, dimension, independent-and-spanning-bounds, independent-list-extension, linear-map-determined-by-basis, matrix, matrix-of-a-linear-map, matrix-product, determinant, determinant-of-product, determinant-of-triangular-matrix, inner-product-space, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, gram-schmidt-process, orthogonal-matrix, standard-basis, euclidean-metric-on-rn, compact-metric-closed-and-bounded, convex-set, jordan-measurable-set, volume-under-linear-map, group, subgroup, lattice-in-rn, minkowski-convex-body-theorem]
proof: full
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "4. The structure of Bohr sets, successive minima 의 정의와 Proposition 4.1 (Minkowski's second theorem), p. 9; Proposition 4.2 의 증명에서 일차독립인 벡터를 귀납으로 잡는 대목, p. 10"
    checked: original
    note: "출처는 민코프스키의 둘째 정리를 증명 없이 인용한다. 그 정리는 원점에 대해 대칭인 볼록집합 아무것이나 다룬다. 이 항목은 유클리드 노름의 경우에 상수가 더 큰 꼴을 증명한다. 증명은 그람–슈미트 과정으로 축을 바로잡고 첫째 정리, 곧 민코프스키 볼록체 정리를 한 번 쓴다. 벡터의 길이를 연속한 최소라는 하한으로 정하지 않고 실제로 짧은 격자벡터를 차례로 잡는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 자연수이고 $\mathfrak{L}$이 $\mathbb{R}^k$의 격자라 하자. 격자와 여부피 $\operatorname{covol}(\mathfrak{L})$은 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 것이고, $\lVert \cdot \rVert$는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 노름이다. $\operatorname{span}$은 [[linear-combination-and-span|생성]]의 것이고 길이 $0$인 열이 생성하는 부분공간은 $\{0\}$이다. $\sqrt{k}$는 [[square-root-exists|제곱근의 존재]]의 것이다.

그러면 다음을 모두 만족하는 $\mathfrak{L}$의 원소의 열 $v_1, \dots, v_k$가 있다.

1. $v_1, \dots, v_k$는 [[linear-independence|일차독립]]이다. 따라서 $\mathbb{R}^k$의 [[basis|기저]]이다.
2. (차례로 가장 짧은 것) $1 \le j \le k$이고 $x \in \mathfrak{L}$이며 $x \notin \operatorname{span}(v_1, \dots, v_{j-1})$이면 $\lVert v_j \rVert \le \lVert x \rVert$이다. 특히 $0 < \lVert v_1 \rVert \le \lVert v_2 \rVert \le \cdots \le \lVert v_k \rVert$이고, $v_1$은 $\mathfrak{L}$의 $0$이 아닌 원소 가운데 가장 짧은 것이다.
3. (길이의 곱) $\lVert v_1 \rVert \lVert v_2 \rVert \cdots \lVert v_k \rVert \le (\sqrt{k})^k \operatorname{covol}(\mathfrak{L})$이다.

(1)과 (2)를 만족하는 열은 모두 (3)도 만족한다.
:::

:::english
Let $k$ be a positive integer and let $\mathfrak{L}$ be a lattice in $\mathbb{R}^k$. Lattices and the covolume $\operatorname{covol}(\mathfrak{L})$ are as in the entry on lattices in $\mathbb{R}^n$, and $\lVert \cdot \rVert$ is the norm of the entry on the euclidean metric on $\mathbb{R}^n$. The span $\operatorname{span}$ is as in the entry on linear combinations and span, and the subspace spanned by the sequence of length $0$ is $\{0\}$. The square root $\sqrt{k}$ is as in the entry on the existence of square roots.

Then there is a sequence $v_1, \dots, v_k$ of elements of $\mathfrak{L}$ satisfying all of the following.

1. $v_1, \dots, v_k$ are linearly independent. Hence they form a basis of $\mathbb{R}^k$.
2. (Shortest one after another) If $1 \le j \le k$, $x \in \mathfrak{L}$ and $x \notin \operatorname{span}(v_1, \dots, v_{j-1})$, then $\lVert v_j \rVert \le \lVert x \rVert$. In particular $0 < \lVert v_1 \rVert \le \lVert v_2 \rVert \le \cdots \le \lVert v_k \rVert$, and $v_1$ is a shortest nonzero element of $\mathfrak{L}$.
3. (Product of the lengths) $\lVert v_1 \rVert \lVert v_2 \rVert \cdots \lVert v_k \rVert \le (\sqrt{k})^k \operatorname{covol}(\mathfrak{L})$.

Every sequence satisfying (1) and (2) also satisfies (3).
:::

## 직관

격자에서 가장 짧은 벡터를 하나 고르고, 그 직선 밖에서 가장 짧은 것을 고르고, 다시 그 평면 밖에서 가장 짧은 것을 고르는 일을 되풀이합니다. 이렇게 고른 벡터들이 모두 길 수는 없다는 것이 이 보조정리입니다. 격자의 점이 촘촘한 정도는 여부피로 정해져 있기 때문입니다. 한 방향으로 격자가 성기면 다른 방향으로는 촘촘해야 합니다.

증명은 길이가 너무 길다고 가정하고 빈 상자를 하나 만듭니다. $j$번째 축의 반지름을 $\lVert v_j \rVert$에 비례하게 잡은 상자입니다. 길이의 곱이 크면 이 상자의 부피도 커서, 민코프스키의 볼록체 정리에 의해 $0$이 아닌 격자점이 들어갑니다. 그런데 상자를 $\sqrt{k}$로 나누어 줄여 놓았기 때문에, 그 점은 자기 차례에서 고른 벡터보다 짧습니다. 차례마다 가장 짧은 것을 골랐다는 것과 어긋납니다.

축은 $v_j$ 자체가 아니라 그람–슈미트 과정으로 바로잡은 직교축을 씁니다. 그래야 상자 안의 점의 길이를 피타고라스 정리로 잴 수 있습니다.

## 증명

:::idea
차례로 가장 짧은 벡터를 잡아 (1)과 (2)를 얻습니다. (3)은 길이에 맞춘 직교 상자에 민코프스키 볼록체 정리를 써서 귀류법으로 보입니다.
:::

:::hint
격자의 점 가운데 노름이 정해진 수 이하인 것은 유한 개입니다. 그래서 부분공간 밖의 격자점 가운데 가장 짧은 것이 있습니다.
:::

:::hint
$u_1, \dots, u_k$를 $v_1, \dots, v_k$에 그람–슈미트 과정을 쓴 정규직교 열이라 하고, $e_i$를 $\frac{\lVert v_i \rVert}{\sqrt{k}} u_i$로 보내는 선형사상으로 상자 $\{x : |x_i| < 1\}$을 옮겨 보세요.
:::

:::hint
옮긴 상자 안의 격자점 $x \ne 0$이 $\operatorname{span}(v_1, \dots, v_j)$에 드는 가장 작은 $j$를 잡고 $\lVert x \rVert$와 $\lVert v_j \rVert$를 견주어 보세요.
:::

:::proof
**(1), (2)** $0 \le j \le k$인 $j$에 대한 [[mathematical-induction|귀납법]]으로, 일차독립이고 $1 \le i \le j$인 모든 $i$에서 (2)의 첫 문장의 조건을 만족하는 $\mathfrak{L}$의 원소의 열 $v_1, \dots, v_j$가 있음을 보인다. $j = 0$이면 빈 열이다. $j < k$이고 그런 열 $v_1, \dots, v_j$가 있다고 하고 $E = \operatorname{span}(v_1, \dots, v_j)$라 하자.

$b_1, \dots, b_k$를 $\mathfrak{L}$을 정하는 $\mathbb{R}^k$의 기저라 하자. 모든 $b_i$가 $E$에 속하면 $E = \mathbb{R}^k$이고 $\mathbb{R}^k$가 길이 $j$인 열로 생성된다. [[dimension|차원]]의 (4)와 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 2에 의해 $j \ge k$이므로 모순이다. 따라서 $b_i \notin E$인 $i$가 있다. $r = \lVert b_i \rVert$라 하고
$$
F = \{x \in \mathfrak{L} : x \notin E,\ \lVert x \rVert \le r\}
$$
로 두면 $b_i \in F$이고, 격자와 여부피의 (3)에 의해 $F$는 유한집합이다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 $F$의 원소의 노름 가운데 가장 작은 것이 있다. 그 값을 노름으로 갖는 $F$의 원소를 하나 잡아 $v_{j+1}$이라 하자. $x \in \mathfrak{L}$이고 $x \notin E$이면, $\lVert x \rVert \le r$일 때는 $x \in F$이므로 $\lVert v_{j+1} \rVert \le \lVert x \rVert$이고, $\lVert x \rVert > r$일 때는 $\lVert v_{j+1} \rVert \le r < \lVert x \rVert$이다. $v_{j+1} \notin E$이므로 [[independent-list-extension|일차독립인 열에 벡터를 덧붙이기]]의 1에 의해 $v_1, \dots, v_{j+1}$은 일차독립이다.

$j = k$에서 얻은 열이 (1)의 첫 문장과 (2)의 첫 문장을 만족한다. 길이 $k$인 일차독립인 열은 $\mathbb{R}^k$의 기저이다(일차독립인 열과 생성하는 열의 길이의 3). $v_1 \ne 0$이므로 $\lVert v_1 \rVert > 0$이다. $1 \le j < k$이면 $v_{j+1} \notin \operatorname{span}(v_1, \dots, v_{j-1})$이므로 (2)의 첫 문장에서 $\lVert v_j \rVert \le \lVert v_{j+1} \rVert$이다. $j = 1$일 때의 (2)는 $v_1$이 가장 짧다는 것이다.

**(3)** $v_1, \dots, v_k$가 (1)과 (2)를 만족하는 아무 열이라 하고 $\lambda_i = \lVert v_i \rVert > 0$으로 쓰자. 결론을 부정하여
$$
\lambda_1 \lambda_2 \cdots \lambda_k > (\sqrt{k})^k \operatorname{covol}(\mathfrak{L})
$$
이라 하자.

(상자) [[gram-schmidt-process|그람–슈미트 과정]]의 (2)에 의해 $0 \le j \le k$인 모든 $j$에서 $\operatorname{span}(u_1, \dots, u_j) = \operatorname{span}(v_1, \dots, v_j)$인 정규직교 열 $u_1, \dots, u_k$가 있다. [[linear-map-determined-by-basis|기저로 정해지는 선형사상]]의 2에 의해 모든 $i$에서 $Te_i = \frac{\lambda_i}{\sqrt{k}} u_i$인 선형사상 $T : \mathbb{R}^k \to \mathbb{R}^k$가 있다. $i$번째 열이 $u_i$인 행렬을 $Q$라 하면
$$
[T] = Q \operatorname{diag}\Bigl(\frac{\lambda_1}{\sqrt{k}}, \dots, \frac{\lambda_k}{\sqrt{k}}\Bigr)
$$
이다. [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $Q$는 직교행렬이고 (5)에 의해 $|\det Q| = 1$이다. [[determinant-of-product|곱의 행렬식]]의 (1), [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (5), [[finite-product-of-reals|실수의 유한 곱]]의 (3), (4)에 의해
$$
|\det [T]| = \frac{\lambda_1 \lambda_2 \cdots \lambda_k}{(\sqrt{k})^k} > \operatorname{covol}(\mathfrak{L})
$$
이다.

$W = \{y \in \mathbb{R}^k : \text{모든 } i \text{에서 } |y_i| < 1\}$이라 하자. [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 (3)과 격자와 여부피의 (1)의 (iii)에 의해 $W$는 조르당 가측이고 볼록이며 원점에 대해 대칭이고 부피가 $2^k$이다. $U = T(W)$로 두면 $U$는 볼록이고([[convex-set|볼록집합]]의 (2)의 (iii)), $T(-y) = -T(y)$이므로 원점에 대해 대칭이다. [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 $U$는 조르당 가측이고
$$
\begin{aligned}
\operatorname{vol}(U) &= 2^k\,|\det [T]| \\
&> 2^k \operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이다. 민코프스키 볼록체 정리의 (1)에 의해 $0$이 아닌 $x \in U \cap \mathfrak{L}$이 있다.

(모순) $x = Ty$인 $y \in W$를 잡으면 $x = \sum_{i=1}^{k} \frac{\lambda_i y_i}{\sqrt{k}} u_i$이다. $v_1, \dots, v_k$는 $\mathbb{R}^k$의 기저이므로 $x \in \operatorname{span}(v_1, \dots, v_j)$인 $j$가 있다. 그 가운데 가장 작은 것을 $j$라 하자. $x \ne 0$이므로 $j \ge 1$이고, $x \notin \operatorname{span}(v_1, \dots, v_{j-1})$이다. (2)에 의해 $\lVert x \rVert \ge \lambda_j$이다.

한편 $x \in \operatorname{span}(u_1, \dots, u_j)$이고 $u_1, \dots, u_k$는 일차독립이므로([[orthonormal-list|직교하는 열과 정규직교 열]]의 (2)) $i > j$이면 위의 식에서 $u_i$의 계수는 $0$이다. 같은 항목의 (3)에 의해
$$
\lVert x \rVert^2 = \sum_{i=1}^{j} \frac{\lambda_i^2 y_i^2}{k}
$$
이다. $1 \le i \le j$이면 $\lambda_i \le \lambda_j$이고 $y_i^2 < 1$이므로 각 항은 $\frac{\lambda_j^2}{k}$보다 작다. 항이 $j \ge 1$개이므로 $\lVert x \rVert^2 < \frac{j}{k}\lambda_j^2 \le \lambda_j^2$이고 $\lVert x \rVert < \lambda_j$이다. 이것은 $\lVert x \rVert \ge \lambda_j$와 모순이다.
:::

## 예시와 반례

:::example[한 차원과 정삼각형 격자]
$k = 1$이면 격자는 $c\mathbb{Z}$($c > 0$)이고 $v_1$은 $c$이거나 $-c$입니다. (3)의 두 변은 모두 $c$이므로 등호가 성립합니다.

$\mathbb{R}^2$에서 $(1, 0)$과 $\bigl(\frac{1}{2}, \frac{\sqrt{3}}{2}\bigr)$이 정하는 격자를 봅시다. $a(1, 0) + b\bigl(\frac{1}{2}, \frac{\sqrt{3}}{2}\bigr)$의 노름의 제곱은 $a^2 + ab + b^2$이고, $a$와 $b$가 둘 다 $0$은 아닌 정수이면 $1$ 이상입니다. 그래서 두 벡터를 $v_1$, $v_2$로 둘 수 있습니다. 길이의 곱은 $1$이고 (3)의 오른쪽은 $2 \cdot \frac{\sqrt{3}}{2} = \sqrt{3}$입니다.
:::

:::counterexample[차례로 고른 벡터가 격자를 정하지 않을 수 있다]
$v_1, \dots, v_k$는 $\mathbb{R}^k$의 기저이지만 $\mathfrak{L}$의 $\mathbb{Z}$-기저는 아닐 수 있습니다. $\mathbb{R}^5$에서 $h = \bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr)$이라 하고 $\mathfrak{L} = \mathbb{Z}^5 \cup (h + \mathbb{Z}^5)$라 합시다. $h + h \in \mathbb{Z}^5$이므로 $\mathfrak{L}$은 부분군입니다. 성분이 모두 $\frac{1}{2}$의 정수배인 점들의 격자 안에서 지표가 유한하므로 $\mathfrak{L}$도 격자입니다(격자와 여부피의 (2)의 (i)). $h + \mathbb{Z}^5$의 점은 성분의 절댓값이 모두 $\frac{1}{2}$ 이상이므로 노름이 $\frac{\sqrt{5}}{2} > 1$ 이상입니다. 그런데 표준기저의 벡터는 노름이 $1$입니다. 따라서 (2)를 만족하는 $v_1, \dots, v_5$는 노름이 모두 $1$이고 $\mathbb{Z}^5$에 속합니다. 이들의 정수 계수 결합으로는 $h$를 얻지 못합니다.
:::

## 확인 질문

:::check[$\mathfrak{L} = \mathbb{Z}^k$이면 (3)은 얼마나 정확한가요?]
$0$이 아닌 정수점의 노름은 $1$ 이상이고 표준기저의 벡터는 노름이 $1$이므로 $\lVert v_1 \rVert = \cdots = \lVert v_k \rVert = 1$입니다. 왼쪽은 $1$이고 오른쪽은 $(\sqrt{k})^k$입니다. $k = 1$이면 같고 $k \ge 2$이면 오른쪽이 큽니다.
:::

:::check[증명에서 상자를 $\sqrt{k}$로 나누어 줄인 까닭은 무엇인가요?]
상자 안의 점 $x$의 노름의 제곱은 $k$개 이하인 항의 합이고, 각 항은 줄이기 전에는 $\lambda_j^2$까지 커질 수 있습니다. $k$로 나누어 두어야 합이 $\lambda_j^2$보다 작아져서 $\lVert x \rVert < \lambda_j$라는 모순을 얻습니다. 그 대가로 (3)의 상수에 $(\sqrt{k})^k$가 들어옵니다.
:::
