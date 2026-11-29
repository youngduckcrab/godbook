---
title: 연결 성분의 몫공간
title_en: The Space of Connected Components
aliases: [연결 성분 공간, 성분의 몫공간, space of connected components]
kind: theorem
field: topology
msc: ["54B15", "54D05"]
level: undergrad
summary: 같은 연결 성분에 든다는 동치관계로 만든 몫공간은 점이 정확히 연결 성분이고, 완전 비연결 공간이다. 완전 비연결 공간으로 가는 연속함수는 연결 성분 위에서 상수이고, 이 몫공간을 거쳐 하나뿐인 연속함수로 내려간다. 국소 연결 공간에서는 이 몫공간이 이산공간이다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, function-composition, preimage-and-set-operations, family-of-sets, equivalence-relation, equivalence-class, operation-on-equivalence-classes, topological-space, topology-examples, continuous-map, connected-space, continuous-image-of-connected, connected-component, connected-components-examples, totally-disconnected-space, locally-connected-space, connected-subsets-of-reals, rational-and-irrational-numbers, metric-subspace-topology, quotient-topology, quotient-map, universal-property-of-quotient-maps, connected-fibres-and-components]
proof: full
sources:
  - ref: stacks-project-topology
    loc: "Connected components 절, Lemma 08ZL 과 증명, topology.tex:796–811; Definition 04MC, topology.tex:785–794"
    checked: original
    note: "출처의 Lemma 08ZL 은 X 의 연결 성분 전체의 집합 π₀(X) 에 x 를 그 연결 성분으로 보내는 함수의 몫위상을 주면 π₀(X) 는 완전 비연결이고, 완전 비연결 공간 Y 로 가는 연속사상 X → Y 는 π₀(X) 를 거친다(factors through)고 진술한다. 증명은 Lemma 0377 로 π₀(X) 의 연결 성분이 한 점 집합이라는 것만 보이고, 둘째 주장은 'We omit the proof of the second statement'(810)라고 적는다. 이 항목의 (2)는 첫째 주장이고 증명도 0377 에 해당하는 connected-fibres-and-components 로 하는 같은 길이다. (3)은 출처가 생략한 둘째 주장의 증명이고, 연속인 g 가 하나뿐이라는 것까지 진술한다. 출처는 기호 π₀(X) 를 쓰고, 이 항목은 기호를 두지 않는다. 출처의 Definition 04MC(785–789)는 연결 성분이 모두 한 점 집합인 공간을 완전 비연결이라 하고, 그 뒤 문단(791–794)은 이산공간이 완전 비연결이라는 것과 ℚ ⊂ ℝ 가 완전 비연결이지만 이산이 아니라는 것을 적는다. 예시 '유리수 전체의 몫공간'의 ℚ 는 그 문단과 같은 대상이다."
  - ref: fuglede-basic-topology
    loc: "Connected components and path-connected components 절의 Remark, content/connectedness.tex:282–284; 연습문제 2.12, content/exercises.tex:90"
    checked: original
    note: "출처의 Remark(282–284)는 경로 성분 전체의 집합을 π₀(X) 라 쓴다. 출처의 π₀ 는 경로 성분의 집합이고, Stacks 의 π₀(X) 는 연결 성분의 집합이다. 이 항목은 연결 성분의 몫공간을 다루고 기호를 쓰지 않는다. 출처의 연습문제 2.12 는 완전 비연결을 '공집합이 아닌 연결 부분공간이 한 점 집합뿐'으로 정의하고 이산공간이 완전 비연결임을 보이라고 한다. (4)의 (ii)의 이산 몫공간은 그 연습문제의 이산공간과 같은 대상이다. 출처의 예(content/connectedness.tex:235–241)는 ℚ 의 연결 성분이 한 점 집합이고 어느 것도 열려 있지 않다고 보이고, 출처의 예(content/topological-spaces.tex:402–406)는 ℚ ⊂ ℝ 의 부분공간 위상이 이산위상이 아니라고 적는다. 예시 '유리수 전체의 몫공간'과 같은 대상이고 같은 결론(완전 비연결이지만 이산이 아니다)이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(ℝ/ℚ 가 밀착위상인 까닭 — 공집합이 아닌 열린 U 에 U + ℚ = ℝ, 하우스도르프 판정에 열린 사상 가정이 쓰이는 곳, 공집합의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 이산위상은 [[topology-examples]]의 것이다. 연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분, 연결 성분 전체의 집합, 동치관계 $R$("$x$와 $y$를 둘 다 원소로 갖는 연결 부분집합이 있다")은 [[connected-component|연결 성분]]의 것이며, 완전 비연결은 [[totally-disconnected-space|완전 비연결 공간]]의 것이고, 국소 연결은 [[locally-connected-space|국소 연결 공간]]의 것이다. 표준 몫사상, 몫공간, 섬유는 [[quotient-topology|몫위상]]의 것이고, 함수가 동치관계와 호환된다는 것과 $\bar f$는 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이고, $R$은 위의 동치관계이며, $X/R$은 그 몫공간이고, $q : X \to X/R$는 표준 몫사상이다. 이 몫공간을 $X$의 **연결 성분의 몫공간**이라 한다.

