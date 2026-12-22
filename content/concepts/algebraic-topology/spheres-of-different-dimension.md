---
title: 차원이 다른 구면과 ℝⁿ
title_en: Spheres and Euclidean Spaces of Different Dimensions
aliases: [구면의 차원 구별, ℝᵐ 과 ℝⁿ 은 위상동형이 아니다, 유클리드 공간의 차원 불변성, topological invariance of the dimension of Euclidean space]
kind: corollary
proof: full
field: algebraic-topology
msc: ["55N05", "55M10"]
level: undergrad
summary: 차원이 다른 두 단위구면은 호모토피 동치가 아니고, 원점을 뺀 ℝᵐ 과 ℝⁿ 도 m 과 n 이 다르면 호모토피 동치가 아니다. 한 점을 빼는 논법으로, m 과 n 이 다르면 ℝᵐ 과 ℝⁿ 이 위상동형이 아니라는 것을 얻는다.
requires: [unit-sphere-in-rn, cross-polytope-complex, homology-of-spheres, homeomorphism, homotopy-equivalence, homotopy-of-maps, contractible-space, removing-a-point, euclidean-metric-on-rn, continuity-of-maps-into-rn, subspace-topology, homology-distinguishes-realizations, max-metric-and-product-topology, maps-into-a-product]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 소절 Topological Invariance, Example 4.1.7, p.66; Theorem 4.1.28 과 그 증명, 그 뒤 두 문단, p.67"
    checked: original
    note: "(3)의 근거이다. 출처는 m ≠ n 이면 R^m 과 R^n 이 위상동형이 아니라고 진술한다. 증명은 'Assume m, n > 1 as otherwise, we can remove a point and R^1 becomes disconnected' 로 시작해, 한 점씩 빼고 구면과의 변형 수축으로 옮긴 다음 H_{m−1}(S^{m−1}) ≅ Z 와 H_{m−1}(S^{n−1}) = 0 을 비교한다. 이 항목도 한 점을 빼는 길을 따르고, 축약 호몰로지로 비교해 m = 1 이나 n = 1 인 경우를 나누지 않는다. 구면끼리의 비교를 (1)로, 원점을 뺀 공간끼리의 비교를 (2)로 따로 진술한다. 정리 뒤의 문단은 점 하나를 더해 S^n 으로 옮겨도 비슷하게 할 수 있다고 적고, 북극을 뺀 S^2 이 입체사영으로 R^2 와 위상동형이라고 적는다. 확인 질문 '$y \\in \\mathbb{S}^n$일 때 $\\mathbb{S}^n - \\{y\\}$는 어떤 구면과 호모토피 동치인가?' 가 이것과 관계있다. Example 4.1.7 은 단위 공이 축약가능하지만 원점과 위상동형이 아니라는 것이고, 반례 '(3)에서 위상동형을 호모토피 동치로 바꿀 때' 와 같은 발상이다."
  - ref: ivanov-alexander-sperner
    loc: "3. Brouwer's invariance of dimension theorem 절, Brouwer's invariance of dimension theorem 과 그 증명, Invariance of dimension for polyhedra 와 그 증명, p.15"
    checked: original
    note: "출처는 m < n 이면 내부가 비어 있지 않은 R^n 의 부분집합이 R^m 의 부분집합과 위상동형이 아니라고 진술하고, 특히 n ≠ m 이면 R^n 이 R^m 과 위상동형이 아니라고 적는다. 뒤의 말이 (3)이다. 증명은 닫힌집합으로 된 덮개의 차수로 한다. 이 항목은 앞의 말을 다루지 않는다. 이어서 차원이 다른 두 단체 복합체의 다면체는 위상동형이 아니라고 진술한다. 예시 '단체의 둘레로 다시 읽기' 의 두 둘레는 그 특수한 경우이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$인 정수 $n$에 대한 $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $n \ge 1$이면 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 위상동형은 [[homeomorphism|위상동형사상]]의 것이고, 호모토피 동치는 [[homotopy-equivalence|호모토피 동치]]의 것이다.

1. (구면) $m$, $n$이 $0$ 이상인 서로 다른 정수이면 $\mathbb{S}^m$과 $\mathbb{S}^n$은 호모토피 동치가 아니고, 따라서 위상동형도 아니다.
2. (원점을 뺀 공간) $m$, $n$이 서로 다른 자연수이면 $\mathbb{R}^m - \{0\}$과 $\mathbb{R}^n - \{0\}$은 호모토피 동치가 아니고, 따라서 위상동형도 아니다.
3. (유클리드 공간) $m$, $n$이 서로 다른 자연수이면 $\mathbb{R}^m$과 $\mathbb{R}^n$은 위상동형이 아니다.
:::

