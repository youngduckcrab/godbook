---
title: 몫공간의 연결성, 경로연결성, 콤팩트성
title_en: Connectedness, Path-Connectedness and Compactness of Quotient Spaces
aliases: [몫공간은 연결이다, 연결공간의 몫공간, 콤팩트 공간의 몫공간, quotient of a connected space, quotient of a compact space]
kind: proposition
field: topology
msc: ["54B15", "54D05", "54D30"]
level: undergrad
summary: 연속인 전사, 특히 몫사상은 연결성, 경로연결성, 콤팩트성을 정의역에서 공역으로 옮긴다. 거꾸로는 성립하지 않을 수 있고, 하우스도르프 성질은 어느 쪽으로도 옮겨 가지 않을 수 있다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, equivalence-relation, operation-on-equivalence-classes, topological-space, topology-examples, continuous-map, connected-space, continuous-image-of-connected, connected-subsets-of-reals, path-connected-space, continuous-image-of-path-connected, path-connected-subsets-of-reals, compact-space, continuous-image-of-compact, standard-topology-on-reals, lower-limit-topology, hausdorff-space, metric-space-is-hausdorff, quotient-topology, quotient-map, non-hausdorff-quotients]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Compactness 절의 Corollary compact-quotient 와 증명, content/compactness.tex:71–77; Connectedness 절의 Theorem images-of-connected, content/connectedness.tex:79–85"
    checked: original
    note: "(1)의 콤팩트 부분은 출처의 Corollary compact-quotient(71–74: 몫사상 p : X → Y 에서 X 가 콤팩트이면 Y 도 콤팩트)와 같은 진술이고, 출처의 증명(75–77)도 몫사상이 연속인 전사라는 것으로 Theorem funcs-compact 를 쓰는 같은 길이다. 출처는 이 따름정리를 몫사상에 대해 적고, 이 항목은 연속인 전사에 대해 적는다. (1)의 연결 부분은 출처의 Theorem images-of-connected(79–85: 연속함수 f 에서 X 가 연결이면 f(X) 도 연결)를 전사에 쓴 것이다. 출처 compactness.tex:219 와 250 은 다각형과 닫힌 단위 공의 몫공간이 콤팩트라는 것을 이 따름정리로 얻는다. 예시 '닫힌구간의 두 끝을 붙인 몫공간'은 출처의 예 bag-closing-example(content/homeomorphisms.tex:174–183)이 [−1, 1] 의 두 끝점 {−1, 1} 을 모으는 것과 같은 발상이다. (3)의 ℝ_l 은 출처의 예 lower-limit-topology(content/topological-spaces.tex:166–173)의 공간이다. (4)의 두 점 밀착공간이 하우스도르프가 아니라는 것은 출처의 예(content/topological-spaces.tex:668–670: 점이 둘 이상인 밀착공간은 T₀ 도 T₁ 도 T₂ 도 아니다)와 같은 결론이다."
  - ref: stacks-project-topology
    loc: "Connected components 절, Lemma 0376, topology.tex:638–655"
    checked: original
    note: "출처의 Lemma 0376 은 연속사상 f 에서 E ⊂ X 가 연결 부분집합이면 f(E) 도 연결이라고 진술한다. 출처는 공집합을 연결로 보지 않는다(Definition 004S 뒤 문장 'The empty space is not connected', topology.tex:636). 이 사이트에서는 공집합도 연결공간이므로, (1)의 연결 부분은 X = ∅ 일 때에도 성립한다(그때 Y = ∅)."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(ℝ/ℚ 가 밀착위상인 까닭 — 공집합이 아닌 열린 U 에 U + ℚ = ℝ, 하우스도르프 판정에 열린 사상 가정이 쓰이는 곳, 공집합의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간은 [[topological-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 연결공간은 [[connected-space|연결공간]]의 것이고, 경로연결 공간은 [[path-connected-space|경로연결 공간]]의 것이며, 콤팩트 공간은 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. 하우스도르프 공간은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 것이고, 몫사상은 [[quotient-map|몫사상]]의 것이며, 표준 몫사상과 몫공간은 [[quotient-topology|몫위상]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이다.

1. (연속인 전사가 옮기는 성질) $q : X \to Y$가 연속인 전사라 하자.
   - (i) $X$가 연결공간이면 $Y$는 연결공간이다.
   - (ii) $X$가 경로연결 공간이면 $Y$는 경로연결 공간이다.
   - (iii) $X$가 콤팩트이면 $Y$는 콤팩트이다.
2. (몫사상과 몫공간) 몫사상 $q : X \to Y$는 연속인 전사이므로 (1)의 셋이 성립한다. 특히 $\sim$이 $X$ 위의 동치관계이면, $X$가 연결공간(경로연결 공간, 콤팩트 공간)일 때 몫공간 $X/{\sim}$도 연결공간(경로연결 공간, 콤팩트 공간)이다.
3. (거꾸로는 성립하지 않을 수 있다) $\mathbb{R}_l$([[lower-limit-topology]])의 모든 점을 한 류로 모은 몫공간 $\mathbb{R}_l/{\sim}$, 곧 $\sim = \mathbb{R} \times \mathbb{R}$인 몫공간은 연결공간이고 경로연결 공간이며 콤팩트이지만, $\mathbb{R}_l$은 연결공간도, 경로연결 공간도, 콤팩트 공간도 아니다.
4. (하우스도르프 성질) 하우스도르프 공간의 몫공간은 하우스도르프 공간이 아닐 수 있다. 예컨대 보통 위상의 $\mathbb{R}$은 하우스도르프 공간이지만 [[non-hausdorff-quotients|하우스도르프가 아닌 몫공간의 예]]의 (1)의 몫공간은 하우스도르프 공간이 아니다. 거꾸로 하우스도르프 공간이 아닌 공간의 몫공간이 하우스도르프 공간일 수 있다. 예컨대 서로 다른 두 점 $a$, $b$의 집합 $\{a, b\}$에 밀착위상을 준 공간은 하우스도르프 공간이 아니지만, 그 모든 점을 한 류로 모은 몫공간은 하우스도르프 공간이다.
:::

:::english
Topological spaces and continuity are as in the corresponding entries. Connected spaces, path-connected spaces and compact spaces are as in the entries on connected spaces, path-connected spaces and open covers and compact spaces. Hausdorff spaces are as in the entry on $T_1$ and Hausdorff spaces, quotient maps are as in the entry on quotient maps, and canonical quotient maps and quotient spaces are as in the entry on quotient topologies. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces.

1. (Properties carried by continuous surjections) Let $q : X \to Y$ be a continuous surjection.
   - (i) If $X$ is connected, then $Y$ is connected.
   - (ii) If $X$ is path-connected, then $Y$ is path-connected.
   - (iii) If $X$ is compact, then $Y$ is compact.
2. (Quotient maps and quotient spaces) A quotient map $q : X \to Y$ is a continuous surjection, so the three statements of (1) hold. In particular, if $\sim$ is an equivalence relation on $X$ and $X$ is connected (path-connected, compact), then the quotient space $X/{\sim}$ is connected (path-connected, compact).
3. (The converses may fail) The quotient space $\mathbb{R}_l/{\sim}$ obtained by putting all points of $\mathbb{R}_l$ into one class, that is, with $\sim = \mathbb{R} \times \mathbb{R}$, is connected, path-connected and compact, while $\mathbb{R}_l$ is neither connected nor path-connected nor compact.
4. (The Hausdorff property) A quotient space of a Hausdorff space need not be Hausdorff. For example, $\mathbb{R}$ with the standard topology is Hausdorff, but the quotient space of (1) in the entry on examples of non-Hausdorff quotient spaces is not. Conversely, a quotient space of a non-Hausdorff space can be Hausdorff. For example, the set $\{a, b\}$ of two distinct points with the indiscrete topology is not Hausdorff, but the quotient space obtained by putting all its points into one class is Hausdorff.
:::

## 직관

몫공간은 원래 공간의 점들을 붙여 만든 공간이고, 표준 몫사상은 연속인 전사입니다. 연결성, 경로연결성, 콤팩트성은 모두 연속인 전사의 공역으로 옮겨 가므로 몫공간도 그 성질을 갖습니다. 점을 붙이는 일은 떨어진 조각을 하나로 합칠 수는 있어도, 한 덩어리를 둘로 떼어 놓지는 못한다는 그림과 맞습니다.

거꾸로 몫공간이 연결이라고 원래 공간이 연결인 것은 아닙니다. 공집합이 아닌 공간의 모든 점을 한 류로 모으면 어떤 공간에서 출발하든 몫공간은 한 점이고, 한 점 공간은 연결이고 경로연결이며 콤팩트입니다((3)). 원래 공간의 연결성을 몫공간에서 되찾으려면 섬유에 조건을 두어야 합니다.

하우스도르프 성질은 이와 다릅니다. 점을 붙이면 서로 떨어져 있던 점들이 너무 가까워져 가를 수 없게 되기도 하고([[non-hausdorff-quotients|하우스도르프가 아닌 몫공간의 예]]), 가를 수 없던 점들이 한 점이 되어 가를 필요가 없어지기도 합니다((4)).

## 증명

:::idea
(1)은 연결 상, 경로연결 상, 콤팩트 상에 관한 세 항목의 진술에 전사를 넣은 것이다. (3)과 (4)는 원소가 하나인 몫공간을 쓴다.
:::

:::hint
(1)의 (i): [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)은 $q(X)$가 $Y$의 연결 부분집합이라고 말합니다. $q$가 전사이면 $q(X)$는 무엇입니까?
:::

:::proof
**(1).** $q$가 전사이므로 $q(X) = Y$이다. (i) [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 $q(X) = Y$는 $Y$의 연결 부분집합이고, [[connected-space|연결공간]]의 (3)의 마지막 문장에 의해 $Y$는 연결공간이다. (ii) [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)의 마지막 문장에 의해 $Y$는 경로연결 공간이다. (iii) [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)의 마지막 문장에 의해 $Y$는 콤팩트이다.

**(2).** [[quotient-map|몫사상]]의 정의에 의해 몫사상은 전사이고, 같은 항목의 (2)의 (i)에 의해 연속이므로 (1)을 쓸 수 있다. 동치관계 $\sim$의 표준 몫사상 $q : X \to X/{\sim}$는 같은 항목의 (3)에 의해 몫공간으로 가는 몫사상이다.

**(3).** [[lower-limit-topology|아래끝 위상]]의 정의에 의해 $\mathbb{R}_l$의 점의 집합은 $\mathbb{R}$이고, $0 \in \mathbb{R}$이므로 $\mathbb{R} \ne \emptyset$이다. $\sim = \mathbb{R} \times \mathbb{R}$은 동치관계이고, [[quotient-topology|몫위상]]의 (6)의 (ii)에 의해 $\mathbb{R}_l/{\sim} = \{\mathbb{R}\}$이며 몫위상은 $\{\emptyset, \{\mathbb{R}\}\}$이다. 이 몫공간에는 서로 다른 두 점이 없으므로 [[connected-space|연결공간]]의 (5)의 (i)에 의해 연결공간이고, [[path-connected-space|경로연결 공간]]의 (4)의 (i)에 의해 경로연결 공간이다. 몫위상 $\{\emptyset, \{\mathbb{R}\}\}$은 [[topology-examples]]의 (2)의 밀착위상이므로 [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (iii)에 의해 몫공간은 콤팩트이다.

한편 [[connected-space|연결공간]]의 (5)의 (iv)에 의해 $\mathbb{R}_l$은 연결공간이 아니다. $\mathbb{R}_l$이 경로연결 공간이라면 [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결공간이 되므로, $\mathbb{R}_l$은 경로연결 공간도 아니다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (vii)에 의해 $\mathbb{R}_l$은 콤팩트가 아니다.

**(4).** [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)에 의해 보통 위상의 $\mathbb{R}$은 하우스도르프 공간이고, [[non-hausdorff-quotients|하우스도르프가 아닌 몫공간의 예]]의 (1)의 (iii)에 의해 그 몫공간 $\mathbb{R}/{\sim}$는 하우스도르프 공간이 아니다. $a \ne b$이면 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (4)에 의해 밀착위상을 준 $\{a, b\}$는 하우스도르프 공간이 아니다. $\{a, b\} \ne \emptyset$이므로 [[quotient-topology|몫위상]]의 (6)의 (ii)에 의해 모든 점을 한 류로 모은 몫공간은 원소가 $\{a, b\}$ 하나인 집합 $\{\{a, b\}\}$이고, 이 공간에는 서로 다른 두 점이 없으므로 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (3)에 의해 하우스도르프 공간이다.
:::

## 예시와 반례

:::example[닫힌구간의 두 끝을 붙인 몫공간]
$[0, 1]$에서 두 끝점의 집합 $\{0, 1\}$을 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 관계로 한 점으로 모은 몫공간을 봅니다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, 1]$은 연결이고, [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 경로연결이며, [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 콤팩트입니다. (2)에 의해 이 몫공간은 연결공간이고 경로연결 공간이며 콤팩트입니다. 이 셋을 알기 위해 몫공간이 무엇과 위상동형인지 알 필요는 없습니다.
:::

:::example[유리수 차이로 붙인 몫공간은 콤팩트이다]
[[non-hausdorff-quotients|하우스도르프가 아닌 몫공간의 예]]의 (1)의 몫공간 $\mathbb{R}/{\sim}$를 봅니다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (3)에 의해 $\mathbb{R}$은 연결공간이고, [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $\mathbb{R}$은 경로연결이므로, (2)에 의해 몫공간은 연결공간이고 경로연결 공간입니다. 또 그 항목의 (1)의 (ii)에 의해 몫공간의 위상은 밀착위상이므로 [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (iii)에 의해 콤팩트입니다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (vi)에 의해 $\mathbb{R}$은 콤팩트가 아니므로, 이것은 (3)과 다른 몫공간에서 (1)의 (iii)의 거꾸로가 깨지는 예입니다.
:::

:::counterexample[전사가 아닌 연속함수]
(1)에서 전사라는 가정은 뺄 수 없습니다. $X = \{0\}$이고 $Y = \{0, 1\}$에 이산위상을 주면, $q(0) = 0$으로 정한 $q : X \to Y$는 [[continuous-map|위상공간 사이의 연속함수]]의 정의에 의해 연속입니다($Y$의 모든 부분집합의 역상은 $\emptyset$이나 $X$입니다). $X$는 한 점 공간이므로 [[connected-space|연결공간]]의 (5)의 (i)에 의해 연결이지만, $Y$는 같은 항목의 (5)의 (iii)에 의해 연결공간이 아닙니다. $q$가 옮기는 것은 상 $q(X) = \{0\}$의 연결성입니다.
:::

## 확인 질문

:::check[이산위상을 준 $X$의 몫공간이 연결공간이면 그 몫공간에는 점이 몇 개 있을 수 있는가?]
많아야 하나입니다. [[quotient-topology|몫위상]]의 (7)에 의해 이산위상을 준 공간의 몫위상은 이산위상이고, [[connected-space|연결공간]]의 (5)의 (iii)에 의해 이산위상을 준 공간이 연결이면 서로 다른 두 점이 없습니다. $X = \emptyset$이면 몫공간은 $\emptyset$이고, $X \ne \emptyset$이고 모든 점을 한 류로 모으면 한 점입니다.
:::

:::check[콤팩트 공간의 몫공간은 늘 하우스도르프 공간인가?]
아닙니다. [[non-hausdorff-quotients|하우스도르프가 아닌 몫공간의 예]]의 (3)의 몫공간은 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 콤팩트인 $[0, 1]$의 몫공간이고, (2)에 의해 콤팩트이지만 $T_1$ 공간이 아니며, [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (1)에 의해 하우스도르프 공간도 아닙니다.
:::