1. (점은 연결 성분이다) $X/R$는 $X$의 연결 성분 전체의 집합과 같다. $x \in X$이면 $q(x)$는 $x$를 포함하는 연결 성분이고, $P \in X/R$ 위의 섬유 $q^{-1}(\{P\})$는 연결 성분 $P$ 자신이다. 특히 $q$의 섬유는 모두 $X$의 연결 부분집합이다.
2. (완전 비연결) $X/R$는 완전 비연결 공간이다.
3. (완전 비연결 공간으로 가는 연속함수) $(Z, \mathcal{T}_Z)$가 완전 비연결 공간이고 $f : X \to Z$가 연속이라 하자.
   - (i) $f$는 $X$의 각 연결 성분 위에서 상수이다. 곧 $x$, $x' \in X$가 $X$의 같은 연결 성분에 들면 $f(x) = f(x')$이다. 따라서 $f$는 $R$과 호환된다.
   - (ii) 모든 $x \in X$에서 $\bar f(q(x)) = f(x)$인 함수 $\bar f : X/R \to Z$가 정확히 하나 있고, $\bar f$는 연속이다. 곧 $g \circ q = f$인 함수 $g : X/R \to Z$는 $\bar f$ 하나뿐이고 연속이다.
4. (예)
   - (i) $X$가 공집합이 아닌 연결공간이면 $X/R = \{X\}$는 원소가 하나인 공간이다.
   - (ii) $X$가 국소 연결이면 $X/R$의 위상은 이산위상이다.
   - (iii) $X$가 완전 비연결이면 $R$은 같음 관계이고 $q : X \to X/R$는 위상동형사상이다.
:::

:::english
Topological spaces and open sets are as in the entry on topological spaces, and the discrete topology is as in the entry on examples of topologies. Connected spaces and connected subsets are as in the entry on connected spaces; connected components, the set of all connected components and the equivalence relation $R$ ("some connected subset contains both $x$ and $y$") are as in the entry on connected components; total disconnectedness is as in the entry on totally disconnected spaces; and local connectedness is as in the entry on locally connected spaces. Canonical quotient maps, quotient spaces and fibres are as in the entry on quotient topologies, and compatibility of a function with an equivalence relation and $\bar f$ are as in (3) of the entry on the universal property of quotient maps. Below, $(X, \mathcal{T})$ is a topological space, $R$ is the equivalence relation above, $X/R$ is its quotient space, and $q : X \to X/R$ is the canonical quotient map. This quotient space is called the **space of connected components** of $X$.

1. (Points are connected components) $X/R$ is equal to the set of connected components of $X$. If $x \in X$, then $q(x)$ is the connected component containing $x$, and the fibre $q^{-1}(\{P\})$ over $P \in X/R$ is the connected component $P$ itself. In particular, every fibre of $q$ is a connected subset of $X$.
2. (Totally disconnected) $X/R$ is a totally disconnected space.
3. (Continuous maps into totally disconnected spaces) Let $(Z, \mathcal{T}_Z)$ be a totally disconnected space and $f : X \to Z$ continuous.
   - (i) $f$ is constant on each connected component of $X$. That is, if $x$, $x' \in X$ lie in the same connected component of $X$, then $f(x) = f(x')$. Hence $f$ is compatible with $R$.
   - (ii) There is exactly one function $\bar f : X/R \to Z$ with $\bar f(q(x)) = f(x)$ for all $x \in X$, and $\bar f$ is continuous. That is, $\bar f$ is the only function $g : X/R \to Z$ with $g \circ q = f$, and it is continuous.
