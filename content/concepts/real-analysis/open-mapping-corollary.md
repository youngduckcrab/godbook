---
title: 전미분이 모든 점에서 가역인 사상은 열린 사상
title_en: Maps with Everywhere Invertible Derivative Are Open
aliases: [열린 사상 따름정리, 역함수 정리의 따름정리, open mapping corollary of the inverse function theorem]
kind: corollary
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위의 연속미분가능한 사상 f : U → ℝⁿ 의 전미분이 U 의 모든 점에서 가역이면, U 에 포함된 모든 열린집합의 상은 열린집합이다. 곧 f 는 열린 사상이다. f 가 단사일 필요는 없고, 전미분이 가역이 아닌 점이 있으면 상이 열려 있지 않을 수 있다."
requires: [function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, linear-map-examples, standard-basis, matrix-vector-product, matrix-of-a-linear-map, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, topology-examples, subspace-topology, continuous-map, homeomorphism, euclidean-metric-on-rn, continuity-of-maps-into-rn, invertible-linear-maps, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, inverse-function-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, Corollary 8.5.2 와 그 증명, Example 8.5.3, Example 8.5.4, 그 뒤 문단 (p.54); 8.5.2소절 연습문제 8.5.8 (p.59)"
    checked: original
    note: "(1)은 출처 Corollary 8.5.2(p.54: U ⊂ ℝⁿ 이 열려 있고 f : U → ℝⁿ 이 연속미분가능하며 모든 x ∈ U 에서 f′(x) 가 가역이면 모든 열린 V ⊂ U 에서 f(V) 가 열려 있다)와 같은 진술이고, '열린 사상'(open mapping)이라는 이름은 출처가 그 진술의 괄호에 적는다. (2)는 이 이름을 위상수학 입문의 '위상동형사상' 항목의 정의로 진술한 것이다. 출처의 증명은 'Without loss of generality, suppose U = V' 라 하고 y ∈ f(V) 마다 x ∈ f⁻¹(y) 를 잡아('there could be more than one such point') 역함수 정리를 쓴다. 이 항목도 y 마다 f(x) = y 인 x 를 하나 잡지만, U = V 로 두는 대신 다변수 역함수 정리의 (3)으로 그 정리의 V 를 주어진 열린집합 안에 잡는다. 반례 '평면 전체에서 첫째 좌표를 제곱하는 사상'은 출처 Example 8.5.3(p.54: 'The theorem, along with the corollary, is not true if f′(x) is not invertible for some x' 라 하고 (x, y) 를 (x, xy) 로 보내는 사상의 상이 열려 있지도 닫혀 있지도 않다는 것을 보인다)과 같은 발상이다. 예시 '이차식 성분의 사상을 접히는 곡선 밖으로 좁히기'에서 단사가 아닌 사상의 상이 열려 있는 것은 출처 Example 8.5.4(p.54: 도함수가 가역인 사상이 '2 대 1' 일 수 있다)와 같은 현상이다. 확인 질문 '연속미분가능한 $f : U \\to \\mathbb{R}^n$에 대하여 $Df(x)$가 가역인 점 $x$ 전체의 집합 $U_0$ 위에서 (1)을 쓸 수 있는가?'는 출처 연습문제 8.5.8 e)(p.59: 극좌표 사상은 ℝ² 전체에서는 열린 사상이 아니지만 (0, ∞) × ℝ 로 제한하면 Corollary 8.5.2 에 의해 열린 사상이다)와 같은 발상이다. 반례 '평면 전체에서 첫째 좌표를 제곱하는 사상'의 결론(도함수가 한 직선 위에서 가역이 아닌 사상이 열린 사상이 아니다)은 같은 연습문제 8.5.8 e) 의 앞부분(극좌표 사상은 ℝ² 전체에서 열린 사상이 아니다. 힌트는 (−ε, ε) × (−ε, ε) 의 상을 보라)과 같은 결론이다. 출처는 p.54 의 문단에서 x³ 은 0 에서 도함수가 0 이지만 ℝ 에서 ℝ 로의 열린 사상이라고 적어, 도함수의 가역이 열린 사상의 필요조건이 아님을 말한다."
  - ref: trench-real-analysis
    loc: "6.3 The Inverse Function Theorem, Theorem 6.3.3 과 그 증명의 첫 부분, trench_real_analysis.tex:28915–29037; Example 6.3.1, tex:28264–28298; Theorem 6.3.4 앞 문단, tex:29444–29448"
    checked: original
    note: "출처 Theorem 6.3.3(tex:28915)은 열린 S 위에서 regular(단사, 연속미분가능, 야코비 행렬식이 0 이 아님)인 F 에 대해 F(S) 가 열려 있다는 것을 포함하고, 증명의 첫 부분(tex:28935–29037)은 X₀ ∈ S 마다 닫힌 공 위에서 |U − F(X)|² 의 최솟값을 잡는 논법으로 F(X₀) 의 근방이 F(S) 에 든다는 것을 보인다. 이 항목의 (1)은 단사를 가정하지 않는다. 반례 '평면 전체에서 첫째 좌표를 제곱하는 사상'은 출처 Example 6.3.1(tex:28264: (x² + y², x² − y²) 로 정한 사상의 ℝ² 의 상이 u + v ≥ 0, u − v ≥ 0 인 영역이다)과 같은 발상(좌표의 제곱 때문에 상에 경계가 생긴다)이다. 예시 '이차식 성분의 사상을 접히는 곡선 밖으로 좁히기'에서 단사가 아닌 사상의 상이 열려 있는 것은 출처 Theorem 6.3.4 앞 문단(tex:29445–29448: Example 6.3.4 의 (x² − y², 2xy) 와 Example 6.3.5 의 (eˣ cos y, eˣ sin y) 는 JF(X) ≠ 0 인 S 위에서 역을 갖지 않을 수 있지만 국소적으로는 역을 갖는다)과 같은 현상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Lebl 8.5.1소절 원문 대조, 예의 행렬식 재계산). 자기 검토에서 A_y 가 가역이 아닐 때 거짓이던 직관 문장 1건과 설명 문장 5건, 메모 2건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상([[topology-examples]]의 (4))을 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 연속미분가능과 전미분 $Df(x)$는 [[continuously-differentiable-map|연속미분가능한 사상]]과 [[total-derivative|전미분]]의 것이고, 가역은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 상 $f(O)$는 [[image-and-preimage]]의 것이고, 부분공간 위상은 [[subspace-topology]]의 것이며, 열린 사상은 [[homeomorphism|위상동형사상]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고, $f : U \to \mathbb{R}^n$은 연속미분가능하며, $U$의 모든 점 $x$에서 $Df(x)$가 가역이다.

1. (열린 부분집합의 상) $O \subseteq U$가 $\mathbb{R}^n$의 열린집합이면 $f(O)$는 $\mathbb{R}^n$의 열린집합이다. 특히 $f(U)$는 열린집합이다.
2. (열린 사상) $U$에 $\mathbb{R}^n$의 부분공간 위상을 주면, $f : U \to \mathbb{R}^n$은 열린 사상이다.
:::

:::english
Let $n$ be a natural number. Give $\mathbb{R}^n$ the euclidean metric and its metric topology; open sets are as in the entry on open sets in metric spaces. Continuous differentiability and the total derivative $Df(x)$ are as in the respective entries, and invertibility is as in the entry on invertible linear maps. The image $f(O)$, the subspace topology and open maps are as in the respective entries. Below, $U$ is an open subset of $\mathbb{R}^n$, $f : U \to \mathbb{R}^n$ is continuously differentiable, and $Df(x)$ is invertible at every point $x$ of $U$.

1. (Images of open subsets) If $O \subseteq U$ is an open subset of $\mathbb{R}^n$, then $f(O)$ is an open subset of $\mathbb{R}^n$. In particular $f(U)$ is open.
2. (Open map) If $U$ is given the subspace topology of $\mathbb{R}^n$, then $f : U \to \mathbb{R}^n$ is an open map.
:::

## 직관

물감을 칠한 고무판을 늘여 다른 판에 붙인다고 생각해 봅시다. 칠한 영역이 가장자리 없이 열려 있었다면, 판을 접지 않고 늘이기만 하는 한 옮겨진 영역에도 가장자리가 생기지 않습니다. 칠한 영역의 각 점의 둘레가 옮겨진 점의 둘레를 덮기 때문입니다. "접지 않는다"가 전미분이 가역이라는 가정이고, "점의 둘레가 둘레를 덮는다"가 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)이 주는 열린집합 $W = f(V)$입니다.