:::english
For an integer $n \ge 0$ let $\mathbb{S}^n$ be the unit sphere in $\mathbb{R}^{n+1}$. For $n \ge 1$ give $\mathbb{R}^n$ the topology of the Euclidean metric, and give subsets the subspace topology.

1. (Spheres) If $m$ and $n$ are distinct integers $\ge 0$, then $\mathbb{S}^m$ and $\mathbb{S}^n$ are not homotopy equivalent, hence not homeomorphic.
2. (Punctured spaces) If $m$ and $n$ are distinct natural numbers, then $\mathbb{R}^m - \{0\}$ and $\mathbb{R}^n - \{0\}$ are not homotopy equivalent, hence not homeomorphic.
3. (Euclidean spaces) If $m$ and $n$ are distinct natural numbers, then $\mathbb{R}^m$ and $\mathbb{R}^n$ are not homeomorphic.
:::

## 직관

실현이 $\mathbb{S}^m$과 위상동형인 복합체의 정수 계수 축약 호몰로지는 차원 $m$에서만 영가군이 아니므로, 그 자리가 구면의 차원을 알려 줍니다. 호모토피 동치인 공간은 같은 자리를 가져야 합니다.

$\mathbb{R}^m$과 $\mathbb{R}^n$은 둘 다 축약가능해서 이 방법으로 바로 구별되지 않습니다. 그 대신 한 점을 뺍니다. $\mathbb{R}^m$에서 한 점을 뺀 공간은 구면 $\mathbb{S}^{m-1}$과 호모토피 동치이고, 위상동형사상은 한 점을 뺀 공간을 한 점을 뺀 공간으로 보내므로 구면끼리의 비교로 바뀝니다. 이 논법은 위상동형에만 통합니다. 호모토피 동치사상은 단사가 아닐 수 있어서 한 점을 뺀 공간끼리의 대응을 주지 않습니다.

## 증명

:::idea
(1)은 $\operatorname{Oct}_n$의 축약 호몰로지를 차원 $m$에서 두 가지로 읽어 어긋남을 얻는다. (2)는 원점을 뺀 공간이 구면으로 변형 수축된다는 것으로, (3)은 한 점을 빼는 것으로 앞의 것에 옮긴다.
:::

:::hint
$f : \mathbb{R}^m \to \mathbb{R}^n$이 위상동형사상이면 $\mathbb{R}^m - \{0\}$은 $\mathbb{R}^n - \{f(0)\}$과 위상동형이다.
:::

:::proof
위상동형인 두 공간은 [[homotopy-equivalence|호모토피 동치]]의 (1)에 의해 호모토피 동치이므로, (1)과 (2)에서는 호모토피 동치가 아니라는 것만 보이면 된다.

**(1)** $m \ne n$인데 $\mathbb{S}^m$과 $\mathbb{S}^n$이 호모토피 동치라 하자. $\operatorname{Oct}_n$을 [[cross-polytope-complex|십자다면체 모양 복합체]]의 것이라 하면, 그 항목의 (3)에 의해 $X_{\operatorname{Oct}_n}$은 $\mathbb{S}^n$과 위상동형이고, 호모토피 동치의 (1)과 (2)의 (ii), (iii)에 의해 $\mathbb{S}^m$과 호모토피 동치이다. [[homology-of-spheres|구면의 호몰로지]]의 (1)에서 $K = \operatorname{Oct}_n$으로, $n$ 자리에 $m$을 두면 $\tilde{H}_m(\operatorname{Oct}_n; \mathbb{Z}) \cong \mathbb{Z}$이다. 한편 $m \ne n$이므로 십자다면체 모양 복합체의 (5)에 의해 $\tilde{H}_m(\operatorname{Oct}_n; \mathbb{Z})$는 영가군이다. $\mathbb{Z}$에는 $0$이 아닌 원소가 있으므로 어긋난다.

