---
title: 낮은 차원에서 구면으로 가는 사상
title_en: "Maps into a Sphere from Lower Dimensions"
aliases: ["𝕊ᵐ 에서 𝕊ⁿ 으로 가는 사상 (m < n)", "maps from lower-dimensional spheres", "vanishing of lower homotopy groups of spheres"]
kind: theorem
field: low-dimensional-topology
msc: ["55Q40", "57R35"]
level: undergrad
summary: "m < n 이면 m차원 다양체에서 n차원 구면으로 가는 매끄러운 사상은 전사가 아니다. 정의역이 콤팩트이면 연속함수도 모두 상수함수와 호모토픽이다. 특히 m차원 구면에서 n차원 구면으로 가는 연속함수는 모두 영호모토픽이다."
requires: [manifold-with-boundary, smooth-manifold-in-rn, unit-sphere-in-rn, homotopy-of-maps, homotopy-is-an-equivalence-relation, sard-theorem-for-manifolds, smooth-approximation-on-compact-sets, smooth-map-on-a-subset, smooth-manifold-examples, sphere-is-simply-connected, continuous-map, norm-in-inner-product-space, sphere-is-not-a-retract-of-ball, rn-identifications-and-concatenation]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "10.5절, 'On the bordism modules of spheres' (p.197); 5.10절, 'Easy special cases' (p.115–116)"
    checked: original
    note: "10.5절은 m < n 일 때 𝕊ⁿ 으로 가는 사상을 횡단성으로 매끄럽고 전사가 아닌 것으로 바꾸고, 빠진 점을 무한대로 보아 ℝⁿ 을 거치게 해 상수 사상과 호모토픽임을 말한다. 이 항목의 길도 같은 줄기이다. 매끄러운 사상으로 바꾸는 것은 콤팩트 집합 위의 근사로 하고, 빠진 점을 피해 줄이는 것은 ℝⁿ⁺¹ 의 선분을 구면으로 되돌리는 식으로 한다. (1)의 근거가 되는 차원의 비교는 5.10절에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, $\operatorname{bdry} M = \emptyset$인 경우, 곧 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]를 포함한다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, 호모토픽과 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $N$은 자연수이고 $m$, $n$은 $0 \le m < n$인 정수이며, $M \subseteq \mathbb{R}^N$은 경계가 있는 $m$차원 다양체이다. 다음이 성립한다.

1. (매끄러운 사상은 전사가 아니다) $f : M \to \mathbb{S}^n$이 매끄러우면 $\mathbb{S}^n - f(M)$은 $\mathbb{S}^n$에서 조밀하다. 특히 $f$는 전사가 아니다.
2. (연속함수는 영호모토픽이다) $M$이 콤팩트이면 모든 연속함수 $f : M \to \mathbb{S}^n$은 영호모토픽이다.
3. (모두 호모토픽하다) $M$이 콤팩트이고 $f, g : M \to \mathbb{S}^n$이 연속이면 $f$는 $g$와 호모토픽이다.
4. (구면에서 구면으로) 모든 연속함수 $\mathbb{S}^m \to \mathbb{S}^n$은 영호모토픽이고, 어느 두 연속함수 $\mathbb{S}^m \to \mathbb{S}^n$도 서로 호모토픽이다.
:::

:::english
Let $N$ be a natural number, let $m$, $n$ be integers with $0 \le m < n$, and let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold with boundary; the case $\operatorname{bdry} M = \emptyset$ is included. Then the following hold.

1. (Smooth maps are not surjective) If $f : M \to \mathbb{S}^n$ is smooth, then $\mathbb{S}^n - f(M)$ is dense in $\mathbb{S}^n$. In particular $f$ is not surjective.
2. (Continuous maps are null-homotopic) If $M$ is compact, then every continuous map $f : M \to \mathbb{S}^n$ is null-homotopic.
3. (All maps are homotopic) If $M$ is compact and $f, g : M \to \mathbb{S}^n$ are continuous, then $f$ is homotopic to $g$.
4. (From sphere to sphere) Every continuous map $\mathbb{S}^m \to \mathbb{S}^n$ is null-homotopic, and any two continuous maps $\mathbb{S}^m \to \mathbb{S}^n$ are homotopic to each other.
:::

