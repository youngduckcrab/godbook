---
title: 위상다양체
title_en: Topological Manifolds
aliases: [위상다양체, 국소 유클리드 공간, 닫힌 다양체, 차트의 공, topological manifold, locally Euclidean space, closed manifold]
kind: definition
field: algebraic-topology
msc: ["57N65", "57N99"]
level: grad
summary: 모든 점이 ℝⁿ 과 위상동형인 근방을 갖는 하우스도르프 공간을 위상다양체라 한다. 가산 기저를 갖는다는 가정은 두지 않는다. 한 점 둘레의 호몰로지로 차원이 하나로 정해짐을 보이고, 콤팩트 집합을 차트에 드는 콤팩트 집합 유한 개로 나눈다. 열린 부분집합, 곱, 연결 성분, 피복 공간이 다시 위상다양체임을 증명하고 구면과 실사영공간을 예로 든다.
requires: [euclidean-metric-on-rn, compact-space, hausdorff-space, homeomorphism, interior-and-closure, relative-singular-homology, singular-homology-of-balls-and-spheres, module, product-topology, locally-path-connected-space, connected-component, path-component, covering-map, unit-sphere-in-rn, orbit-space-examples, continuity-of-maps-into-rn, heine-borel-in-rn, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, excision-theorem, hausdorff-subspace-and-product, rn-identifications-and-concatenation, closed-subset-of-compact, path-components-equal-components, metric-space-is-hausdorff, sphere-is-simply-connected, product-of-compact-spaces]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "30 Surfaces and nondegenerate symmetric bilinear forms, Definition 30.1, p. 86; 35절(Finish off the proof of Ȟ^p excision, topological manifolds, fundamental classes), Definition 35.1, Example 35.2, p. 104, Warning 35.3, pp. 104–105, Definition 35.4, p. 105"
    checked: original
    note: "정의와 공집합이 모든 n 에서 n차원이라는 것은 출처의 것이다. 출처는 정의 뒤에 가산 기저와 좋은 덮개가 있다는 가정을 더하고 이 가정을 강의 내내 쓴다. 이 항목은 두 가정을 두지 않는다. (2)의 계산은 Definition 35.4 의 설명에 있다. (1), (3)–(6)의 증명은 정의에서 직접 썼다. 출처는 구면을 예로 들기만 하므로 (7)의 차트도 직접 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$은 정수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을 준다. 콤팩트는 [[compact-space|콤팩트 공간]]의 것, 하우스도르프는 [[hausdorff-space|하우스도르프 공간]]의 것, 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다. 내부 $\operatorname{Int}$는 [[interior-and-closure|내부와 폐포]]의 것이고, 쌍의 호몰로지 $H_p(X, A; R)$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. $\mathbb{B}^n$은 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 닫힌 단위공이고 $\mathring{\mathbb{B}}^n = \{y \in \mathbb{R}^n : \lVert y \rVert < 1\}$이다. 부분집합에는 부분공간 위상을 준다.

**국소 유클리드 공간.** 위상공간 $M$의 모든 점 $x$에 대하여 $x \in U$인 열린집합 $U$와 위상동형사상 $\varphi : U \to \mathbb{R}^n$이 있으면, $M$을 **$n$차원 국소 유클리드 공간**이라 한다. 이런 순서쌍 $(U, \varphi)$를 $M$의 **차트**(chart)라 한다.

**위상다양체.** 하우스도르프 공간인 $n$차원 국소 유클리드 공간을 **$n$차원 위상다양체**(topological manifold)라 한다. 공집합은 모든 $n$에서 $n$차원 위상다양체이다. 콤팩트인 위상다양체를 **닫힌 다양체**(closed manifold)라 한다. 가산 기저를 갖는다는 가정은 두지 않는다.

다음이 성립한다. $M$은 $n$차원 위상다양체이고 $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다.