4. (Examples)
   - (i) If $X$ is a nonempty connected space, then $X/R = \{X\}$ is a space with one element.
   - (ii) If $X$ is locally connected, then the topology of $X/R$ is the discrete topology.
   - (iii) If $X$ is totally disconnected, then $R$ is the identity relation and $q : X \to X/R$ is a homeomorphism.
:::

## 직관

연결 성분 하나하나를 한 점으로 붙이면, 남는 것은 "어느 덩어리인가"라는 정보뿐입니다. 이렇게 만든 몫공간에는 둘 이상의 점을 가진 연결 부분집합이 없습니다((2)). 붙인 섬유가 연결 성분이라 연결이므로, [[connected-fibres-and-components|섬유가 연결인 몫사상과 연결 성분]]에 의해 몫공간의 연결 성분은 원래 공간의 연결 성분과 짝지어지고, 원래 공간의 연결 성분은 몫공간에서 한 점이기 때문입니다.

(3)은 이 몫공간이 "완전 비연결 공간으로 가는 연속함수"를 모두 받아 낸다는 것입니다. 연속함수는 연결 부분집합을 연결 부분집합으로 보내고, 완전 비연결 공간의 연결 부분집합은 많아야 한 점이므로, 그런 함수는 연결 성분 위에서 값이 하나입니다. 그래서 함수는 몫공간 위의 함수로 내려가고, 몫사상의 보편 성질로 그것도 연속입니다.

비유하자면 섬들로 이루어진 나라의 지도를 섬마다 한 점으로 줄인 것입니다. 섬 안에서 바뀔 수 없는 정보(어느 섬인가)는 이 줄인 지도에 모두 담깁니다.

## 증명

:::idea
(1)은 동치류가 연결 성분이라는 것과 섬유가 동치류라는 것이다. (2)는 [[connected-fibres-and-components|섬유가 연결인 몫사상과 연결 성분]]의 (2)로 몫공간의 성분의 역상이 한 점의 역상과 같다는 것을 보인다. (3)은 연결 성분의 상이 연결이고 완전 비연결 공간의 연결 부분집합이 많아야 한 점이라는 것과 보편 성질이다.
:::

:::hint
(2): $P = q(x)$이고 $K$가 $P$를 포함하는 $X/R$의 연결 성분이면, [[connected-fibres-and-components|섬유가 연결인 몫사상과 연결 성분]]의 (2)는 $q^{-1}(K)$가 무엇이라고 말합니까?
:::

:::hint
(3)의 (i): $x$, $x'$을 둘 다 품는 연결 성분 $C$의 상 $f(C)$는 $Z$의 연결 부분집합입니다.
:::

:::proof
아래에서 "성분 (1)"처럼 쓴 것은 [[connected-component|연결 성분]]의 번호이고, "몫위상 (5)"처럼 쓴 것은 [[quotient-topology|몫위상]]의 번호이다.

**(1).** 성분 (3)에 의해 $x \in X$의 $R$에 대한 동치류 $[x]$는 $x$를 포함하는 연결 성분이다. 몫집합의 정의([[operation-on-equivalence-classes|동치류 위의 연산]])에 의해 $X/R$의 원소는 정확히 어떤 $x$에 대한 $[x]$이고, 연결 성분의 정의에 의해 $X$의 연결 성분은 정확히 어떤 $x$를 포함하는 연결 성분이므로, 두 집합족은 같다. $q(x) = [x]$이므로 $q(x)$는 $x$를 포함하는 연결 성분이다. 몫위상 (5)의 (i)에 의해 $q^{-1}(\{P\}) = P$이고, 성분 (1)에 의해 연결 성분 $P$는 $X$의 연결 부분집합이다.

