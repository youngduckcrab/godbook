---
title: 평면에서의 영역의 불변성
title_en: Invariance of Domain in the Plane
aliases: [영역의 불변성, 평면의 영역 불변성 정리, 단사인 연속함수는 열린 사상이다, 브라우어의 영역 불변성, invariance of domain, planar invariance of domain]
kind: theorem
field: algebraic-topology
msc: ["57N05", "54C10", "55M25"]
level: undergrad
summary: 복소평면의 열린집합에서 복소평면으로 가는 단사인 연속함수의 상은 열린집합이고, 그 함수는 상으로의 위상동형사상이다. 닫힌 원판에서는 열린 원판이 원의 상인 단순 닫힌 곡선의 안쪽으로 간다. 공집합이 아닌 평면의 열린집합은 실수의 부분집합과 위상동형이 아니다.
requires: [complex-plane-as-metric-space, subspace-topology, continuous-map, injective-surjective-bijective, homeomorphism, simple-closed-curve, jordan-curve-theorem, arcs-do-not-separate-the-plane, contractible-space, homotopy-equivalence, continuous-image-of-compact, metric-space-is-hausdorff, compact-subsets-of-complex-plane, continuous-image-of-connected, zero-derivative-on-a-region, continuity-of-complex-operations]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "invariance_of_domain, Further_Topology.thy:1926–1945; invariance_of_domain_ball, Further_Topology.thy:1841–1922; invariance_of_domain_homeomorphism, Further_Topology.thy:2288–2295"
    checked: original
    note: "출처는 같은 유한차원 유클리드 공간 사이의 진술이고 이 항목은 평면의 경우만 다룬다. 출처 invariance_of_domain_ball 은 닫힌 공에서 연속이고 단사인 함수가 열린 공을 열린집합으로 옮긴다는 진술이며, 구면의 상의 여집합의 유계인 성분이 열린 공의 상과 같다는 것을 닫힌 공의 상의 여집합이 연결이라는 것으로 보인다. 이 항목의 (1)도 같은 길이고, 구면의 상의 여집합에 관한 정리 대신 조르당 곡선 정리를 쓴다. 출처는 invariance_of_domain 앞에 'Proved by L. E. J. Brouwer (1912)' 라고 적는다."
  - ref: ivanov-alexander-sperner
    loc: "4. Brouwer's invariance of domain theorem, 첫 문단, p. 16; 같은 절의 Brouwer's invariance of domains theorem, p. 18"
    checked: original
    note: "출처는 ℝⁿ 의 두 부분집합 사이의 위상동형사상이 내부의 점을 내부의 점으로 옮기고, 따라서 한쪽이 열린집합이면 다른 쪽도 그렇다고 진술한다. 이 항목의 (3)이 n = 2 인 경우이다. 출처의 증명은 닫힌집합의 덮개에 관한 르베그–스퍼너 정리를 쓰고, 이 항목은 조르당 곡선 정리를 쓴다."
  - ref: qu-univalent-functions
    loc: "1.3절, Lemma 1.3.3 (p.13)"
    checked: original
    note: "출처는 단일연결 영역의 단엽함수가 조르당 곡선을 조르당 곡선으로 옮기면 안쪽을 안쪽으로 일대일로 옮긴다고 진술한다. 이 항목의 (1)은 닫힌 원판 위의 단사인 연속함수에 대한 같은 꼴의 진술이고, 정칙이라는 가정이 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 열린 공 $B(a, r)$과 닫힌 공 $C(a, r)$도 그 항목의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]], 위상동형사상은 [[homeomorphism|위상동형사상]], 단순 닫힌 곡선 $\mathcal{J}$와 그 안쪽 $\operatorname{ins}(\mathcal{J})$는 [[simple-closed-curve|단순 닫힌 곡선]]과 [[jordan-curve-theorem|조르당 곡선 정리]]의 것이다.

1. (닫힌 원판의 상) $a \in \mathbb{C}$이고 $r > 0$이며 $g : C(a, r) \to \mathbb{C}$가 연속이고 단사라 하자. $\mathcal{J} = \{g(z) : |z - a| = r\}$는 단순 닫힌 곡선이고
   $$
   \begin{aligned}
   g(B(a, r)) &= \operatorname{ins}(\mathcal{J}), \\
   g(C(a, r)) &= \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}
   \end{aligned}
   $$
   이다.
