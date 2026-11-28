---
title: 국소 연결 공간의 몫공간
title_en: Quotients of Locally Connected Spaces
aliases: [국소 연결의 몫, 국소 경로연결의 몫, quotient of a locally connected space, quotient of a locally path-connected space]
kind: theorem
field: topology
msc: ["54B15", "54D05"]
level: undergrad
summary: 몫사상의 정의역이 국소 연결이면 공역도 국소 연결이고, 정의역이 국소 경로연결이면 공역도 국소 경로연결이다. 몫사상이라는 가정은 연속인 전단사로 바꿀 수 없고, 거꾸로 공역이 국소 연결이어도 정의역은 그렇지 않을 수 있다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, equivalence-relation, operation-on-equivalence-classes, topological-space, topology-examples, subspace-topology, continuous-map, connected-space, continuous-image-of-connected, connected-component, totally-disconnected-space, locally-connected-space, path-connected-space, continuous-image-of-path-connected, path-component, locally-path-connected-space, open-connected-sets-are-path-connected, metric-subspace-topology, quotient-topology, quotient-map, collapsing-a-subset, unit-circle-parametrization, circle-from-interval, space-of-connected-components]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "연습문제 2.9, content/exercises.tex:87; 연습문제 2.10, content/exercises.tex:88"
    checked: original
    note: "출처의 연습문제 2.9 는 몫사상 p : X → Y 에서 X 가 국소 연결이면 Y 도 국소 연결임을 보이라고 한다. 이 항목의 (1)이 같은 진술이다. 출처의 텍스트에는 이 연습문제의 풀이가 없고(연습문제 절의 첫머리 content/exercises.tex:4 는 풀이집을 요청하면 받을 수 있다고 적는다), 이 항목의 증명은 이 사이트가 쓴 것이다. 출처의 연습문제 2.10 은 국소 연결 공간의 연결 성분이 열려 있음을 보이라고 한다. 이 항목의 증명이 쓰는 locally-connected-space (1)이 그 진술을 열린집합으로 넓힌 것이다. 출처의 Lemma(content/connectedness.tex:273–278)는 국소 (경로)연결 공간의 (경로)연결 성분이 열려 있다고 진술하고, 경로 쪽만 증명하며 연결 쪽은 연습문제 2.10 으로 남긴다. (2)의 증명이 쓰는 '열린집합의 경로 성분은 열려 있다'와 같은 종류의 사실이다. 예시 '닫힌구간의 두 끝을 모은 몫공간'은 출처의 예 bag-closing-example(content/homeomorphisms.tex:174–183)이 [−1, 1] 의 두 끝점 {−1, 1} 을 모으는 것과 같은 발상이다."
  - ref: stacks-project-topology
    loc: "Connected components 절, Definition 04MD 와 Lemma 04ME, topology.tex:813–846"
    checked: original
    note: "출처의 Definition 04MD 는 모든 점이 연결인 근방의 기본계를 가질 때 국소 연결이라 하고, 출처의 근방은 열린집합이 아니어도 된다. 이 사이트의 국소 연결은 열린 근방으로 정의하고 locally-connected-space (2)의 (c)가 열리지 않은 근방의 꼴과 같다는 것을 보인다. 출처의 Lemma 04ME 는 국소 연결 공간의 열린 부분집합이 국소 연결이고 연결 성분이 열려 있다고 진술하고, 진술의 끝 문장에서 열린 부분집합의 연결 성분도 열려 있다고 적는다. 이 항목의 증명이 쓰는 locally-connected-space (1)과 (3)이 그 내용이다. 반례 '몫사상이 아닌 연속 전단사'와 반례 '공역만 국소 연결인 몫사상'의 ℚ 는 출처의 Definition 04MC 뒤 문단(791–794)이 완전 비연결이지만 이산이 아니라고 적는 ℚ ⊂ ℝ 와 같은 대상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(ℝ/ℚ 가 밀착위상인 까닭 — 공집합이 아닌 열린 U 에 U + ℚ = ℝ, 하우스도르프 판정에 열린 사상 가정이 쓰이는 곳, 공집합의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 열린집합의 국소 판정은 [[topological-space]]의 것이고, 부분공간 위상은 [[subspace-topology]]의 것이다. 국소 연결은 [[locally-connected-space|국소 연결 공간]]의 것이고, 국소 경로연결은 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 몫사상은 [[quotient-map|몫사상]]의 것이고, 표준 몫사상과 몫공간은 [[quotient-topology|몫위상]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이고 $q : X \to Y$는 몫사상이다.