**(2)** [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에서 $n$ 자리에 $m - 1$과 $n - 1$을 두면, $\mathbb{R}^m - \{0\}$은 $\mathbb{S}^{m-1}$로, $\mathbb{R}^n - \{0\}$은 $\mathbb{S}^{n-1}$로 변형 수축된다. 호모토피 동치의 (4)에 의해 각각 그 구면과 호모토피 동치이다. $\mathbb{R}^m - \{0\}$과 $\mathbb{R}^n - \{0\}$이 호모토피 동치이면 호모토피 동치의 (2)의 (ii), (iii)에 의해 $\mathbb{S}^{m-1}$과 $\mathbb{S}^{n-1}$도 그렇고, $m - 1 \ne n - 1$이므로 (1)과 어긋난다.

**(3)** $f : \mathbb{R}^m \to \mathbb{R}^n$이 위상동형사상이라 하고 $b = f(0)$이라 하자. [[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 (1)에 의해 $\mathbb{R}^m - \{0\}$과 $\mathbb{R}^n - \{b\}$는 위상동형이다. $-b$만큼의 평행이동은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이고 그 역함수인 $b$만큼의 평행이동도 연속이므로 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 위상동형사상이며, $b$를 $0$으로 보낸다. 같은 (1)에 의해 $\mathbb{R}^n - \{b\}$와 $\mathbb{R}^n - \{0\}$은 위상동형이다. 따라서 위상동형사상의 (3)의 (iii)에 의해 $\mathbb{R}^m - \{0\}$과 $\mathbb{R}^n - \{0\}$이 위상동형이고, (2)와 어긋난다.
:::

## 예시와 반례

:::example[단체의 둘레로 다시 읽기]
$W$, $W'$이 원소가 각각 $n + 2$개, $n' + 2$개인 $\mathbb{Z}$의 부분집합이고 $n \ne n'$($n, n' \ge 0$)이라 하자. [[homology-of-spheres|구면의 호몰로지]]의 (4)에 의해 $W$, $W'$ 위의 단체의 둘레의 실현은 $\mathbb{S}^n$, $\mathbb{S}^{n'}$과 위상동형이므로, (1)에 의해 서로 호모토피 동치가 아니다. 이것은 [[homology-distinguishes-realizations|호몰로지로 실현 구별하기]]의 (5)의 (ii)와 같은 말이다.
:::

:::counterexample[(3)에서 위상동형을 호모토피 동치로 바꿀 때]
모든 자연수 $n$에서 $\mathbb{R}^n$은 축약가능하다. $(x, t)$에서의 값이 $(1 - t)x$인 함수 $\mathbb{R}^n \times [0, 1] \to \mathbb{R}^n$은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속이고($\mathbb{R}^n \times [0, 1]$의 곱위상은 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 최대 거리의 위상이고, 두 사영은 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)에 의해 연속이다), 항등함수에서 값이 $0$인 상수함수로의 호모토피이기 때문이다. 따라서 [[contractible-space|축약가능한 공간]]의 (3)에 의해 모든 자연수 $m$, $n$에서 $\mathbb{R}^m$과 $\mathbb{R}^n$은 호모토피 동치이다. 예컨대 $\mathbb{R}^1$과 $\mathbb{R}^2$는 호모토피 동치이지만 (3)에 의해 위상동형이 아니다.
:::

## 확인 질문

:::check[$\mathbb{R}^n$과 위상동형인 구면이 있는가?]
없다. 위 반례에서 본 것처럼 $\mathbb{R}^n$은 축약가능하고, 위상동형인 공간은 호모토피 동치이므로 $\mathbb{S}^m$이 $\mathbb{R}^n$과 위상동형이면 [[contractible-space|축약가능한 공간]]의 (3)에 의해 $\mathbb{S}^m$도 축약가능하다. 이것은 [[homology-of-spheres|구면의 호몰로지]]의 (5)와 어긋난다.
:::

:::check[$y \in \mathbb{S}^n$일 때 $\mathbb{S}^n - \{y\}$는 어떤 구면과 호모토피 동치인가?]
어떤 구면과도 호모토피 동치가 아니다. $x \in \mathbb{S}^n - \{y\}$, $t \in [0, 1]$에서 $v = (1 - t)x + t(-y)$로 두자. $x \ne y$, 곧 $-y \ne -x$이므로 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)에 의해 $v \ne 0$이고, $(x, t)$를 $\rho(v)$로 보내는 함수는 포함함수에서 상수 $-y$로의 호모토피이다. 이 값은 $y$가 되지 않는다. $\rho(v) = y$이면 $c = \lVert v \rVert > 0$에 대하여 $(1 - t)x = (c + t)y$이고, 양변의 노름을 비교하면 $1 - t = c + t > 0$이므로 $x = y$가 되어 어긋난다. 따라서 [[homotopy-of-maps|연속사상의 호모토피]]의 (5)에 의해 $\mathbb{S}^n - \{y\}$의 항등함수는 상수함수와 호모토픽하고, $-y \in \mathbb{S}^n - \{y\}$이므로 이 공간은 축약가능하다. 호모토피 동치인 구면이 있으면 그 구면도 축약가능해져 [[homology-of-spheres|구면의 호몰로지]]의 (5)와 어긋난다.
:::