2. (**영역의 불변성**) $U$가 $\mathbb{C}$의 열린집합이고 $f : U \to \mathbb{C}$가 연속이고 단사이면, $f(U)$는 $\mathbb{C}$의 열린집합이고 $f$를 $U$에서 $f(U)$로의 함수로 본 것은 위상동형사상이다. 따라서 $U$의 부분집합 $V$가 $\mathbb{C}$의 열린집합이면 $f(V)$도 $\mathbb{C}$의 열린집합이고, $U$가 영역이면 $f(U)$도 [[zero-derivative-on-a-region|영역]]이다.
3. (열린집합과 위상동형인 집합) $E \subseteq \mathbb{C}$가 $\mathbb{C}$의 어떤 열린집합과 위상동형이면 $E$는 $\mathbb{C}$의 열린집합이다.
4. (평면과 직선) $U$가 $\mathbb{C}$의 공집합이 아닌 열린집합이면 $U$는 $\mathbb{R}$의 어떤 부분집합과도 위상동형이 아니다. 또 $U$에서 $\mathbb{R}$로 가는 단사인 연속함수는 없다.
:::

:::english
The set $\mathbb{C}$ carries the metric topology of the entry on the complex plane as a metric space, and its subsets carry the subspace topology. The open ball $B(a, r)$ and the closed ball $C(a, r)$ are as in that entry. Continuity, injectivity, homeomorphisms, simple closed curves $\mathcal{J}$ and their inside $\operatorname{ins}(\mathcal{J})$ are as in their entries.

1. (Image of a closed disc) Let $a \in \mathbb{C}$, $r > 0$, and let $g : C(a, r) \to \mathbb{C}$ be continuous and injective. Then $\mathcal{J} = \{g(z) : |z - a| = r\}$ is a simple closed curve and
   $$
   \begin{aligned}
   g(B(a, r)) &= \operatorname{ins}(\mathcal{J}), \\
   g(C(a, r)) &= \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}.
   \end{aligned}
   $$
2. (**Invariance of domain**) If $U$ is an open set in $\mathbb{C}$ and $f : U \to \mathbb{C}$ is continuous and injective, then $f(U)$ is an open set in $\mathbb{C}$, and $f$ is a homeomorphism as a function from $U$ to $f(U)$. Hence, if a subset $V$ of $U$ is open in $\mathbb{C}$, so is $f(V)$; and if $U$ is a region, so is $f(U)$.
3. (Sets homeomorphic to open sets) If $E \subseteq \mathbb{C}$ is homeomorphic to some open set in $\mathbb{C}$, then $E$ is an open set in $\mathbb{C}$.
4. (Plane and line) If $U$ is a nonempty open set in $\mathbb{C}$, then $U$ is not homeomorphic to any subset of $\mathbb{R}$. Moreover, there is no injective continuous function from $U$ to $\mathbb{R}$.
:::

## 직관

연속함수는 열린집합을 열린집합으로 옮기지 않아도 됩니다. 평면을 접으면 접힌 자리가 가장자리가 됩니다. 그런데 접지 않으면, 곧 두 점을 한 점으로 보내지 않으면 가장자리가 생길 수 없다는 것이 (2)입니다.

핵심은 (1)입니다. 닫힌 원판을 겹치지 않게 평면에 놓으면 둘레는 단순 닫힌 곡선 $\mathcal{J}$가 됩니다. 원판의 속은 $\mathcal{J}$와 만나지 않으므로 안쪽이나 바깥쪽 한 곳에 있습니다. (1)은 속이 안쪽을 빈틈없이 채운다고 말합니다. 빈틈이 있으면 그 점은 원판의 상을 피해 아주 멀리 갈 수 있는데, 안쪽의 점은 $\mathcal{J}$를 건너지 않고는 멀리 갈 수 없습니다.

(2)에는 미분가능하다는 조건이 없습니다. [[biholomorphic-function|단사인 정칙함수]]의 상이 열려 있다는 것은 정칙함수의 성질로도 얻지만, 여기서는 연속과 단사만 씁니다. 그래서 역함수의 연속도 가정이 아니라 결론입니다.