이 따름정리는 $f$가 단사일 것을 요구하지 않습니다. 고무판이 겹쳐 붙어도 각 점에서 접히지만 않으면 상은 열려 있습니다. 반대로 판이 한 선을 따라 접히면 접힌 선이 상의 가장자리가 될 수 있습니다. 아래 반례의 사상은 직선 $x_1 = 0$을 따라 평면을 접고, 상의 가장자리가 그 직선의 상입니다.

## 증명

:::idea
$y \in f(O)$이면 $f(x) = y$인 $x \in O$가 있다. 다변수 역함수 정리의 (3)으로 $x$를 품고 $O$에 포함된 열린집합 $V$를 잡으면 $f(V)$는 $y$를 품는 열린집합이고 $f(O)$에 포함된다.
:::

:::hint
다변수 역함수 정리를 쓸 때 그 정리의 $p$ 자리에 $x$를, $O$ 자리에 이 진술의 $O$를 넣습니다.
:::

:::proof
**(1).** $y \in f(O)$라 하자. [[image-and-preimage|상과 역상]]의 (1)에 의해 $f(x) = y$인 $x \in O$가 있다. $f$는 연속미분가능하고 $Df(x)$는 가역이며 $O$는 $x$를 품는 열린집합이므로, [[inverse-function-theorem|다변수 역함수 정리]]의 (3)과 (1)에 의해 $x \in V \subseteq O$이고 $W = f(V)$인 $\mathbb{R}^n$의 열린집합 $V$, $W$가 있다. $x \in V$이므로 $y = f(x) \in W$이다. 또 $z \in W$이면 $z = f(v)$인 $v \in V \subseteq O$가 있으므로 $z \in f(O)$이고, 곧 $W \subseteq f(O)$이다. $W$는 열린집합이므로 $B(y, r) \subseteq W \subseteq f(O)$인 양수 $r$가 있다([[open-ball]]의 기호). $y \in f(O)$는 임의의 점이었으므로 $f(O)$는 열린집합이다. $O = \emptyset$이면 $f(O) = \emptyset$이고 위 논의는 따질 점이 없이 성립한다. $U$는 $\mathbb{R}^n$의 열린집합이므로 $O = U$로 두면 $f(U)$가 열린집합이다.

