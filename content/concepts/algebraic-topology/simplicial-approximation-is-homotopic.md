---
title: 단체 근사의 실현은 호모토픽하다
title_en: A Simplicial Approximation Is Homotopic to the Map
aliases: [단체 근사와 호모토피, ℝⁿ 의 부분집합에서의 직선 호모토피, simplicial approximation and homotopy, straight-line homotopy in a subset of Rn]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10", "55P99"]
level: undergrad
summary: 거리공간에서 ℝⁿ 의 부분집합으로 가는 두 연속함수의 값을 잇는 선분이 늘 그 부분집합에 들면 두 함수는 호모토픽하다. 이것을 써서, 연속함수와 그 단체 근사의 실현이 호모토픽하고 두 값이 같은 점은 호모토피가 움직이지 않는다는 것을 보인다.
requires: [subset, function, function-composition, inverse-function, real-number-arithmetic, interval, convex-set, euclidean-metric-on-rn, metric-space, metric-space-examples, metric-subspace-topology, topology-examples, continuous-map, composition-of-continuous-maps, homeomorphism, subspace-and-continuity, product-topology, maps-into-a-product, max-metric-and-product-topology, continuity-of-maps-into-rn, geometric-simplex, homotopy-of-maps, abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, geometric-realization, realization-of-a-simplicial-map, iterated-barycentric-subdivision, last-vertex-map, simplicial-approximation]
sources:
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Proposition 4.3 과 그 앞의 문단, p.6; Example 4.9, p.8"
    checked: original
    note: "출처는 φ(x) 와 |f|(x) 를 잇는 선분이 φ(x) 를 품는 단체 |σ| 안에 있으므로 (1 − t)·φ(x) + t·|f|(x) 가 호모토피를 준다고 적고, 두 함수가 부분집합 A 위에서 같으면 A 를 움직이지 않는 호모토피가 있다고 진술한다. (2)와 그 증명이 이것이고, N 번 세분한 단체 근사로 적었다. (1)은 이 직선 호모토피를 ℝⁿ 의 아무 부분집합에서 따로 진술한 것이다. 확인 질문 '선분이 벗어날 때' 의 두 단체 사상은 Example 4.9 가 짝치환으로 드는 단체의 둘레의 사상 가운데 둘이다. 출처는 차수가 같은 이런 사상들이 서로 호모토픽하지만 인접하지는 않는다고 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
[[homotopy-of-maps|호모토피]]와 호모토픽은 그 항목의 것이다. 자연수 $n$에 대하여 $\mathbb{R}^n$과 그 부분집합에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 주고, 닫힌구간 $[0, 1]$에는 보통 위상의 부분공간 위상을, 두 공간의 곱집합에는 [[product-topology|곱위상]]을 준다. 단체 복합체는 [[abstract-simplicial-complex|단체 복합체]]의 것, 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것, 단체 사상의 실현 $X_g$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것이다. $\operatorname{Sd}^N K$와 $\beta_K^N$은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, 단체 근사는 [[simplicial-approximation|단체 근사]]의 것이다.

1. ($\mathbb{R}^n$의 부분집합에서의 선분) $X$가 [[metric-space|거리공간]]이고 $n$이 자연수, $S \subseteq \mathbb{R}^n$이며 $f_0, f_1 : X \to S$가 연속함수라 하자. 모든 $x \in X$와 모든 $t \in [0, 1]$에서
   $$
   (1 - t) f_0(x) + t f_1(x) \in S
   $$
   이면, $(x, t)$에서의 값이 $(1 - t) f_0(x) + t f_1(x)$인 함수 $X \times [0, 1] \to S$는 $f_0$에서 $f_1$로의 호모토피이다. 따라서 $f_0$은 $f_1$과 호모토픽이다. $S$가 볼록이면 가정은 늘 성립한다. $f_0(x) = f_1(x)$인 $x$에서는 모든 $t$에 대하여 이 호모토피의 $(x, t)$에서의 값이 $f_0(x)$이다.
2. (단체 근사) $K$, $L$이 단체 복합체이고 $\varphi : X_K \to X_L$이 연속함수, $N$이 $0$ 이상인 정수이며, 단체 사상 $g : \operatorname{Sd}^N K \to L$이 $\varphi$의 $N$번 세분한 단체 근사라 하자.
   - (i) $\varphi \circ \beta_K^N$은 $X_g$와 호모토픽이다. $K \ne \emptyset$이면 $y \in X_{\operatorname{Sd}^N K}$, $t \in [0, 1]$에서 값이
     $$
     (1 - t)\varphi(\beta_K^N(y)) + t X_g(y)
     $$
     인 함수가 $X_L$ 안의 호모토피이고, $\varphi(\beta_K^N(y)) = X_g(y)$인 $y$에서는 값이 $t$에 따라 달라지지 않는다.
   - (ii) $\varphi$는 $X_g \circ (\beta_K^N)^{-1}$과 호모토픽이다.
:::

:::english
Subsets of $\mathbb{R}^n$ carry the Euclidean metric and its topology, $[0, 1]$ carries the subspace topology, and products of two spaces carry the product topology.