## 직관

공에 고무줄을 한 바퀴 감았다고 합시다. 고무줄이 지나지 않는 점이 하나라도 있으면, 그 점에 구멍을 뚫고 거기서부터 고무줄을 반대쪽으로 밀어 한 점으로 모을 수 있습니다. 고무줄은 $1$차원이고 공의 겉면은 $2$차원이므로, 매끄럽게 감은 고무줄은 공을 다 덮을 수 없습니다. 이것이 $m = 1$, $n = 2$인 경우입니다.

매끄럽다는 말을 빼면 (1)의 증명은 통하지 않습니다. 사드 정리는 미분을 쓰기 때문입니다. 그래서 연속함수는 먼저 가까운 매끄러운 사상으로 바꿉니다. 거리가 $1$보다 가까우면 구면 위의 같은 자리에서 두 값이 서로 정반대인 점이 될 수 없고, 그러면 하나를 다른 하나로 밀어 옮길 수 있습니다.

$m = n$이면 사정이 다릅니다. 항등함수는 구면을 정확히 한 번 덮고 한 점으로 줄어들지 않습니다. 차원이 같으면 매끄러운 사상도 구면을 다 덮을 수 있으므로, (1)의 논법이 통하지 않습니다.

## 증명

:::idea
연속함수 $f$를 거리 $1$ 미만으로 매끄럽게 근사하고 노름으로 나누어 구면으로 되돌린다. 얻은 매끄러운 사상은 $f$의 반대쪽 점을 피하므로 $f$와 호모토픽이고, 사드 정리에 의해 전사가 아니므로 영호모토픽이다.
:::

:::hint
$\lVert F(x) - f(x) \rVert < 1$이고 $\lVert f(x) \rVert = 1$이면 $F(x)$가 $f(x)$의 $0$ 이하인 실수배일 수 있는가?
:::