1. (국소 연결) $X$가 국소 연결이면 $Y$는 국소 연결이다.
2. (국소 경로연결) $X$가 국소 경로연결이면 $Y$는 국소 경로연결이다.
3. (몫공간) $\sim$이 $X$ 위의 동치관계이면, $X$가 국소 연결(국소 경로연결)일 때 몫공간 $X/{\sim}$도 국소 연결(국소 경로연결)이다.
:::

:::english
Topological spaces, open sets, the local criterion for open sets and the subspace topology are as in the corresponding entries. Local connectedness is as in the entry on locally connected spaces, and local path-connectedness is as in the entry on locally path-connected spaces. Quotient maps are as in the entry on quotient maps, and canonical quotient maps and quotient spaces are as in the entry on quotient topologies. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces and $q : X \to Y$ is a quotient map.

1. (Local connectedness) If $X$ is locally connected, then $Y$ is locally connected.
2. (Local path-connectedness) If $X$ is locally path-connected, then $Y$ is locally path-connected.
3. (Quotient spaces) If $\sim$ is an equivalence relation on $X$ and $X$ is locally connected (locally path-connected), then the quotient space $X/{\sim}$ is locally connected (locally path-connected).
:::

## 직관

국소 연결은 "모든 열린집합의 연결 성분이 열려 있다"는 것과 같습니다([[locally-connected-space|국소 연결 공간]]의 (2)). 그래서 $Y$의 열린집합 $W$의 성분 $K$가 열려 있다는 것을 보이면 되고, $q$가 몫사상이므로 역상 $q^{-1}(K)$가 열려 있다는 것을 보이면 됩니다. $q^{-1}(K)$의 점 $x$에서 $q^{-1}(W)$ 안의 $x$의 성분 $L$을 보면, $X$가 국소 연결이라 $L$은 열려 있고, $L$의 상은 $W$ 안의 연결 부분집합이라 $K$에 통째로 들어갑니다. 곧 $x$ 둘레에 $q^{-1}(K)$에 든 열린집합 $L$이 있습니다.

이 논법에서 $q$가 연속이라는 것은 $q^{-1}(W)$가 열려 있고 $L$의 상이 연결이라는 데 쓰이고, 연속을 넘어선 몫사상의 성질은 마지막 단계 "$q^{-1}(K)$가 열려 있으면 $K$가 열려 있다"에서만 쓰입니다. 국소 경로연결도 경로 성분으로 똑같이 됩니다.

비유하자면 $X$의 어느 동네든 걸어서 이어진 작은 구역들로 나뉘고, 몫사상이 동네를 붙여 $Y$를 만들어도, 붙인 동네의 구역은 그대로 걸어서 이어진 채 $Y$의 구역 안에 들어갑니다.

## 증명

:::idea
[[locally-connected-space|국소 연결 공간]]의 (2)의 (b)를 $Y$에서 확인한다. $Y$의 열린집합 $W$의 연결 성분 $K$에 대하여, $q^{-1}(K)$의 점마다 그 점의 $q^{-1}(W)$ 안의 연결 성분이 $q^{-1}(K)$에 든 열린집합이다. 국소 경로연결은 경로 성분으로 같은 길을 간다.
:::

:::hint
$x \in q^{-1}(K)$이고 $L$이 부분공간 $q^{-1}(W)$에서 $x$를 포함하는 연결 성분이라 합시다. $q(L)$은 $W$의 어떤 연결 성분과 만납니까?
:::

:::proof
몫사상의 정의에 의해 $q$는 전사이고, [[quotient-map|몫사상]]의 (2)의 (i)에 의해 연속이다.