1. (차트의 공) $W$가 $M$의 열린집합이고 $x \in W$이면, $U \subseteq W$이고 $\varphi(x) = 0$인 차트 $(U, \varphi)$가 있다. $(U, \varphi)$가 $M$의 차트이면 $\varphi^{-1}(\mathbb{B}^n)$은 콤팩트이고 $M$의 닫힌집합이며, $\varphi^{-1}(\mathring{\mathbb{B}}^n)$은 $M$의 열린집합이다. $\varphi^{-1}(\mathbb{B}^n)$을 이 **차트의 공**이라 한다.
2. (한 점 둘레의 호몰로지) $x \in M$이면 $p = n$일 때 $H_p(M, M - \{x\}; R) \cong R$이고, $p \ne n$이면 영가군이다. 따라서 공집합이 아닌 공간이 $n$차원 위상다양체이면서 $m$차원 위상다양체이면 $m = n$이다.
3. (열린 부분집합과 곱) $M$의 열린집합은 $n$차원 위상다양체이다. $N$이 $m$차원 위상다양체이면 [[product-topology|곱공간]] $M \times N$은 $(n + m)$차원 위상다양체이다.
4. (콤팩트 집합) $K$가 $M$의 콤팩트 부분집합이고 $W$가 $K \subseteq W$인 열린집합이라 하자.
   - (i) (나누기) 정수 $r \ge 0$과, $U_i \subseteq W$인 차트 $(U_i, \varphi_i)$와 콤팩트 집합 $K_i \subseteq U_i$($1 \le i \le r$)로서 $K = K_1 \cup \cdots \cup K_r$인 것이 있다.
   - (ii) (콤팩트 근방) $K \subseteq \operatorname{Int} L$이고 $L \subseteq W$인 콤팩트 집합 $L$이 있다.
5. (연결 성분) $M$은 [[locally-path-connected-space|국소 경로연결 공간]]이다. 따라서 $M$의 [[connected-component|연결 성분]]은 [[path-component|경로 성분]]과 같고 열린집합이면서 닫힌집합이며, $M$이 연결인 것은 정확히 경로연결일 때이다. $M$이 콤팩트이면 연결 성분은 유한 개이고 각각 닫힌 다양체이다.
6. (피복 공간) $p : E \to B$가 [[covering-map|피복 사상]]이라 하자.
   - (i) $B$가 $n$차원 위상다양체이면 $E$도 그렇다.
   - (ii) $E$가 $n$차원 위상다양체이고 $B$가 하우스도르프 공간이면 $B$도 $n$차원 위상다양체이다.
7. (예) $\mathbb{R}^n$은 $n$차원 위상다양체이다. $\mathbb{S}^n$([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]])과 [[orbit-space-examples|실사영공간]] $\mathbb{R}\mathrm{P}^n$은 연결인 $n$차원 닫힌 다양체이고, $\mathbb{S}^n \times \mathbb{S}^m$($m \ge 1$)은 $(n + m)$차원 닫힌 다양체이다.
:::

:::english
Let $n \ge 1$ be an integer and give $\mathbb{R}^n$ the topology of the Euclidean metric. Compactness, the Hausdorff property, homeomorphisms and $\simeq$ are as usual. $\operatorname{Int}$ is the interior, and $H_p(X, A; R)$ is the singular homology of a pair. $\mathbb{B}^n$ is the closed unit ball and $\mathring{\mathbb{B}}^n = \{y \in \mathbb{R}^n : \lVert y \rVert < 1\}$. Subsets carry the subspace topology.

**Locally Euclidean spaces.** If for every point $x$ of a topological space $M$ there are an open set $U$ with $x \in U$ and a homeomorphism $\varphi : U \to \mathbb{R}^n$, then $M$ is **locally Euclidean of dimension $n$**. Such a pair $(U, \varphi)$ is a **chart** of $M$.