**(2).** [[quotient-map|몫사상]]의 (3)에 의해 $q$는 몫사상이고, (1)에 의해 그 섬유는 모두 연결 부분집합이므로 [[connected-fibres-and-components|섬유가 연결인 몫사상과 연결 성분]]을 쓸 수 있다. $P \in X/R$이고 $K$가 $P$를 포함하는 $X/R$의 연결 성분이라 하자. 몫위상 (5)의 (i)에 의해 $q$는 전사이므로 $q(x) = P$인 $x \in X$가 있고, (1)에 의해 $P$는 $x$를 포함하는 $X$의 연결 성분이다. 그 항목의 (2)에 의해 $P = q^{-1}(K)$이다. 한편 (1)에 의해 $P = q^{-1}(\{P\})$이다. 따라서 $q^{-1}(K) = q^{-1}(\{P\})$이고, 몫위상 (4)의 (ii)에 의해 $K = q(q^{-1}(K)) = q(q^{-1}(\{P\})) = \{P\}$이다. 곧 $X/R$의 모든 점 $P$에서 $P$를 포함하는 연결 성분은 $\{P\}$이고, [[totally-disconnected-space|완전 비연결 공간]]의 정의에 의해 $X/R$는 완전 비연결이다.

**(3).** (i) $x$, $x'$이 같은 연결 성분 $C$에 든다고 하자. 성분 (1)에 의해 $C$는 $X$의 연결 부분집합이고, [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $f(C)$는 $Z$의 연결 부분집합이며, $f(x)$, $f(x') \in f(C)$이다. $Z$가 완전 비연결이므로 [[totally-disconnected-space|완전 비연결 공간]]의 (1)의 (a)에서 (b)로 $f(x) = f(x')$이다. $x R x'$이면 $x$와 $x'$을 둘 다 품는 연결 부분집합 $A$가 있고, 성분 (1)에 의해 $A$는 $x$를 포함하는 연결 성분 $C$에 포함되므로 $x$, $x' \in C$이다. 앞에서 보인 것에 의해 $f(x) = f(x')$이고, 곧 $f$는 $R$과 호환된다.

(ii) (i)에 의해 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)의 가정이 성립한다. 그 (i)에 의해 모든 $x$에서 $\bar f([x]) = f(x)$인 $\bar f$가 정확히 하나 있고, 그것이 $g \circ q = f$인 하나뿐인 함수이다. $q(x) = [x]$이고 $f$가 연속이므로, 그 (ii)에 의해 $\bar f$는 연속이다.

**(4).** (i) $X$가 공집합이 아닌 연결공간이면 성분 (7)에 의해 $X$의 연결 성분 전체의 집합은 $\{X\}$이고, (1)에 의해 $X/R = \{X\}$이다.

(ii) $\mathcal{V} \subseteq X/R$라 하자. 몫위상 (5)의 (ii)에 의해 $q^{-1}(\mathcal{V}) = \bigcup \mathcal{V}$이다. (1)에 의해 $\mathcal{V}$의 원소는 $X$의 연결 성분이고, [[locally-connected-space|국소 연결 공간]]의 (1)에 의해 국소 연결 공간의 연결 성분은 모두 열린집합이므로, $\mathcal{V}$는 열린집합들의 집합족이다. [[topological-space]]의 조건 (ii)에 의해 $\bigcup \mathcal{V}$는 열린집합이고, 몫위상의 정의에 의해 $\mathcal{V}$는 $X/R$의 열린집합이다. 따라서 $X/R$의 모든 부분집합이 열려 있고, 몫위상은 이산위상이다.

(iii) $X$가 완전 비연결이면 $x R y$인 것은 정확히 $x$와 $y$를 둘 다 품는 연결 부분집합이 있을 때이고, [[totally-disconnected-space|완전 비연결 공간]]의 (1)의 (a)에서 (b)로 그때 $x = y$이다. 거꾸로 $x = y$이면 [[connected-space|연결공간]]의 (5)의 (i)에 의해 $\{x\}$가 그런 연결 부분집합이다. 따라서 $R$은 같음 관계이고, 몫위상 (6)의 (i)에 의해 $q$는 위상동형사상이다.
:::

## 예시와 반례

:::example[실수에서 한 점을 뺀 공간]
$X = \mathbb{R} - \{0\}$이라 합시다. [[connected-components-examples|연결 성분의 예]]의 (3)의 (iii)에 의해 $X$의 연결 성분은 정확히 $L = \{x \in \mathbb{R} : x < 0\}$과 $M = \{x \in \mathbb{R} : 0 < x\}$ 둘이므로, (1)에 의해 $X/R = \{L, M\}$는 두 점입니다. [[locally-connected-space|국소 연결 공간]]의 (4)의 (iii)에 의해 $X$는 국소 연결이므로 (4)의 (ii)에 의해 이 두 점 공간은 이산공간입니다. (3)에 의해 $X$에서 완전 비연결 공간으로 가는 연속함수는 $L$ 위와 $M$ 위에서 각각 상수입니다.
:::

:::example[유리수 전체의 몫공간]
보통 위상의 부분공간 위상을 준 $\mathbb{Q}$는 [[totally-disconnected-space|완전 비연결 공간]]의 (5)에 의해 완전 비연결이므로, (4)의 (iii)에 의해 연결 성분의 몫공간은 $\mathbb{Q}$와 위상동형입니다. [[locally-connected-space|국소 연결 공간]]의 (5)에 의해 $\mathbb{Q}$는 국소 연결이 아니고, 이 몫공간은 이산공간이 아닙니다. 몫위상이 이산위상이라면 한 점 집합 $\{q(0)\}$가 열려 있으므로, $q$의 연속([[quotient-map|몫사상]]의 (2)의 (i))에 의해 그 역상 $q^{-1}(\{q(0)\}) = q(0) = \{0\}$((1))이 $\mathbb{Q}$에서 열려 있어야 합니다. 그러나 [[metric-subspace-topology|거리 부분공간의 위상]]의 (4)의 (ii)에 의해 $\{0\}$은 $\mathbb{Q}$에서 열려 있지 않습니다. 여기서 $q(0) = \{0\}$은 $\mathbb{Q}$에서 $0$을 포함하는 연결 성분이 $\{0\}$이라는 것입니다. (4)의 (ii)의 국소 연결이라는 가정이 빠지면 연결 성분의 몫공간이 이산공간이 아닐 수 있습니다.
:::

:::counterexample[완전 비연결이 아닌 공역]
(3)에서 $Z$가 완전 비연결이라는 가정은 뺄 수 없습니다. 예컨대 항등함수 $i_{\mathbb{R}} : \mathbb{R} \to \mathbb{R}$는 [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 연속이지만, $\mathbb{R}$의 연결 성분은 $\mathbb{R}$ 하나이고([[connected-component|연결 성분]]의 (7)과 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (3)) $i_{\mathbb{R}}$는 그 위에서 상수가 아닙니다($i_{\mathbb{R}}(0) = 0 \ne 1 = i_{\mathbb{R}}(1)$). $\mathbb{R}$은 완전 비연결이 아닙니다([[totally-disconnected-space|완전 비연결 공간]]의 (6)).
:::

## 확인 질문

:::check[$X = \emptyset$이면 연결 성분의 몫공간은 무엇인가?]
[[connected-component|연결 성분]]의 (4)에 의해 연결 성분 전체의 집합은 $\emptyset$이고, (1)에 의해 $X/R = \emptyset$입니다. [[quotient-topology|몫위상]]의 (6)의 (iii)과도 맞습니다. 공집합은 [[totally-disconnected-space|완전 비연결 공간]]의 (2)에 의해 완전 비연결이므로 (2)와 어긋나지 않습니다.
:::

:::check[이산위상을 준 두 점 공간 $\{0, 1\}$로 가는 연속함수를 생각하면, $X$가 연결공간이라는 것에 대해 (3)은 무엇을 말하는가?]
[[totally-disconnected-space|완전 비연결 공간]]의 (3)에 의해 $D = \{0, 1\}$은 완전 비연결입니다. (3)의 (i)에 의해 연속함수 $f : X \to D$는 각 연결 성분 위에서 상수입니다. $X$가 공집합이 아닌 연결공간이면 연결 성분은 $X$ 하나이므로 $f$는 상수이고, 이것은 [[continuous-image-of-connected|연결공간의 연속 상]]의 (3)의 (ii)의 한 방향과 같은 결론입니다.
:::