1. (Segments in a subset of $\mathbb{R}^n$) Let $X$ be a metric space, $n$ a positive integer, $S \subseteq \mathbb{R}^n$, and $f_0, f_1 : X \to S$ continuous maps. If
   $$
   (1 - t) f_0(x) + t f_1(x) \in S
   $$
   for all $x \in X$ and all $t \in [0, 1]$, then the function $X \times [0, 1] \to S$ with value $(1 - t) f_0(x) + t f_1(x)$ at $(x, t)$ is a homotopy from $f_0$ to $f_1$. Hence $f_0$ is homotopic to $f_1$. If $S$ is convex, the hypothesis always holds. At $x$ with $f_0(x) = f_1(x)$, the value of this homotopy at $(x, t)$ is $f_0(x)$ for every $t$.
2. (Simplicial approximations) Let $K$, $L$ be simplicial complexes, $\varphi : X_K \to X_L$ a continuous map, $N \ge 0$ an integer, and let the simplicial map $g : \operatorname{Sd}^N K \to L$ be a simplicial approximation of $\varphi$ after $N$ subdivisions. (i) $\varphi \circ \beta_K^N$ is homotopic to $X_g$. If $K \ne \emptyset$, the function with value $(1 - t)\varphi(\beta_K^N(y)) + t X_g(y)$ at $y \in X_{\operatorname{Sd}^N K}$, $t \in [0, 1]$ is a homotopy in $X_L$, and at $y$ with $\varphi(\beta_K^N(y)) = X_g(y)$ its value does not depend on $t$. (ii) $\varphi$ is homotopic to $X_g \circ (\beta_K^N)^{-1}$.
:::

## 직관

단체 근사의 정의에는 거리도 호모토피도 나오지 않지만, 그 뜻은 "$\varphi$를 조금 밀면 단체 사상의 실현이 된다"는 것입니다. 점 $y$마다 $\varphi$의 값과 단체 근사의 값은 $L$의 한 단체 안에 함께 있습니다. 단체는 볼록하므로 두 값을 잇는 선분도 그 안에 있고, 모든 점을 이 선분을 따라 한꺼번에 밀면 됩니다. $X_L$ 전체는 볼록하지 않을 수 있지만, 필요한 선분들은 $X_L$을 벗어나지 않습니다.

(1)은 이 밀기를 연속함수로 만드는 부분만 떼어 낸 것입니다. 단체와 상관없이 $\mathbb{R}^n$의 부분집합이면 되고, 확인할 것은 선분이 $S$를 벗어나지 않는다는 것 하나입니다.

## 증명

:::idea
(1)에서 $X \times [0, 1]$에 최대 거리를 주면 $\mathbb{R}^n$ 값 함수의 연속에 관한 성질을 쓸 수 있다. (2)에서는 [[simplicial-approximation|단체 근사]]의 (2)의 (다)에 의해 두 값이 한 단체의 기하적 단체에 들고, 기하적 단체는 볼록이다.
:::

:::hint
(2)에서 $\tau = \operatorname{car}_L(\varphi(\beta_K^N(y)))$라 할 때, $\varphi(\beta_K^N(y))$와 $X_g(y)$는 어느 볼록집합에 함께 듭니까?
:::