**Topological manifolds.** A Hausdorff space that is locally Euclidean of dimension $n$ is an **$n$-dimensional topological manifold**. The empty set is an $n$-dimensional topological manifold for every $n$. A compact topological manifold is a **closed manifold**. We do not assume a countable basis.

The following hold. Here $M$ is an $n$-dimensional topological manifold and $R$ is a commutative ring with identity.

1. (Chart balls) If $W$ is open in $M$ and $x \in W$, there is a chart $(U, \varphi)$ with $U \subseteq W$ and $\varphi(x) = 0$. If $(U, \varphi)$ is a chart of $M$, then $\varphi^{-1}(\mathbb{B}^n)$ is compact and closed in $M$, and $\varphi^{-1}(\mathring{\mathbb{B}}^n)$ is open in $M$. We call $\varphi^{-1}(\mathbb{B}^n)$ the **ball** of this chart.
2. (Homology near a point) If $x \in M$, then $H_p(M, M - \{x\}; R) \cong R$ for $p = n$, and it is zero for $p \ne n$. Hence if a nonempty space is both an $n$-dimensional and an $m$-dimensional topological manifold, then $m = n$.
3. (Open subsets and products) An open subset of $M$ is an $n$-dimensional topological manifold. If $N$ is an $m$-dimensional topological manifold, then the product space $M \times N$ is an $(n + m)$-dimensional topological manifold.
4. (Compact sets) Let $K$ be a compact subset of $M$ and $W$ an open set with $K \subseteq W$.
   - (i) (Decomposition) There are an integer $r \ge 0$, charts $(U_i, \varphi_i)$ with $U_i \subseteq W$, and compact sets $K_i \subseteq U_i$ ($1 \le i \le r$) such that $K = K_1 \cup \cdots \cup K_r$.
   - (ii) (Compact neighbourhoods) There is a compact set $L$ with $K \subseteq \operatorname{Int} L$ and $L \subseteq W$.
5. (Components) $M$ is locally path-connected. Hence the connected components of $M$ are its path components and are both open and closed, and $M$ is connected exactly when it is path-connected. If $M$ is compact, it has finitely many components, and each is a closed manifold.
6. (Covering spaces) Let $p : E \to B$ be a covering map.
   - (i) If $B$ is an $n$-dimensional topological manifold, so is $E$.
   - (ii) If $E$ is an $n$-dimensional topological manifold and $B$ is a Hausdorff space, then $B$ is an $n$-dimensional topological manifold.
7. (Examples) $\mathbb{R}^n$ is an $n$-dimensional topological manifold. The sphere $\mathbb{S}^n$ and the real projective space $\mathbb{R}\mathrm{P}^n$ are connected closed manifolds of dimension $n$, and $\mathbb{S}^n \times \mathbb{S}^m$ ($m \ge 1$) is a closed manifold of dimension $n + m$.
:::

## 직관

위상다양체는 어느 점에서 보아도 가까이에서는 $\mathbb{R}^n$인 공간입니다. 매끄러움은 묻지 않습니다. 두 차트가 겹치는 곳에서 좌표를 바꾸는 함수가 연속이라는 것은 저절로 성립하고, 그 밖의 조건은 없습니다.

두 조건은 하는 일이 다릅니다. (2)의 계산에는 한 점의 근방이 $\mathbb{R}^n$이라는 것과 한 점 집합이 닫혀 있다는 것만 쓰입니다. 하우스도르프라는 가정은 차트의 공이 $M$ 전체에서 닫혀 있다고 말할 때 쓰입니다. 공은 콤팩트이고, 하우스도르프 공간에서는 콤팩트 집합이 닫혀 있기 때문입니다. 이것이 있어야 공의 여집합이 열린집합이 되고, 공 하나의 둘레를 $M$ 전체에서 재는 일과 차트 안에서 재는 일이 같아집니다.