## 증명

:::idea
$g(C(a, r))$은 닫힌 원판과 위상동형이므로 콤팩트하고 축약가능하고, 따라서 여집합이 연결이며 유계가 아닙니다. 이 여집합은 $\mathcal{J}$와 만나지 않으므로 통째로 바깥쪽에 있습니다. 곧 안쪽은 $g(C(a, r))$에 포함됩니다. (2)는 $U$의 점마다 작은 닫힌 원판에 (1)을 쓴 것입니다.
:::

:::hint
콤팩트하고 축약가능한 집합의 여집합에 대해 무엇을 알고 있습니까?
:::

:::hint
$\operatorname{ins}(\mathcal{J}) \subseteq g(C(a, r))$를 얻었다고 합시다. $g(B(a, r))$이 $\operatorname{ins}(\mathcal{J})$에 포함된다는 것은 어떤 성질에서 나옵니까?
:::

:::proof
**(1).** $u \in \mathbb{T}$에서의 값이 $g(a + ru)$인 함수 $\mathbb{T} \to \mathbb{C}$는 단사이고 연속이며 상이 $\mathcal{J}$이므로 $\mathcal{J}$는 단순 닫힌 곡선이다.

$D = g(C(a, r))$이라 하자. $C(a, r)$은 [[compact-subsets-of-complex-plane|콤팩트]]이고 $\mathbb{C}$는 [[metric-space-is-hausdorff|하우스도르프 공간]]이므로 $C(a, r)$과 $D$는 위상동형이다([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (3)의 (ii)). 따라서 $D$는 콤팩트이고, $C(a, r)$이 축약가능하므로 $D$도 축약가능하다([[contractible-space|축약가능한 공간]]의 (6)의 (iii)과 (3), [[homotopy-equivalence|호모토피 동치]]의 (1)). [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (2)에 의해 $\mathbb{C} - D$는 연결이고 유계가 아니다. $\mathbb{C} - D$는 $\mathcal{J}$와 만나지 않으므로 [[jordan-curve-theorem|조르당 곡선 정리]]의 (4)에 의해 $\mathbb{C} - D \subseteq \operatorname{outs}(\mathcal{J})$이다. 따라서 $\operatorname{ins}(\mathcal{J}) \subseteq D$이다. $g$는 단사이므로 $D$는 서로소인 $\mathcal{J}$와 $g(B(a, r))$의 합집합이고, $\operatorname{ins}(\mathcal{J})$는 $\mathcal{J}$와 만나지 않으므로 $\operatorname{ins}(\mathcal{J}) \subseteq g(B(a, r))$이다.

$B(a, r)$은 연결이므로 $g(B(a, r))$은 $\mathcal{J}$와 만나지 않는 연결집합이고([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii), [[continuous-image-of-connected|연결집합의 연속 상]]의 (2)), 공집합이 아닌 $\operatorname{ins}(\mathcal{J})$를 포함한다. 조르당 곡선 정리의 (4)에 의해 $g(B(a, r)) \subseteq \operatorname{ins}(\mathcal{J})$이다. 따라서 첫째 등식이 성립하고, $\mathcal{J}$를 더하면 둘째 등식이다.

**(2).** $V \subseteq U$가 $\mathbb{C}$의 열린집합이고 $w \in f(V)$라 하자. $w = f(a)$인 $a \in V$와, $C(a, r) \subseteq V$인 실수 $r > 0$이 있다. (1)을 $f$를 $C(a, r)$로 제한한 함수에 쓰면 $f(B(a, r))$은 어떤 단순 닫힌 곡선의 안쪽이므로 $\mathbb{C}$의 열린집합이고, $w \in f(B(a, r)) \subseteq f(V)$이다. 따라서 $f(V)$는 열린집합이다. $V = U$로 두면 $f(U)$가 열린집합이다. $f : U \to f(U)$는 연속인 전단사이고 $U$의 열린집합을 $f(U)$의 열린집합으로 옮기므로 [[homeomorphism|위상동형사상]]의 (1)에 의해 위상동형사상이다. $U$가 영역이면 $f(U)$는 연결집합의 연속 상이므로 연결이고, 열린집합이므로 영역이다.

**(3).** $U$가 열린집합이고 $f : U \to E$가 위상동형사상이면, $f$를 $U$에서 $\mathbb{C}$로의 함수로 본 것은 연속이고 단사이며 상이 $E$이다. (2)에 의해 $E$는 열린집합이다.

**(4).** $h : U \to \mathbb{R}$가 단사이고 연속이라 하자. 실수를 복소수로 보는 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[continuity-of-complex-operations|연속]]이고 단사이므로 $\iota \circ h : U \to \mathbb{C}$도 그렇다. (2)에 의해 $\iota(h(U))$는 공집합이 아닌 열린집합이다. 그런데 $x$가 그 점이면 모든 실수 $\varepsilon > 0$에서 $x + \varepsilon i$는 $\iota(\mathbb{R})$에 들지 않으므로, $x$를 중심으로 하는 열린 공은 $\iota(h(U))$에 포함되지 않는다. 이것은 모순이다. 따라서 그런 $h$는 없고, $U$에서 $\mathbb{R}$의 부분집합으로의 위상동형사상도 없다.
:::

## 예시와 반례

:::example[반평면으로 줄이면 단사가 되는 사상]
$f(x + yi) = x + |x| + (y + x^3)i$로 정한 $f : \mathbb{C} \to \mathbb{C}$는 연속이지만 단사가 아닙니다. $x \le 0$이면 실수부가 모두 $0$이고, $f(-1) = -i = f(-i)$입니다. $0 < \operatorname{Re} z$인 열린집합 $U$로 제한하면 $f(x + yi) = 2x + (y + x^3)i$이고 단사입니다. (2)에 의해 $f(U)$는 열린집합이고, 실제로 $f(U) = U$입니다. $s > 0$이면 $f\bigl(\tfrac{s}{2} + (t - \tfrac{s^3}{8})i\bigr) = s + ti$이기 때문입니다.
:::

:::counterexample[평면을 접는 사상]
$f(x + yi) = |x| + yi$로 정한 $f : \mathbb{C} \to \mathbb{C}$는 연속이지만 단사가 아닙니다. 상은 $\{z : 0 \le \operatorname{Re} z\}$이고 열린집합이 아닙니다. $0$을 중심으로 하는 어떤 열린 공도 상에 포함되지 않습니다. 단사라는 가정이 필요합니다.
:::

:::counterexample[반열린구간을 원에 감는 사상]
$S = \{x \in \mathbb{R} : 0 \le x < 1\}$을 $\mathbb{C}$의 부분집합으로 보고 $f(x) = \exp(2\pi i x)$라 하면 $f : S \to \mathbb{C}$는 단사이고 연속이며 상이 $\mathbb{T}$입니다. 그러나 $f$의 역함수는 $1$에서 연속이 아닙니다. $1$에서의 값은 $0$인데, $\mathbb{T}$에는 $1$에 얼마든지 가까우면서 역함수의 값이 $\tfrac{1}{2}$보다 큰 점이 있기 때문입니다. $S$는 $\mathbb{C}$의 열린집합이 아니므로 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[닫힌 원판 $C(0, 1)$은 $\mathbb{C}$의 어떤 열린집합과 위상동형일 수 있는가?]
그럴 수 없습니다. 그렇다면 (3)에 의해 $C(0, 1)$이 $\mathbb{C}$의 열린집합이어야 하는데, 점 $1$을 중심으로 하는 어떤 열린 공도 $C(0, 1)$에 포함되지 않습니다.
:::

:::check[(1)에서 $\mathbb{C} - D$가 유계가 아니라는 것은 어디에 쓰였는가?]
$\mathbb{C} - D$가 안쪽이 아니라 바깥쪽에 든다는 데에 쓰였습니다. $\mathbb{C} - D$는 $\mathcal{J}$와 만나지 않는 연결집합이므로 안쪽이나 바깥쪽 한 곳에 드는데, 안쪽은 유계이므로 유계가 아닌 집합이 들 수 없습니다. $D$는 콤팩트라 유계이고, 그래서 여집합은 유계가 아닙니다.
:::
