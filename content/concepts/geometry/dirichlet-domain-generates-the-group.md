---
title: 디리클레 영역과 생성원
title_en: Dirichlet Domains and Generators
aliases: [디리클레 영역의 이웃, 맞닿는 조각과 생성원, neighbours of a Dirichlet domain, generators from a Dirichlet domain, cocompact group is finitely generated]
kind: theorem
field: geometry
msc: ["20H10", "20F05", "51M20"]
level: undergrad
summary: "디리클레 영역을 자신과 만나는 자리로 옮기는 원소들이 군 전체를 생성함을 상반평면이 연결이라는 것으로 증명한다. 디리클레 영역이 콤팩트이면 군은 유한생성이고, 콤팩트인지는 중심을 어디에 잡는지와 무관하다. 경계의 점이 다른 조각에 드는 점과 같다는 것도 보인다."
requires: [finite-set, subset-of-finite-set, metric-space, closed-set, interior-and-closure, compact-space, connected-space, group, subgroup, subgroup-generated-by-a-subset, hyperbolic-distance, hyperbolic-circles-and-topology, hyperbolic-reflection, isometries-of-the-half-plane, sides-of-a-hyperbolic-line, hyperbolically-convex-set, discrete-group-of-hyperbolic-isometries, dirichlet-domain]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.4.2 Fundamental domain of manifolds, Proposition 3.4.4, p.91; 3.4.3 Asteroids, p.91"
    checked: original
    note: "Proposition 3.4.4 는 고정점 없이 작용하는 이산군에서 디리클레 영역이 콤팩트인 것과 몫다양체가 콤팩트인 것이 같다고 하고, 모든 점이 p 의 궤도의 점에서 거리 δ 안에 있으면 디리클레 영역이 반지름 δ 인 공의 폐포에 든다는 것으로 증명한다. (2)의 증명이 같은 생각을 쓴다. 이 항목은 몫공간 대신 콤팩트 집합 하나를 옮긴 것이 𝔥 를 덮는다는 조건으로 적고, 고정점이 있는 군도 허락한다. 3.4.3 은 영역의 facet 하나가 다른 조각 하나와 맞닿고 그 조각을 옮기는 원소가 facet 을 짝짓는다고 설명한다. (3)은 면을 정의하지 않고 경계의 점에 대해 말한 것이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2 Basic Results, Proposition 3.8 과 그 뒤 문단, p.13"
    checked: original
    note: "출처는 정수 행렬의 군이 단위 이동과 −1/τ 를 주는 두 행렬로 생성된다는 것이 기본 영역이라는 것과 본질적으로 동치라고 적는다. 영역의 이웃으로 생성 집합을 얻는 (1)과 같은 생각이고, 출처는 증명을 주지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"이산적으로 작용한다"와 $1$, $\gamma\gamma'$, $\gamma S$는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]], 디리클레 영역 $\operatorname{Vor}_\Gamma(p)$와 쌍곡 수직이등분선 $L_\gamma$는 [[dirichlet-domain|디리클레 영역]], 생성하는 부분군 $\langle S \rangle$와 생성 집합은 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다. 내부는 [[interior-and-closure]]의 것이고 $\mathfrak{H}$에서 말한다.

$\Gamma$가 $\mathfrak{H}$에 이산적으로 작용하는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이고 $p$가 $\Gamma_p = \{1\}$인 $\mathfrak{H}$의 점이라 하자. $D = \operatorname{Vor}_\Gamma(p)$로 쓰고
$$
\mathcal{S} = \{\gamma \in \Gamma : \gamma D \cap D \ne \emptyset\}
$$
으로 둔다. $1 \in \mathcal{S}$이고, $\gamma \in \mathcal{S}$이면 $\gamma^{-1} \in \mathcal{S}$이다.

다음이 성립한다.