가산 기저가 있다는 가정은 여러 책에서 정의에 들어갑니다. 이 강의는 콤팩트 집합의 둘레만 보므로 (4)가 있으면 충분합니다. 콤팩트 집합은 언제나 차트 유한 개로 덮이고, $M$ 전체가 가산 개의 차트로 덮이는지는 묻지 않습니다.

매끄러운 다양체를 다루는 강의의 추상 다양체는 하우스도르프 공간에 매끄럽게 이어지는 차트의 모임을 함께 준 것이고, 차트 가산 개로 덮인다는 조건도 있습니다. 차원이 $1$ 이상이면 그 구조를 잊은 공간은 여기의 위상다양체입니다. 거꾸로 위상다양체에는 그런 구조를 미리 주지 않습니다. 그래서 이 강의에서는 늘 "위상다양체"라고 씁니다. 닫힌 다양체라는 말의 "닫힌"은 콤팩트하다는 뜻이고, 어떤 공간의 닫힌집합이라는 뜻이 아닙니다.

## 성질의 증명

:::proof
$\mathbb{R}^n$의 열린 공을 $B(a, s) = \{y : \lVert y - a \rVert < s\}$로 쓴다.

**(1).** $x$를 품는 차트 $(U', \varphi')$을 잡고 $a = \varphi'(x)$라 하자. $\varphi'(U' \cap W)$는 $a$를 품는 $\mathbb{R}^n$의 열린집합이므로 $B(a, s) \subseteq \varphi'(U' \cap W)$인 $s > 0$이 있다.
$$
\begin{aligned}
&h : B(a, s) \to \mathbb{R}^n, \\
&h(y) = \frac{y - a}{s - \lVert y - a \rVert}
\end{aligned}
$$
는 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]), $z$에서의 값이 $a + \frac{s}{1 + \lVert z \rVert}z$인 연속함수가 그 역함수이다. 실제로 $y = a + \frac{s}{1 + \lVert z \rVert}z$이면 $\lVert y - a \rVert = \frac{s\lVert z \rVert}{1 + \lVert z \rVert} < s$이고 $s - \lVert y - a \rVert = \frac{s}{1 + \lVert z \rVert}$이므로 $h(y) = z$이다. $h(y) = z$에서 거꾸로 풀면 $\lVert y - a \rVert = \frac{s\lVert z \rVert}{1 + \lVert z \rVert}$이고 같은 식이 나온다. $U = \varphi'^{-1}(B(a, s))$, $\varphi = h \circ \varphi'|_U$로 두면 $(U, \varphi)$는 차트이고 $U \subseteq W$, $\varphi(x) = h(a) = 0$이다.

$(U, \varphi)$가 차트라 하자. $\mathbb{B}^n$은 콤팩트이고([[heine-borel-in-rn|하이네–보렐 정리]]의 (3)) $\varphi^{-1} : \mathbb{R}^n \to U \subseteq M$은 연속이므로 $\varphi^{-1}(\mathbb{B}^n)$은 $M$의 콤팩트 부분집합이다([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)). $M$은 하우스도르프 공간이므로 이것은 닫힌집합이다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)). $\varphi^{-1}(\mathring{\mathbb{B}}^n)$은 $U$에서 열려 있고 $U$가 $M$의 열린집합이므로 $M$의 열린집합이다.

**(2).** (1)에 의해 $\varphi(x) = 0$인 차트 $(U, \varphi)$가 있다. 하우스도르프 공간에서 한 점 집합은 닫혀 있으므로 [[excision-theorem|절제 정리]]의 (4)에 의해
$$
\begin{aligned}
&H_p(M, M - \{x\}; R) \\
&\cong H_p(U, U - \{x\}; R) \\
&\cong H_p(\mathbb{R}^n, \mathbb{R}^n - \{0\}; R)
\end{aligned}
$$
이다. 둘째 동형은 $\varphi_*$이다. 공과 구면의 특이 호몰로지의 (2)와 (3)이 첫 문장을 준다. 공집합이 아닌 공간이 $n$차원이면서 $m$차원이고 $m \ne n$이라 하자. 한 점 $x$에서 $R = \mathbb{Z}$로 두고 $p = n$의 가군을 보면, $n$차원이라는 것에서는 $\mathbb{Z}$와 동형이고 $m$차원이라는 것에서는 영가군이므로 모순이다.