:::proof
**(1)의 증명.** $X \times [0, 1]$에 $X$의 거리와 $[0, 1]$의 부분공간 거리로 정한 최대 거리를 준다([[metric-space-examples|거리공간의 예]]의 (4)). $[0, 1]$의 부분공간 거리의 위상은 부분공간 위상이고([[metric-subspace-topology|거리 부분공간의 위상]]의 (2)), [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 최대 거리의 위상은 곱위상이다. 두 사영은 연속이므로([[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)), $(x, t)$에서의 값이 $f_0(x)$, $f_1(x)$인 함수를 $\mathbb{R}^n$으로 가는 함수로 본 것과 값이 $t$인 함수 $X \times [0, 1] \to \mathbb{R}$는 연속이다([[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1), [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)). [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 값이 $1 - t$인 함수도 연속이고, 같은 항목의 (3)에 의해 값이 $(1 - t) f_0(x) + t f_1(x)$인 함수 $X \times [0, 1] \to \mathbb{R}^n$은 연속이다. 가정에 의해 값이 모두 $S$에 들므로 부분공간 위상과 연속의 (3)의 (i)에 의해 $S$로 가는 함수로서도 연속이다. $t = 0$에서 값이 $f_0(x)$, $t = 1$에서 $f_1(x)$이므로 이것은 $f_0$에서 $f_1$로의 호모토피이다.

$S$가 볼록이면 $f_0(x), f_1(x) \in S$이므로 [[convex-set|볼록집합]]의 정의에 의해 가정이 성립한다. $f_0(x) = f_1(x)$이면 $(1 - t) f_0(x) + t f_0(x) = f_0(x)$이다.

**(2)의 증명.** (i) $J = \operatorname{Sd}^N K$로 쓴다. $K = \emptyset$이면 $X_J = \emptyset$이고 $\varphi \circ \beta_K^N$과 $X_g$는 모두 빈 함수이므로 [[homotopy-of-maps|호모토피]]의 (7)에 의해 호모토픽이다. $K \ne \emptyset$이라 하자. 그러면 $X_J$는 공집합이 아니고 $L \ne \emptyset$이며 $X_L \subseteq \mathbb{R}^{n_L}$이다. $\varphi \circ \beta_K^N$과 $X_g$는 거리공간 $X_J$에서 $X_L$로의 연속함수이다(거듭한 무게중심 세분의 (2)의 (iii)과 단체 사상의 실현의 (3)).

$y \in X_J$이고 $\tau = \operatorname{car}_L(\varphi(\beta_K^N(y)))$라 하자. $\tau \in L$이고 [[geometric-realization|기하적 실현]]의 (2)의 (iii)에 의해 $\varphi(\beta_K^N(y)) \in \operatorname{conv}_L \tau$이다. 단체 근사의 (2)의 (다)에 의해 $X_g(y) \in \operatorname{conv}_L \tau$이다. $\operatorname{conv}_L \tau$는 볼록이고([[geometric-simplex|기하적 단체]]의 (1)의 (i)) $X_L$의 부분집합이므로, 모든 $t \in [0, 1]$에서
$$
(1 - t)\varphi(\beta_K^N(y)) + t X_g(y) \in X_L
$$
이다. $S = X_L$, $f_0 = \varphi \circ \beta_K^N$, $f_1 = X_g$로 두고 (1)을 쓰면 결론이 모두 나온다.

(ii) $(\beta_K^N)^{-1} : X_K \to X_J$는 연속이다. (i)의 두 함수의 앞에 이것을 합성하면 호모토피의 (4)에 의해 $\varphi$는 $X_g \circ (\beta_K^N)^{-1}$과 호모토픽이다.
:::

## 예시와 반례

:::example[변을 밀어 마지막 꼭짓점 사상으로]
$K$를 $\{0, 1\}$ 위의 [[simplicial-complex-examples|꽉 찬 단체]]라 하고 $X_K$의 점을 $(1 - x, x)$, $0 \le x \le 1$로 씁시다. [[last-vertex-map|마지막 꼭짓점 사상]] $\ell_K$는 $X_K$의 항등함수의 $1$번 세분한 단체 근사입니다. $\operatorname{Sd} K$의 꼭짓점 $1$, $5$, $4$는 $x = 0$, $x = 1/2$, $x = 1$인 점에 놓이고 $\ell_K$의 값은 $0$, $1$, $1$이므로, $X_{\ell_K} \circ \beta_K^{-1}$은 $x$를 $\min\{2x, 1\}$로 보냅니다. (2)의 호모토피는 시각 $t$에 $x$를 $(1 - t)x + t \min\{2x, 1\}$로 보냅니다. 왼쪽 절반이 늘어나고 오른쪽 절반이 끝점으로 눌리며, 두 끝점 $x = 0$과 $x = 1$은 움직이지 않습니다.
:::

:::counterexample[변에서 호모토픽하지만 단체 근사가 아닌 단체 사상]
같은 $K$에서 $g$를 모든 값이 $0$인 단체 사상 $K \to K$라 합시다. $X_K = \operatorname{conv}_K \{0, 1\}$은 볼록하므로 (1)에 의해 $X_K$의 항등함수는 $X_g$와 호모토픽입니다. 하지만 $g$는 항등함수의 $0$번 세분한 단체 근사가 아닙니다. [[simplicial-approximation|단체 근사]]의 (3)에 의해 그런 단체 근사는 $V(K)$의 항등함수뿐입니다. 그래서 (2)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[선분이 벗어날 때]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레, $r$를 $r(0) = 1$, $r(1) = 2$, $r(2) = 0$인 단체 사상 $P \to P$라 합시다. $X_P$의 항등함수와 $X_r$에 (1)을 쓸 수 있습니까?

---

쓸 수 없습니다. $x = \tfrac12 e_{P,0} + \tfrac12 e_{P,1}$이면 $X_r(x) = \tfrac12 e_{P,1} + \tfrac12 e_{P,2}$이고, 둘의 가운데 점은 $\tfrac14 e_{P,0} + \tfrac12 e_{P,1} + \tfrac14 e_{P,2}$입니다. 이 점의 운반 집합 $\{0, 1, 2\}$는 $P$의 단체가 아니므로 선분이 $X_P$를 벗어납니다. 이것은 (1)의 방법을 쓸 수 없다는 말이고, 두 함수가 호모토픽하지 않다는 말은 아닙니다.
:::

:::check[단체 근사라는 가정이 쓰인 곳]
(2)의 증명에서 $g$가 단체 사상이라는 것 말고 $\varphi$의 단체 근사라는 것은 어디에 쓰입니까?

---

$X_g(y)$가 $\varphi(\beta_K^N(y))$의 운반 단체 $\tau$의 기하적 단체에 든다는 데에 쓰입니다. 단체 사상이라는 것만으로는 $X_g(y)$가 $X_L$의 점이라는 것까지만 나오고, 두 점을 잇는 선분이 $X_L$에 남는지는 알 수 없습니다.
:::