**(2).** $G$가 부분공간 위상을 준 $U$의 열린집합이라 하자. $U$는 $\mathbb{R}^n$에서 열려 있으므로 [[subspace-topology|부분공간 위상]]의 (3)의 (ii)에 의해 $G$는 $\mathbb{R}^n$의 거리위상에서 열려 있고, [[topology-examples]]의 (4)에 의해 $G$는 [[open-set-in-metric-space]]의 뜻으로 열린집합이다. $G \subseteq U$이므로 (1)에 의해 $f(G)$는 $\mathbb{R}^n$의 열린집합이고, 다시 [[topology-examples]]의 (4)에 의해 $\mathbb{R}^n$의 거리위상에서 열려 있다. 따라서 $f$는 [[homeomorphism|위상동형사상]]의 뜻으로 열린 사상이다.
:::

## 예시와 반례

:::example[이차식 성분의 사상을 접히는 곡선 밖으로 좁히기]
$F(x) = (x_1 + x_2^2,\ x_2 + x_1^2)$로 정한 $F : \mathbb{R}^2 \to \mathbb{R}^2$와 $U' = \{x \in \mathbb{R}^2 : 4x_1 x_2 \ne 1\}$을 생각합니다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $F$는 연속미분가능합니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)과 [[jacobian-matrix|야코비 행렬]]의 (2), [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $DF(x)h = (h_1 + 2x_2 h_2,\ 2x_1 h_1 + h_2)$입니다. $DF(x)h = 0_{\mathbb{R}^2}$이면 $h_1 = -2x_2 h_2$이고 $(1 - 4x_1x_2)h_2 = 0$이므로, $x \in U'$이면 $h = 0_{\mathbb{R}^2}$이고 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $DF(x)$는 가역입니다.