**(3).** $W$가 $M$의 열린집합이면 $W$는 하우스도르프 공간이고([[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱]]의 (1)), (1)의 차트가 $W$의 모든 점에 있다. $(x, y) \in M \times N$이고 $(U, \varphi)$와 $(V, \psi)$가 $x$와 $y$를 품는 차트이면 $U \times V$는 $(x, y)$를 품는 열린집합이고 $(u, v)$를 $(\varphi(u), \psi(v))$로 보내는 함수는 $U \times V$에서 $\mathbb{R}^n \times \mathbb{R}^m$으로의 위상동형사상이다. $\mathbb{R}^n \times \mathbb{R}^m \simeq \mathbb{R}^{n+m}$이고([[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (v)), 하우스도르프 공간의 곱은 하우스도르프 공간이다(하우스도르프 공간의 부분공간과 곱의 (2)).

**(4).** $U \subseteq W$인 차트 $(U, \varphi)$ 전체에서 얻는 열린집합 $\varphi^{-1}(\mathring{\mathbb{B}}^n)$의 족을 $\mathcal{O}$라 하자. (1)에 의해 $\mathcal{O}$는 $K$를 덮는다. $K$는 콤팩트이므로 $\mathcal{O}$의 원소 유한 개 $O_1, \dots, O_r$가 $K$를 덮는다($K = \emptyset$이면 $r = 0$). 이 유한 개마다 $O_i = \varphi_i^{-1}(\mathring{\mathbb{B}}^n)$인 차트 $(U_i, \varphi_i)$를 하나씩 잡고 $D_i = \varphi_i^{-1}(\mathbb{B}^n)$으로 둔다.

(i) $K_i = K \cap D_i$로 두자. $D_i$는 닫힌집합이므로 $K_i$는 콤팩트이고([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)) $K_i \subseteq U_i$이며, $O_i \subseteq D_i$이므로 $K$는 이들의 합집합이다.

(ii) $L = D_1 \cup \cdots \cup D_r$로 두자. 콤팩트 집합 유한 개의 합집합이므로 콤팩트이고(콤팩트 공간의 (6)), $L \subseteq W$이며, $K \subseteq O_1 \cup \cdots \cup O_r \subseteq \operatorname{Int} L$이다.

**(5).** $x \in W$이고 $W$가 열린집합이면 (1)의 $U$는 $x$를 품고 $W$에 드는 열린집합이며 $\mathbb{R}^n$과 위상동형이므로 경로연결이다. 그러므로 $M$은 국소 경로연결 공간이다. [[path-components-equal-components|경로 성분과 연결 성분이 같은 공간]]의 (1)과 (2), 국소 경로연결 공간의 (1)이 둘째 문장을 준다. 경로연결이면 성분이 하나 이하이므로 연결이다. $M$이 콤팩트이면 서로소인 열린집합인 성분들이 $M$을 덮으므로 그 가운데 유한 개가 $M$을 덮고, 성분은 공집합이 아니고 서로소이므로 성분은 그 유한 개뿐이다. 성분은 닫힌집합이므로 콤팩트이고, 열린집합이므로 (3)에 의해 $n$차원 위상다양체이다.

**(6).** (i) $e \in E$, $b = p(e)$라 하자. $b$를 품고 고르게 덮인 열린집합 $V$와 $e$를 품는 $V$ 위의 판 $S$가 있다. (1)에 의해 $b \in U \subseteq V$인 $B$의 차트 $(U, \varphi)$가 있다. $S' = (p|_S)^{-1}(U)$는 $S$에서 열려 있으므로 $E$의 열린집합이고, $\varphi \circ p|_{S'} : S' \to \mathbb{R}^n$은 위상동형사상이다.

$e \ne e'$이 $E$의 점이라 하자. $p(e) \ne p(e')$이면 $B$에서 두 점을 가르는 서로소인 열린집합의 역상이 $e$와 $e'$을 가른다. $p(e) = p(e')$이면 이 점을 품고 고르게 덮인 열린집합 $V$와 그 위의 판의 족을 잡는다. $e$와 $e'$을 품는 판은 하나씩 있다. 두 판이 같으면 $p$가 그 판에서 단사이므로 $e = e'$이 되어 모순이다. 그러므로 두 판은 서로 다르고, 서로소인 열린집합이다. 따라서 $E$는 하우스도르프 공간이다.