1. (**생성한다**) $\langle \mathcal{S} \rangle = \Gamma$이다.
2. (**콤팩트인 경우**) 다음 둘은 서로 같은 말이다.
   - (i) $D$가 콤팩트이다.
   - (ii) $\mathfrak{H}$의 콤팩트 부분집합 $K$가 있어, $\mathfrak{H}$의 모든 점이 어떤 $\gamma \in \Gamma$에 대한 $\gamma K$에 든다.

   따라서 $\operatorname{Vor}_\Gamma(p)$가 콤팩트인지는 안정자가 자명한 점 $p$를 어떻게 잡는지와 무관하다. $D$가 콤팩트이면 $\mathcal{S}$는 유한집합이고 $\Gamma$는 유한한 생성 집합을 갖는다.
3. (**경계의 점**) $D$의 점 $z$에 대하여, $z$가 $D$의 내부에 들지 않는 것은 정확히 $z \in \gamma D$이고 $\gamma \ne 1$인 $\gamma \in \Gamma$가 있을 때이다. 이런 $\gamma$는 $\mathcal{S}$의 원소이다. $1$이 아닌 $\gamma \in \mathcal{S}$에서 $D \cap \gamma D$는 $L_\gamma$에 포함되고, 공집합이 아니며, $\mathfrak{H}$에서 닫힌 쌍곡 볼록집합이다.
:::

:::english
The phrase "acts discretely" and the notations $1$, $\gamma\gamma'$, $\gamma S$ are as in the entry on groups of isometries acting discretely; the Dirichlet domain $\operatorname{Vor}_\Gamma(p)$ and the hyperbolic perpendicular bisector $L_\gamma$ are as in the entry on Dirichlet domains; the generated subgroup $\langle S \rangle$ and generating sets are as in the cited entry. Interiors are taken in $\mathfrak{H}$.

Let $\Gamma$ be a subgroup of $\operatorname{Isom}(\mathfrak{H})$ acting discretely on $\mathfrak{H}$, and let $p$ be a point of $\mathfrak{H}$ with $\Gamma_p = \{1\}$. Write $D = \operatorname{Vor}_\Gamma(p)$ and put
$$
\mathcal{S} = \{\gamma \in \Gamma : \gamma D \cap D \ne \emptyset\}.
$$
Then $1 \in \mathcal{S}$, and $\gamma \in \mathcal{S}$ implies $\gamma^{-1} \in \mathcal{S}$.

The following hold.

1. (**Generation**) $\langle \mathcal{S} \rangle = \Gamma$.
2. (**The compact case**) The following two statements are equivalent.
   - (i) $D$ is compact.
   - (ii) There is a compact subset $K$ of $\mathfrak{H}$ such that every point of $\mathfrak{H}$ lies in $\gamma K$ for some $\gamma \in \Gamma$.

   Hence whether $\operatorname{Vor}_\Gamma(p)$ is compact does not depend on the choice of the point $p$ with trivial stabilizer. If $D$ is compact, then $\mathcal{S}$ is finite and $\Gamma$ has a finite generating set.
3. (**Boundary points**) For a point $z$ of $D$, $z$ is not in the interior of $D$ if and only if $z \in \gamma D$ for some $\gamma \in \Gamma$ with $\gamma \ne 1$. Such a $\gamma$ belongs to $\mathcal{S}$. For $\gamma \in \mathcal{S}$ with $\gamma \ne 1$, the set $D \cap \gamma D$ is contained in $L_\gamma$, is nonempty, is closed in $\mathfrak{H}$, and is hyperbolically convex.
:::

## 직관

상반평면을 $\gamma D$ 꼴의 조각들이 덮고 있습니다. $D$에서 걸어 나가 $\gamma D$에 닿는 길을 생각해 봅시다. 걷다 보면 한 조각에서 그와 맞닿은 조각으로 차례차례 넘어갑니다. $D$와 맞닿은 조각은 $\mathcal{S}$의 원소로 옮긴 것이고, $\gamma D$와 맞닿은 조각은 $\gamma s D$($s \in \mathcal{S}$) 꼴입니다. 그래서 어디에 닿든 그리로 옮기는 원소는 $\mathcal{S}$의 원소의 곱입니다.