:::proof
**(1).** [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)에 의해 $\mathbb{S}^n$은 $n$차원 다양체이고, 단위구면의 (1)에 의해 공집합이 아니다. $m < n$이므로 [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (6)에서 나온다.

**(2).** $f : M \to \mathbb{S}^n$이 연속이라 하자. $f$를 $\mathbb{R}^{n+1}$로의 함수로 보고 [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)을 $\varepsilon = 1$로 쓰면, 매끄러운 $F : \mathbb{R}^N \to \mathbb{R}^{n+1}$이 있어 모든 $x \in M$에서 $\lVert F(x) - f(x) \rVert < 1$이다.

$x \in M$이라 하자. $s \le 0$인 실수 $s$에서 $F(x) = sf(x)$이면
$$
\begin{aligned}
&\lVert F(x) - f(x) \rVert \\
&\quad = |s - 1| \lVert f(x) \rVert = 1 - s \ge 1
\end{aligned}
$$
이 되어 어긋난다. 따라서 $F(x)$는 $f(x)$의 $0$ 이하인 실수배가 아니다. $s = 0$에서 $F(x) \ne 0_{\mathbb{R}^{n+1}}$이다. 그래서 단위구면의 $\rho$로 $h(x) = \rho(F(x)) = \lVert F(x) \rVert^{-1}F(x)$를 정할 수 있고, $h(x) = -f(x)$이면 $F(x) = -\lVert F(x) \rVert f(x)$가 되므로 $h(x) \ne -f(x)$이다.

$h : M \to \mathbb{S}^n$은 매끄럽다. $x$에서의 값이 $\lVert F(x) \rVert^2 = F_1(x)^2 + \cdots + F_{n+1}(x)^2$인 $M$ 위의 함수는 매끄럽고 값이 양수이므로, [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (8)의 (ii), (iii)에 의해 $\lVert F(x) \rVert$도 매끄럽고, 같은 항목의 (4)에 의해 $h$가 매끄럽다. 특히 $h$는 연속이다.

$M$은 거리공간이므로 단위구면의 (3)에 의해 $f$는 $h$와 호모토픽이다. (1)에 의해 $h$는 전사가 아니므로 단위구면의 (4)에 의해 $h$는 어떤 상수함수와 호모토픽이다. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)에 의해 $f$는 그 상수함수와 호모토픽이다.

**(3).** (2)에 의해 $f$와 $g$는 각각 모든 값이 $y_0$인 상수함수, 모든 값이 $y_1$인 상수함수와 호모토픽이다. $n \ge 1$이므로 [[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (1)에 의해 $\mathbb{S}^n$은 경로연결이고, $y_0$에서 $y_1$로 가는 연속 경로 $\gamma : [0, 1] \to \mathbb{S}^n$이 있다. $(x, t)$에서의 값이 $\gamma(t)$인 함수 $M \times [0, 1] \to \mathbb{S}^n$은 사영과 $\gamma$의 합성이어서 연속이고, 두 상수함수 사이의 호모토피이다. 호모토픽은 동치관계이므로 $f$는 $g$와 호모토픽이다.

**(4).** $\mathbb{S}^m$은 콤팩트한 $m$차원 다양체이므로(다양체인 것과 아닌 것의 (1)) (2)와 (3)을 쓴다.
:::

## 예시와 반례

:::example[구면 위의 닫힌 곡선]
$m = 1$, $n = 2$이면 모든 연속함수 $\mathbb{S}^1 \to \mathbb{S}^2$가 영호모토픽입니다. 적도를 한 바퀴 도는 $f(a) = (a_1, a_2, 0)$을 봅시다. $f$의 값이 아닌 점 $e_3$을 골라 단위구면의 (4)를 쓰면 $f$는 값이 $-e_3$인 상수함수와 호모토픽입니다. 적도가 남극 쪽으로 미끄러져 내려가 한 점이 됩니다. 이 예에서는 빠진 점이 눈에 보이지만, 정리는 어떻게 엉킨 곡선에도 통합니다.
:::

:::counterexample[차원이 같을 때의 항등함수]
$m < n$ 대신 $m = n$이면 (2)가 깨집니다. 항등함수 $\mathbb{S}^n \to \mathbb{S}^n$은 매끄럽고 전사이며, [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (1)에 의해 영호모토픽이 아닙니다.
:::

:::counterexample[정의역의 차원이 더 클 때의 한 사상]
$m > n$이어도 영호모토픽이 아닌 연속함수가 있을 수 있습니다. 이어 붙인 벡터로 된 $2$차원 다양체 $\mathbb{S}^1 \frown \mathbb{S}^1$에서 $f(a \frown b) = a$로 정한 $f : \mathbb{S}^1 \frown \mathbb{S}^1 \to \mathbb{S}^1$을 봅시다. $k(a) = a \frown e_1$로 정한 $k : \mathbb{S}^1 \to \mathbb{S}^1 \frown \mathbb{S}^1$은 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (viii)에 의해 연속이고, $f \circ k$는 $\mathbb{S}^1$의 항등함수입니다. $f$가 어떤 상수함수와 호모토픽이면 연속사상의 호모토피의 (4)에 의해 $f \circ k$도 상수함수와 호모토픽이 되어, 앞의 반례와 어긋납니다.
:::

## 확인 질문

:::check[$m = 0$이면 (2)는 무엇을 말하는가?]
콤팩트인 $0$차원 다양체는 유한집합이고, 그 위의 함수는 모두 연속입니다. (2)는 구면 위에 유한 개의 점을 어떻게 놓아도 그 점들을 동시에 움직여 한 점으로 모을 수 있다는 말입니다. $n \ge 1$이라는 조건이 필요합니다. $\mathbb{S}^0$의 두 점은 이을 수 없습니다.
:::

:::check[(2)의 증명에서 근사의 오차 $1$을 $2$로 바꾸어도 되는가?]
안 됩니다. $\lVert F(x) - f(x) \rVert < 2$만으로는 $F(x) = 0_{\mathbb{R}^{n+1}}$이거나 $F(x) = -\tfrac{1}{2}f(x)$인 것을 막지 못합니다. 앞의 경우에는 $\rho(F(x))$가 정해지지 않고, 뒤의 경우에는 $\rho(F(x)) = -f(x)$가 되어 단위구면의 (3)을 쓸 수 없습니다.
:::