(ii) $b \in B$라 하자. $p$는 전사이므로 $p(e) = b$인 $e$가 있고, $b$를 품고 고르게 덮인 열린집합 $V$와 $e$를 품는 판 $S$가 있다. $S$는 $E$의 열린집합이므로 (1)에 의해 $e \in U \subseteq S$인 $E$의 차트 $(U, \varphi)$가 있다. $p|_S : S \to V$는 위상동형사상이므로 $p(U)$는 $V$에서, 따라서 $B$에서 열려 있고 $\varphi \circ (p|_U)^{-1} : p(U) \to \mathbb{R}^n$은 위상동형사상이다.

**(7).** $\mathbb{R}^n$에서는 $(\mathbb{R}^n, \text{항등함수})$가 차트이고, 거리공간은 하우스도르프 공간이다([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)). 같은 까닭으로 $\mathbb{S}^n$도 하우스도르프 공간이다. $1 \le i \le n + 1$과 $s \in \{1, -1\}$마다
$$
U_{i,s} = \{x \in \mathbb{S}^n : s x_i > 0\}
$$
은 열린집합이고, 이들은 $\mathbb{S}^n$을 덮는다. $i$번째 좌표를 지우는 함수는 $U_{i,s}$에서 $\mathring{\mathbb{B}}^n$으로 가는 위상동형사상이다. 그 역은 $y$의 $i$번째 자리에 $s\sqrt{1 - \lVert y \rVert^2}$을 끼워 넣는 연속함수이다. (1)의 증명에서 $a = 0$, $s = 1$로 둔 $h$에 의해 $\mathring{\mathbb{B}}^n \simeq \mathbb{R}^n$이므로 $\mathbb{S}^n$은 $n$차원 위상다양체이다. $\mathbb{S}^n$은 콤팩트이고(단위구면의 (1)), $n \ge 1$이므로 경로연결이며([[sphere-is-simply-connected|구면의 단일연결]]의 (1)) (5)에 의해 연결이다.

$\mathbb{R}\mathrm{P}^n$은 콤팩트하고 경로연결인 하우스도르프 공간이고 표준 몫사상 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 피복 사상이므로(실사영공간의 항목의 (3)) (6)의 (ii)에 의해 $n$차원 닫힌 다양체이다. $\mathbb{S}^n \times \mathbb{S}^m$은 (3)에 의해 위상다양체이고, 콤팩트 공간의 곱이므로 콤팩트이다([[product-of-compact-spaces|콤팩트 공간의 곱]]).
:::

## 예시와 반례

:::example[가산 기저가 없는 위상다양체]
$S$가 실수 전체의 집합이고 보통 위상이 아니라 이산위상을 준다고 합시다. 곱공간 $S \times \mathbb{R}$은 $1$차원 위상다양체입니다. $\{s\} \times \mathbb{R}$이 열린집합이고 $\mathbb{R}$과 위상동형이기 때문입니다. 열린집합 $\{s\} \times \mathbb{R}$은 서로소이고 비가산 개이므로 이 공간에는 가산 기저가 없습니다. 콤팩트 집합은 그 가운데 유한 개와만 만나므로 (4)에는 아무 문제가 없습니다.
:::