증명은 길을 그리는 대신 상반평면이 연결이라는 것을 씁니다. $\mathcal{S}$로 갈 수 있는 조각을 모두 모은 집합과 나머지를 모은 집합은 둘 다 닫혀 있고 만나지 않습니다. 연결공간은 이렇게 둘로 나뉘지 않으니 나머지는 없습니다. 조각이 원판마다 유한 개만 만난다는 사실은 두 합집합이 닫혀 있다는 데 쓰입니다.

(2)는 조각이 유한한 크기이면 이웃도 유한 개라는 말입니다. 거꾸로는 되지 않습니다. 조각이 끝없이 뻗어 있어도 이웃은 유한 개일 수 있습니다.

## 증명

:::idea
$\mathcal{S}$가 생성하는 부분군 $\Gamma_0$으로 옮긴 조각들의 합집합과 나머지 조각들의 합집합을 견준다. 디리클레 영역의 (7)에 의해 둘은 닫힌집합이고, 만나면 $\Gamma_0$의 정의에 어긋난다.
:::

:::hint
$\gamma \in \Gamma_0$이고 $\gamma D \cap \gamma' D \ne \emptyset$이면 $\gamma^{-1}\gamma'$은 어느 집합에 드는가?
:::

:::proof
$d_{\mathfrak{H}}$를 $d$로 줄여 쓰고, "영역 (7)"은 [[dirichlet-domain|디리클레 영역]]의 번호이다. $p \in D$이므로 $1 \in \mathcal{S}$이고, $\gamma^{-1}(\gamma D \cap D) = D \cap \gamma^{-1}D$이므로 $\mathcal{S}$는 역원에 닫혀 있다.

**1의 증명.** $\Gamma_0 = \langle \mathcal{S} \rangle$이라 하고, $\gamma \in \Gamma_0$마다 둔 $\gamma D$의 합집합을 $X$, $\gamma \in \Gamma - \Gamma_0$마다 둔 $\gamma D$의 합집합을 $Y$라 하자. 영역 (7)에 의해 $X$와 $Y$는 닫힌집합이고, 영역 (5)에 의해 $X \cup Y = \mathfrak{H}$이다.

$z \in X \cap Y$라 하면 $z \in \gamma D \cap \gamma' D$인 $\gamma \in \Gamma_0$과 $\gamma' \in \Gamma - \Gamma_0$이 있다. $\gamma^{-1}(z) \in D \cap \gamma^{-1}\gamma' D$이므로 $\gamma^{-1}\gamma' \in \mathcal{S} \subseteq \Gamma_0$이고, $\gamma' = \gamma(\gamma^{-1}\gamma') \in \Gamma_0$이 되어 모순이다. 따라서 $X \cap Y = \emptyset$이다.

$\mathfrak{H}$는 연결이다([[hyperbolically-convex-set|쌍곡 볼록집합]]의 (1), (2)). $p \in X$이므로 $X \ne \emptyset$이고, [[connected-space|연결공간]]의 (1)에 의해 $Y = \emptyset$이다. $D \ne \emptyset$이므로 $\Gamma - \Gamma_0 = \emptyset$이다.