$x$에서의 값이 $4x_1x_2$인 함수 $\mathbb{R}^2 \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 연속이고, $\mathbb{R} - \{1\}$은 [[open-set-in-metric-space]]의 (5)에 의해 열린집합이므로, 그 역상인 $U'$은 [[continuous-map|위상공간 사이의 연속함수]]의 정의에 의해 열린집합입니다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (8)에 의해 $f = F|_{U'}$은 연속미분가능하고 모든 $x \in U'$에서 $Df(x) = DF(x)$는 가역입니다. 따라서 (1)에 의해 $U'$에 포함된 모든 열린집합의 $f$에 의한 상은 열린집합입니다. 그런데 $(0, 1)$과 $(1, 0)$은 모두 $U'$의 점이고 $f(0, 1) = (1, 1) = f(1, 0)$이므로 $f$는 단사가 아닙니다.
:::

:::counterexample[평면 전체에서 첫째 좌표를 제곱하는 사상]
$f(x) = (x_1^2,\ x_2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$는 앞 예시와 같은 규칙에 의해 연속미분가능하고 $Df(x)h = (2x_1 h_1,\ h_2)$입니다. $x_1 = 0$인 점에서는 $Df(x)e_1 = 0_{\mathbb{R}^2}$이므로 $Df(x)$가 가역이 아니고, 그 밖의 점에서는 가역입니다.

$f(\mathbb{R}^2)$는 열린집합이 아닙니다. $(0, 0) = f(0, 0) \in f(\mathbb{R}^2)$이지만, 양수 $r$마다 $z = (-r/2, 0)$은 $\lVert z \rVert = r/2 < r$이므로 $B((0, 0), r)$에 들고, 모든 $x$에서 $f(x)$의 첫째 성분은 $x_1^2 \ge 0 > -r/2$이므로 $z \notin f(\mathbb{R}^2)$입니다. 따라서 (1)에서 "모든 점에서 가역"이라는 가정을 "한 직선 위의 점을 빼고 가역"으로 줄일 수 없습니다.
:::

## 확인 질문

:::check[연속미분가능한 $f : U \to \mathbb{R}^n$에 대하여 $Df(x)$가 가역인 점 $x$ 전체의 집합 $U_0$ 위에서 (1)을 쓸 수 있는가?]
쓸 수 있습니다. $x \in U_0$이면 [[inverse-function-theorem|다변수 역함수 정리]]의 (1), (2)의 $V$는 $x$를 품는 열린집합이고 그 모든 점에서 $Df$가 가역이므로 $V \subseteq U_0$입니다. 따라서 $U_0$은 열린집합입니다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (8)에 의해 $f|_{U_0}$은 연속미분가능하고 그 전미분은 모든 점에서 가역이므로, (1)에 의해 $U_0$에 포함된 모든 열린집합 $O$의 상 $f(O)$는 열려 있습니다. 반례의 사상에서는 $U_0 = \{x : x_1 \ne 0\}$입니다.
:::

:::check[(1)에서 $O$가 열린집합이라는 가정을 빼면 결론이 성립하는가?]
성립하지 않을 수 있습니다. 항등함수 $f(x) = x$는 [[total-derivative|전미분]]의 (3)에 의해 모든 점에서 $Df(x) = i_{\mathbb{R}^n}$이므로 가정을 만족합니다. $O = \{0_{\mathbb{R}^n}\}$이면 $f(O) = \{0_{\mathbb{R}^n}\}$이고, 양수 $r$마다 $\tfrac{r}{2}e_1 \in B(0_{\mathbb{R}^n}, r)$이지만 $\tfrac{r}{2}e_1 \ne 0_{\mathbb{R}^n}$이므로 $f(O)$는 열린집합이 아닙니다.
:::