**(1).** [[locally-connected-space|국소 연결 공간]]의 (2)의 (b)에서 (a)로, $Y$의 모든 열린집합 $W$와 부분공간 위상을 준 $W$의 모든 연결 성분 $K$에 대하여 $K$가 $Y$의 열린집합임을 보이면 된다. $W$와 $K$가 그렇다고 하자. 몫사상의 정의에 의해 $q^{-1}(W)$는 $X$의 열린집합이다. $q^{-1}(K)$가 $X$의 열린집합임을 [[topological-space]]의 (3)의 (b)에서 (a)로 보인다.

$x \in q^{-1}(K)$라 하고 $L$을 부분공간 위상을 준 $q^{-1}(W)$에서 $x$를 포함하는 연결 성분이라 하자($K \subseteq W$이므로 [[preimage-and-set-operations|역상과 집합의 연산]]의 (7)에 의해 $x \in q^{-1}(K) \subseteq q^{-1}(W)$이다). $X$가 국소 연결이므로 [[locally-connected-space|국소 연결 공간]]의 (1)에 의해 $L$은 $X$의 열린집합이다. [[connected-component|연결 성분]]의 (1)을 공간 $q^{-1}(W)$에서 쓰면 $x \in L$이고 $L$은 $q^{-1}(W)$의 연결 부분집합이며, [[connected-space|연결공간]]의 (3)에 의해 $X$의 연결 부분집합이다. [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $q(L)$은 $Y$의 연결 부분집합이다. [[preimage-and-set-operations|역상과 집합의 연산]]의 (7)과 (1)의 (vi)에 의해 $q(L) \subseteq q(q^{-1}(W)) \subseteq W$이므로, [[connected-space|연결공간]]의 (3)에 의해 $q(L)$은 공간 $W$의 연결 부분집합이다. $q(x) \in q(L) \cap K$이므로 [[connected-component|연결 성분]]의 (2)를 공간 $W$에서 쓰면 $q(L) \subseteq K$이다. 따라서 [[preimage-and-set-operations|역상과 집합의 연산]]의 (1)의 (iii)과 (7)에 의해 $L \subseteq q^{-1}(q(L)) \subseteq q^{-1}(K)$이다. 곧 $x \in L \subseteq q^{-1}(K)$인 열린집합 $L$이 있다.

따라서 $q^{-1}(K)$는 $X$의 열린집합이고, $q$가 몫사상이므로 $K$는 $Y$의 열린집합이다.

**(2).** [[locally-path-connected-space|국소 경로연결 공간]]의 (2)의 (b)에서 (a)로, $Y$의 모든 열린집합 $W$와 부분공간 위상을 준 $W$의 모든 경로 성분 $K$에 대하여 $K$가 $Y$의 열린집합임을 보이면 된다. (1)과 같이 $q^{-1}(W)$는 열려 있고, $x \in q^{-1}(K)$이면 $x \in q^{-1}(W)$이다. $L$을 부분공간 위상을 준 $q^{-1}(W)$에서 $x$를 포함하는 경로 성분이라 하자. [[locally-path-connected-space|국소 경로연결 공간]]의 (1)에 의해 $L$은 $X$의 열린집합이다. [[path-component|경로 성분]]의 (4)를 공간 $q^{-1}(W)$에서 쓰면 $x \in L$이고 $L$은 $q^{-1}(W)$의 경로연결 부분집합이며, [[path-connected-space|경로연결 공간]]의 (1)의 둘째 문장에 의해 $X$의 경로연결 부분집합이다. [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (2)에 의해 $q(L)$은 $Y$의 경로연결 부분집합이고, (1)과 같이 $q(L) \subseteq W$이므로 [[path-connected-space|경로연결 공간]]의 (1)의 둘째 문장에 의해 공간 $W$의 경로연결 부분집합이다. $q(x) \in q(L) \cap K$이므로 [[path-component|경로 성분]]의 (5)의 둘째 문장을 공간 $W$에서 쓰면 $q(L) \subseteq K$이고, (1)과 같이 $x \in L \subseteq q^{-1}(K)$이다. 따라서 $q^{-1}(K)$는 [[topological-space]]의 (3)에 의해 $X$의 열린집합이고, $q$가 몫사상이므로 $K$는 $Y$의 열린집합이다.

**(3).** [[quotient-map|몫사상]]의 (3)에 의해 표준 몫사상 $q : X \to X/{\sim}$는 몫공간으로 가는 몫사상이므로 (1)과 (2)를 쓸 수 있다.
:::

## 예시와 반례

:::example[닫힌구간의 두 끝을 모은 몫공간]
$[0, 1]$에서 두 끝점의 집합 $\{0, 1\}$을 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 관계로 한 점으로 모읍니다. [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (2)에 의해 보통 위상의 부분공간 위상을 준 $[0, 1]$은 국소 경로연결이므로, (3)에 의해 이 몫공간은 국소 경로연결이고, [[locally-path-connected-space|국소 경로연결 공간]]의 (4)에 의해 국소 연결입니다. 몫공간이 무엇과 위상동형인지 몰라도 이 결론을 얻습니다. 또 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (3)에 의해 $e_0 : [0, 1] \to \mathbb{T}$는 몫사상이므로, (2)에 의해 원 $\mathbb{T}$도 국소 경로연결이고 같은 까닭으로 국소 연결입니다.
:::

:::counterexample[몫사상이 아닌 연속 전단사]
(1)에서 몫사상이라는 가정은 연속인 전단사로 바꿀 수 없습니다. $\mathbb{Q}$에 이산위상을 준 공간을 $\mathbb{Q}_d$라 하고, 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$로 가는 항등함수 $i : \mathbb{Q}_d \to \mathbb{Q}$를 봅니다. [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 $i$는 연속이고 전단사입니다. [[locally-connected-space|국소 연결 공간]]의 (4)의 (i)에 의해 $\mathbb{Q}_d$는 국소 연결이지만, 같은 항목의 (5)에 의해 $\mathbb{Q}$는 어느 점에서도 국소 연결이 아닙니다. $i$가 몫사상이라면 [[quotient-map|몫사상]]의 (4)의 (ii)에 의해 단사인 몫사상은 위상동형사상이므로 $\mathbb{Q}$의 위상이 이산위상이 되어야 하는데, [[metric-subspace-topology|거리 부분공간의 위상]]의 (4)의 (ii)에 의해 그렇지 않습니다.
:::

:::counterexample[공역만 국소 연결인 몫사상]
(1)의 거꾸로는 성립하지 않을 수 있습니다. 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$의 모든 점을 한 류로 모은 몫공간은 [[quotient-topology|몫위상]]의 (6)의 (ii)에 의해 원소가 하나인 공간이고, 그 위상은 이산위상이므로 [[locally-connected-space|국소 연결 공간]]의 (4)의 (i)에 의해 국소 연결입니다. 그러나 $\mathbb{Q}$는 같은 항목의 (5)에 의해 국소 연결이 아닙니다.
:::

## 확인 질문

:::check[이 항목의 증명에서 국소 연결 대신 "연결 성분이 모두 열려 있다"만 가정하면 무엇이 모자라는가?]
증명은 $X$의 열린집합 $q^{-1}(W)$의 연결 성분 $L$이 열려 있다는 것을 씁니다. $X$ 자신의 연결 성분이 열려 있다는 것에서 $q^{-1}(W)$의 성분이 열려 있다는 것이 곧바로 나오지는 않습니다. [[locally-connected-space|국소 연결 공간]]의 (2)의 (b)가 모든 열린집합 $W$에 대해 요구하는 까닭이 여기에 있습니다.
:::

:::check[$X$가 국소 연결일 때 연결 성분의 몫공간에 (1)을 쓰면 무엇을 얻는가?]
연결 성분의 몫공간의 표준 몫사상은 [[quotient-map|몫사상]]의 (3)에 의해 몫사상이므로 (1)에 의해 그 몫공간은 국소 연결입니다. 또 [[space-of-connected-components|연결 성분의 몫공간]]의 (2)에 의해 완전 비연결이므로, [[locally-connected-space|국소 연결 공간]]의 (5)에 의해 그 위상은 이산위상입니다. 이것은 [[space-of-connected-components|연결 성분의 몫공간]]의 (4)의 (ii)와 같은 결론입니다.
:::