**2의 증명.** (i)이면 $K = D$로 두면 되고, 영역 (5)에 의해 (ii)이다. (ii)를 가정하자. $K$는 유계이므로 $K$의 모든 점 $u$에서 $d(p, u) \le R$인 실수 $R$이 있다. $z \in D$이고 $z = \gamma(u)$, $u \in K$라 하면
$$
\begin{aligned}
d(z, p) &\le d(z, \gamma(p)) \\
&= d(u, p) \le R
\end{aligned}
$$
이다. $D$는 닫힌집합이고(영역 (1)) 유계이므로 콤팩트이다([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (4)). (ii)에는 $p$가 나오지 않으므로 $D$가 콤팩트인지는 $p$와 무관하다. $D$가 콤팩트이면 영역 (7)에 의해 $\mathcal{S}$는 유한집합이고, (1)에 의해 $\Gamma$의 생성 집합이다.

**3의 증명.** $z \in D$라 하자. 영역 (3)에 의해 $z$가 내부에 들지 않는 것은 $d(z, p) = d(z, \gamma(p))$, 곧 $z \in L_\gamma$인 $\gamma \ne 1$이 있는 것과 같다. 영역 (6)에 의해 $D \cap L_\gamma = D \cap \gamma D$이므로 이것은 $z \in \gamma D$인 $\gamma \ne 1$이 있는 것과 같다. 이때 $z \in D \cap \gamma D$이므로 $\gamma \in \mathcal{S}$이다. $\gamma \in \mathcal{S}$이고 $\gamma \ne 1$이면 $D \cap \gamma D$는 $\mathcal{S}$의 정의에 의해 공집합이 아니고, 영역 (6)에 의해 $L_\gamma$에 포함되며, 닫힌 쌍곡 볼록집합 둘의 교집합이므로 그렇다(영역 (1), (4)와 쌍곡 볼록집합의 (3)의 (i)).
:::

## 예시와 반례

:::example[가로로 미는 군]
$\tau_n(z) = z + n$이고 $\Gamma = \{\tau_n : n \in \mathbb{Z}\}$, $p = i$라 합시다. $|z - i| \le |z - i - n|$을 풀면 $D = \{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2}\}$입니다. $\tau_n D$는 $|\operatorname{Re} z - n| \le \tfrac{1}{2}$인 점의 집합이므로 $D$와 만나는 것은 $n = -1, 0, 1$일 때뿐이고 $\mathcal{S} = \{1, \tau_1, \tau_{-1}\}$입니다. (1)은 $\tau_1$이 $\Gamma$를 생성한다는 말이 됩니다.
:::

:::counterexample[이웃이 유한 개이지만 콤팩트가 아닌 띠]
바로 앞의 예에서 $\mathcal{S}$는 원소가 셋이지만 $D$는 세로로 끝없이 뻗은 띠여서 콤팩트가 아닙니다. (2)의 마지막 문장은 거꾸로 쓸 수 없습니다.
:::

:::example[유한군]
$\Gamma$가 유한군이면 $D$는 콤팩트가 아닙니다. $D$가 콤팩트이면 유한 개의 콤팩트 집합 $\gamma D$의 합집합인 $\mathfrak{H}$가 콤팩트가 되는데, $\mathfrak{H}$는 쌍곡 거리로 유계가 아닙니다. $\Gamma = \{1\}$이면 $D = \mathfrak{H}$이고 $\mathcal{S} = \{1\}$이며, $\{1\}$은 군 $\{1\}$을 생성합니다.
:::

:::remark[한 점에서만 닿는 조각]
$D \cap \gamma D$가 한 점뿐인 $\gamma$도 $\mathcal{S}$의 원소입니다. (1)은 $\mathcal{S}$가 생성 집합이라는 것만 말하고, 원소를 더 줄일 수 없다고 말하지 않습니다.
:::

## 확인 질문

:::check[$\Gamma$가 유한생성이 아니면 $D$에 대하여 무엇을 알 수 있는가?]
$D$는 콤팩트가 아니고 $\mathcal{S}$는 무한집합입니다. $\mathcal{S}$가 유한집합이면 (1)에 의해 $\Gamma$가 유한한 생성 집합을 갖고, $D$가 콤팩트이면 (2)에 의해 $\mathcal{S}$가 유한집합입니다.
:::

:::check[(1)의 증명에서 $X \cup Y = \mathfrak{H}$와 $X$, $Y$가 닫힌집합이라는 것을 각각 어디에서 얻었는가?]
디리클레 영역을 옮긴 것들이 $\mathfrak{H}$를 덮는다는 것(그 항목의 (5))과, 콤팩트 집합마다 유한 개만 만나서 조각을 아무렇게나 모은 합집합이 닫혀 있다는 것(그 항목의 (7))에서 얻었습니다. 뒤의 것은 $\Gamma$가 이산적으로 작용한다는 가정에서 나옵니다.
:::