:::counterexample[원점이 둘인 직선]
$\omega$가 실수가 아닌 대상이고 $X = \mathbb{R} \cup \{\omega\}$라 합시다. $h_0(t) = t$로 $h_0 : \mathbb{R} \to X$를 두고, $t \ne 0$이면 $h_1(t) = t$, $h_1(0) = \omega$로 $h_1 : \mathbb{R} \to X$를 둡니다. $h_0^{-1}(W)$와 $h_1^{-1}(W)$가 모두 $\mathbb{R}$의 열린집합인 $W \subseteq X$를 열린집합으로 정하면 $h_0(\mathbb{R})$과 $h_1(\mathbb{R})$은 $\mathbb{R}$과 위상동형인 열린집합이고 $X$를 덮습니다. 그러므로 $X$는 $1$차원 국소 유클리드 공간입니다. 그러나 $0$을 품는 열린집합과 $\omega$를 품는 열린집합은 모두 $0$에 가까운 양수를 원소로 가지므로 $X$는 하우스도르프 공간이 아닙니다.

차트 $(h_0(\mathbb{R}), h_0^{-1})$의 공 $h_0([-1, 1])$은 콤팩트이지만 닫힌집합이 아닙니다. $\omega$를 품는 열린집합이 모두 이 공과 만나기 때문입니다. (1)에서 하우스도르프라는 가정을 뺄 수 없습니다.
:::

:::counterexample[십자]
$X = \{(s, t) \in \mathbb{R}^2 : st = 0\}$은 하우스도르프 공간이지만 어느 $n$에서도 위상다양체가 아닙니다. $X$의 점에 $u \in [0, 1]$을 곱해 줄이면 $X$는 원점으로 축약됩니다. $X - \{0\}$은 경로 성분이 넷이므로 [[relative-singular-homology|상대 특이 호몰로지]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
&H_1(X, X - \{0\}; \mathbb{Z}_2) \\
&\cong \tilde{H}_0(X - \{0\}; \mathbb{Z}_2) \\
&\cong \mathbb{Z}_2^3
\end{aligned}
$$
입니다. (2)에 의하면 위상다양체에서 이 가군은 $\mathbb{Z}_2$와 동형이거나 영가군이어야 합니다.
:::

## 확인 질문

:::check[끝점이 있는 반직선]
$X = [0, \infty)$는 어떤 $n$에서 $n$차원 위상다양체입니까?

---

어느 $n$에서도 아닙니다. $X$와 $X - \{0\} = (0, \infty)$는 모두 축약가능하므로 $H_p(X, X - \{0\}; \mathbb{Z})$는 모든 $p$에서 영가군입니다. 위상다양체라면 (2)에 의해 $p = n$에서 $\mathbb{Z}$와 동형이어야 합니다.
:::

:::check[피복의 아래쪽]
(6)의 (ii)에서 $B$가 하우스도르프 공간이라는 가정을 따로 둔 까닭은 무엇입니까? $E$가 하우스도르프 공간이면 저절로 따라 나옵니까?

---

따라 나오지 않습니다. 증명에서 $B$의 차트는 $E$의 차트에서 얻지만, $B$의 서로 다른 두 점을 가르는 일에는 판이 쓸모가 없습니다. 예를 들어 $E = \mathbb{R}^2 - \{0\}$에서 정수 $k$가 $(x, y)$를 $(2^kx, 2^{-k}y)$로 보내게 하면 몫사상은 피복 사상이지만, $(1, 0)$의 궤도와 $(0, 1)$의 궤도는 서로소인 열린집합으로 갈라지지 않습니다. $(1, 2^{-k})$와, 정수 $-k$가 그 점을 보내는 점 $(2^{-k}, 1)$은 같은 궤도에 들고, $k$가 크면 하나는 $(1, 0)$에, 다른 하나는 $(0, 1)$에 가깝기 때문입니다.
:::
