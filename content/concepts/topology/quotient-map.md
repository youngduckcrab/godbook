---
title: 몫사상
title_en: Quotient Map
aliases: [quotient map, identification map, submersive map]
kind: definition
field: topology
msc: ["54B15", "54C10"]
level: undergrad
summary: 전사 q 가 몫사상이라는 것은 공역의 부분집합이 열려 있는 것과 그 역상이 열려 있는 것이 같다는 것, 곧 공역의 위상이 q 가 정하는 몫위상이라는 것이다. 닫힌집합으로 판정하는 법, 연속성과 포화된 열린집합의 상, 표준 몫사상, 위상동형사상과 단사인 몫사상, 두 몫사상의 합성을 다루고 연속인 전단사가 몫사상이 아닌 예를 본다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, function-composition, composition-preserves-injectivity-and-surjectivity, preimage-and-set-operations, equivalence-relation, operation-on-equivalence-classes, topological-space, topology-examples, closed-set, continuous-map, homeomorphism, homeomorphism-examples, lower-limit-topology, standard-topology-on-reals, quotient-topology]
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 정의와 그 뒤 문단, content/homeomorphisms.tex:151–155; 정의 def-quotient-topology 의 끝 문장, content/homeomorphisms.tex:161"
    checked: original
    note: "정의는 출처(151–153)와 같다. 출처는 전사 p 에 대하여 U ⊂ Y 가 열린 것이 정확히 p⁻¹(U) ⊂ X 가 열린 것일 때 몫사상이라 한다. 출처는 바로 뒤 문단(155)에서 몫사상은 저절로 연속이지만 단사가 아닐 수 있으므로 위상동형사상일 필요는 없다고 적는다. 증명은 없다. 이 항목의 (2)의 (i)이 앞의 말이다. (4)의 (ii)(단사인 몫사상은 위상동형사상)는 그 문단의 진술이 아니고, 이 항목이 따로 증명한 것이다. 출처는 몫위상의 정의 끝 문장(161)에서 몫위상이 p 를 몫사상으로 만드는 하나뿐인 위상이라고 적는다. 이 항목의 (3)이 그 말이다. (1)의 닫힌집합 판정, (2)의 (ii), (4)의 (i), (5), (6)은 출처의 이 절(148–313)에 진술로 나오지 않는다. (5)의 몫사상의 합성은 출처 전체(content/ 의 모든 .tex)에서 명제로 찾지 못했다. 'quotient map' 이 든 11줄은 정의, 몫공간의 예, 연습문제 2.9, Corollary compact-quotient 이고, 'compos' 4건은 보조정리 universal-property-quotients 의 증명(198)의 '연속함수의 합성'과 호모토피·곱공간의 증명이며, 합성 기호 '\\circ' 가 든 줄도 모두 몫사상끼리의 합성이 아니다. (6)의 i_X 는 출처 연습문제 1.3(content/exercises.tex:14)이 연속일 조건을 묻는 항등함수 (X, 𝒯₁) → (X, 𝒯₂)의 한 경우이다. 확인 질문 '같은 집합의 두 위상 사이의 항등함수가 몫사상일 조건은 무엇인가?'와 반례 '합성이 몫사상이어도 뒤의 함수는 몫사상이 아닐 수 있다'의 두 항등함수도 같은 연습문제와 같은 대상이다. 출처의 예 not-quotient-map(content/homeomorphisms.tex:141–146)은 [0, 1) 에서 S¹ 로 가는 연속인 전단사가 위상동형사상이 아니라는 것을 보이고, (6)과 같은 종류의 함수(위상동형사상이 아닌 연속 전단사)를 든다. (6)의 (ii)의 ℝ_l 은 출처의 예 lower-limit-topology(content/topological-spaces.tex:166–173)의 공간이고, 출처의 Lemma(content/topological-spaces.tex:179–188)는 ℝ_l 의 위상이 보통 위상보다 진짜로 섬세하다고 증명한다. 항등함수 ℝ_l → ℝ 가 연속이고 위상동형사상이 아니라는 것과 같은 내용이다."
  - ref: stacks-project-topology
    loc: "Submersive maps 절, Definition 0406 과 그 뒤 문단, topology.tex:532–551"
    checked: original
    note: "출처는 연속사상 f : X → Y 의 상 f(X) 에 전사 X → f(X) 가 정하는 몫위상과 단사 f(X) → Y 가 정하는 부분공간 위상(induced topology)을 주고, 둘이 같으면 f 를 strict, f 가 전사이고 strict 이면 submersive 라 한다(532–544). 그 뒤 문단(547–551)은 연속인 f 가 submersive 인 것은 f 가 전사이고 모든 T ⊂ Y 에서 T 가 열린 것(또는 닫힌 것)이 f⁻¹(T) 가 열린 것(또는 닫힌 것)과 같을 때, 곧 Y 가 그 전사에 대한 몫위상을 가질 때라고 적는다. 이 사이트의 몫사상과 같은 뜻이다. 출처의 정의는 연속을 먼저 가정하고, 이 항목의 정의는 연속을 가정하지 않는다((2)의 (i)에서 연속이 따라 나온다). 출처는 각주(539–541)에서 'submersive' 대신 'strict and surjective' 라 부르는 편이 낫다고 적는다. 이 항목의 (1)의 (c)는 그 문단의 닫힌집합 쪽 말에 해당한다. 출처의 이 절(413–610)에는 합성에 관한 진술이 없다('compos' 로 찾아 0건)."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(한 구간을 모은 몫이 닫힌 사상이지만 열린 사상이 아닌 예, 공집합·한 점을 모을 때의 경계, 몫사상 판정의 두 방향). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 닫힌집합은 [[closed-set]]의 것이며, 이산위상과 밀착위상은 [[topology-examples]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 위상동형사상, $\simeq$, 열린 사상은 [[homeomorphism|위상동형사상]]의 것이다. $q$가 정하는 위상 $\mathcal{T}_q$, 몫위상, 포화된 집합, 표준 몫사상, 몫공간은 [[quotient-topology|몫위상]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$, $(Y, \mathcal{T}_Y)$, $(Z, \mathcal{T}_Z)$는 위상공간이고, $q : X \to Y$에서 $Y$는 선언한 공역이다.

**몫사상.** 함수 $q : X \to Y$가 **몫사상**(quotient map)인 것은 정확히 $q : X \to Y$가 전사이고, $Y$의 모든 부분집합 $V$에 대하여 $V$가 $Y$에서 열린집합인 것과 $q^{-1}(V)$가 $X$에서 열린집합인 것이 같을 때이다. 곧 $q$가 몫사상인 것은 정확히 $q : X \to Y$가 전사이고 $\mathcal{T}_Y = \mathcal{T}_q$일 때, 곧 $Y$의 위상이 $q$가 정하는 몫위상일 때이다.

다음이 성립한다.

1. (판정) $q : X \to Y$가 전사라 하자. 다음 셋은 서로 같은 말이다.
   - (a) $q$는 몫사상이다.
   - (b) $q$는 연속이고, $V \subseteq Y$이며 $q^{-1}(V)$가 $X$에서 열린집합이면 $V$는 $Y$에서 열린집합이다.
   - (c) $Y$의 모든 부분집합 $F$에 대하여 $F$가 $Y$에서 닫힌집합인 것은 정확히 $q^{-1}(F)$가 $X$에서 닫힌집합일 때이다.
2. (연속과 포화된 집합의 상) $q : X \to Y$가 몫사상이라 하자.
   - (i) $q$는 연속이다.
   - (ii) $U$가 $q$에 대하여 포화된 열린집합이면 $q(U)$는 $Y$에서 열린집합이다. $U$가 $q$에 대하여 포화된 닫힌집합이면 $q(U)$는 $Y$에서 닫힌집합이다.
3. (몫위상과 몫공간) $q : X \to Y$가 전사이면 $q : (X, \mathcal{T}_X) \to (Y, \mathcal{T}_q)$는 몫사상이다. 특히 $\sim$이 $X$ 위의 동치관계이면, 그 표준 몫사상 $q : X \to X/{\sim}$는 몫공간 $X/{\sim}$로 가는 몫사상이다.
4. (위상동형사상)
   - (i) 위상동형사상은 몫사상이다.
   - (ii) 단사인 몫사상은 위상동형사상이다.
5. (합성) $q : X \to Y$와 $r : Y \to Z$가 함수라 하자.
   - (i) $q$와 $r$이 몫사상이면 $r \circ q : X \to Z$는 몫사상이다.
   - (ii) $q$와 $r$이 연속이고 $r \circ q : X \to Z$가 몫사상이면 $r$은 몫사상이다.
6. (몫사상이 아닌 연속인 전단사)
   - (i) $X$에 서로 다른 두 점이 있으면, 항등함수 $i_X : (X, \mathscr{P}(X)) \to (X, \{\emptyset, X\})$는 연속인 전단사이지만 몫사상이 아니다.
   - (ii) 항등함수 $i_{\mathbb{R}} : \mathbb{R}_l \to \mathbb{R}$는 연속인 전단사이지만 몫사상이 아니다.
:::

:::english
Topological spaces, open sets, closed sets, the discrete and indiscrete topologies, continuity, homeomorphisms, $\simeq$ and open maps are as in the corresponding entries. The topology $\mathcal{T}_q$ determined by $q$, quotient topologies, saturated sets, canonical quotient maps and quotient spaces are as in the entry on quotient topologies. Below, $(X, \mathcal{T}_X)$, $(Y, \mathcal{T}_Y)$, $(Z, \mathcal{T}_Z)$ are topological spaces, and in $q : X \to Y$ the set $Y$ is the declared codomain.

**Quotient maps.** A function $q : X \to Y$ is a **quotient map** exactly when $q : X \to Y$ is surjective and, for every subset $V$ of $Y$, $V$ is open in $Y$ if and only if $q^{-1}(V)$ is open in $X$. That is, $q$ is a quotient map exactly when $q : X \to Y$ is surjective and $\mathcal{T}_Y = \mathcal{T}_q$, i.e. when the topology of $Y$ is the quotient topology determined by $q$.

The following hold.

1. (Criteria) Let $q : X \to Y$ be surjective. The following three statements are equivalent.
   - (a) $q$ is a quotient map.
   - (b) $q$ is continuous, and if $V \subseteq Y$ and $q^{-1}(V)$ is open in $X$, then $V$ is open in $Y$.
   - (c) For every subset $F$ of $Y$, $F$ is closed in $Y$ exactly when $q^{-1}(F)$ is closed in $X$.
2. (Continuity and images of saturated sets) Let $q : X \to Y$ be a quotient map.
   - (i) $q$ is continuous.
   - (ii) If $U$ is a saturated open set with respect to $q$, then $q(U)$ is open in $Y$. If $U$ is a saturated closed set with respect to $q$, then $q(U)$ is closed in $Y$.
3. (Quotient topologies and quotient spaces) If $q : X \to Y$ is surjective, then $q : (X, \mathcal{T}_X) \to (Y, \mathcal{T}_q)$ is a quotient map. In particular, if $\sim$ is an equivalence relation on $X$, its canonical quotient map $q : X \to X/{\sim}$ is a quotient map onto the quotient space $X/{\sim}$.
4. (Homeomorphisms)
   - (i) Every homeomorphism is a quotient map.
   - (ii) Every injective quotient map is a homeomorphism.
5. (Composition) Let $q : X \to Y$ and $r : Y \to Z$ be functions.
   - (i) If $q$ and $r$ are quotient maps, then $r \circ q : X \to Z$ is a quotient map.
   - (ii) If $q$ and $r$ are continuous and $r \circ q : X \to Z$ is a quotient map, then $r$ is a quotient map.
6. (Continuous bijections that are not quotient maps)
   - (i) If $X$ has two distinct points, the identity map $i_X : (X, \mathscr{P}(X)) \to (X, \{\emptyset, X\})$ is a continuous bijection but not a quotient map.
   - (ii) The identity map $i_{\mathbb{R}} : \mathbb{R}_l \to \mathbb{R}$ is a continuous bijection but not a quotient map.
:::

## 직관

몫사상은 "공역의 위상이 정의역에서 모두 읽힌다"는 함수입니다. 연속은 열린집합의 역상이 열려 있다는 한 방향만 요구하므로, 공역의 위상이 $q$가 정하는 위상 $\mathcal{T}_q$보다 거칠기만 하면 됩니다([[quotient-topology|몫위상]]의 (2)). 몫사상은 거꾸로 "역상이 열려 있으면 그 집합도 열려 있다"까지 요구해서, 공역의 열린집합이 역상으로 판정할 수 있는 것과 정확히 같아지게 합니다.

비유하자면 몫사상은 지도를 접어 붙이는 일입니다. 접어서 겹친 점은 같은 점이 되지만, 접은 지도의 어느 영역이 "열린 영역"인지는 펴 놓은 지도에서 그 영역이 덮는 자리를 보고 정합니다. 접는 것이 전사, 겹친 점들이 섬유 $q^{-1}(\{y\})$, 펴 놓은 지도에서 보고 정한다는 것이 "$q^{-1}(V)$가 열려 있으면 $V$도 열려 있다"에 맞습니다.

몫사상과 위상동형사상의 차이는 점을 겹치느냐에 있습니다. 점을 겹치지 않는 몫사상, 곧 단사인 몫사상은 위상동형사상입니다((4)의 (ii)). 단사이면 모든 부분집합이 포화된 집합이 되어 열린집합의 상이 늘 열려 있기 때문입니다. 그래서 연속인 전단사가 위상동형사상이 아니면 몫사상도 아닙니다((6)).

## 성질의 증명

:::proof
아래에서 "역상 (1)"처럼 쓴 것은 [[preimage-and-set-operations|역상과 집합의 연산]]의 번호이고, "몫위상 (1)"처럼 쓴 것은 [[quotient-topology|몫위상]]의 번호이다.

**(1).** (a)에서 (b): 몫사상의 정의에서 $V$가 열려 있으면 $q^{-1}(V)$가 열려 있다는 쪽이 [[continuous-map|연속]]의 정의이고, 반대쪽이 (b)의 둘째 문장이다.

(b)에서 (c): $F \subseteq Y$라 하자. $F$가 닫힌집합이면 [[closed-set]]의 정의에 의해 $Y - F$가 열린집합이고, $q$가 연속이므로 $q^{-1}(Y - F)$가 열린집합이다. 역상 (3)에 의해 $q^{-1}(Y - F) = X - q^{-1}(F)$이므로 $q^{-1}(F)$는 닫힌집합이다. 거꾸로 $q^{-1}(F)$가 닫힌집합이면 $X - q^{-1}(F) = q^{-1}(Y - F)$가 열린집합이므로, (b)의 둘째 문장에 의해 $Y - F$는 열린집합이고 $F$는 닫힌집합이다.

(c)에서 (a): $q$는 전사로 가정되어 있다. $V \subseteq Y$라 하자. [[closed-set]]의 (5)에 의해 $V$가 열린집합인 것은 정확히 $Y - V$가 닫힌집합일 때이고, (c)에 의해 이것은 정확히 $q^{-1}(Y - V) = X - q^{-1}(V)$가 닫힌집합일 때이며, 다시 [[closed-set]]의 (5)에 의해 이것은 정확히 $q^{-1}(V)$가 열린집합일 때이다. 따라서 $q$는 몫사상이다.

**(2).** (i)은 (1)의 (a)에서 (b)로 간 것이다. (ii) $\mathcal{T}_Y = \mathcal{T}_q$이므로, 몫위상 (4)의 (iii)에 의해 포화된 열린집합 $U$에서 $q(U) \in \mathcal{T}_Y$이다. 포화된 닫힌집합 $U$이면 $q^{-1}(q(U)) = U$가 $X$에서 닫힌집합이므로 (1)의 (c)에 의해 $q(U)$는 $Y$에서 닫힌집합이다.

**(3).** 몫위상 (1)에 의해 $\mathcal{T}_q$는 $Y$ 위의 위상이고, $q : (X, \mathcal{T}_X) \to (Y, \mathcal{T}_q)$의 공역의 위상은 $\mathcal{T}_q$ 자신이므로 몫사상의 정의가 성립한다. 동치관계 $\sim$의 표준 몫사상은 몫위상 (5)의 (i)에 의해 전사이고, 몫공간의 위상은 그 몫위상 $\mathcal{T}_q$이므로 앞 문장에 의해 몫사상이다.

**(4).** (i) $f : X \to Y$가 위상동형사상이라 하자. $f$는 전단사이므로 전사이다. $V \subseteq Y$가 열린집합이면 $f$가 연속이므로 $f^{-1}(V)$는 열린집합이다. 거꾸로 $f^{-1}(V)$가 열린집합이면 [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $f(f^{-1}(V))$는 열린집합이고, 같은 항목의 (2)의 (ii)에 의해 $f(f^{-1}(V)) = V$이다. 따라서 $f$는 몫사상이다.

(ii) $q : X \to Y$가 단사인 몫사상이라 하자. 몫사상이므로 전사이고, 따라서 전단사이며, (2)의 (i)에 의해 연속이다. $U$가 $X$의 열린집합이면 몫위상 (4)의 (v)에 의해 $U$는 포화된 열린집합이고, (2)의 (ii)에 의해 $q(U)$는 $Y$에서 열린집합이다. 곧 $q$는 열린 사상이다. [[homeomorphism|위상동형사상]]의 (1)에 의해 연속인 전단사이면서 열린 사상인 $q$는 위상동형사상이다.

**(5).** 두 경우 모두 $W \subseteq Z$에 대하여 역상 (4)에 의해 $(r \circ q)^{-1}(W) = q^{-1}(r^{-1}(W))$이다.

(i) $q : X \to Y$와 $r : Y \to Z$가 전사이므로 [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]의 (2)에 의해 $r \circ q : X \to Z$는 전사이다. $W \subseteq Z$라 하자. $r$이 몫사상이므로 $W$가 열린집합인 것은 정확히 $r^{-1}(W)$가 $Y$에서 열린집합일 때이고, $q$가 몫사상이므로 이것은 정확히 $q^{-1}(r^{-1}(W)) = (r \circ q)^{-1}(W)$가 $X$에서 열린집합일 때이다. 따라서 $r \circ q$는 몫사상이다.

(ii) $z \in Z$이면 $r \circ q$가 전사이므로 $r(q(x)) = z$인 $x \in X$가 있고, $y = q(x) \in Y$에서 $r(y) = z$이다. 따라서 $r : Y \to Z$는 전사이다. (1)의 (b)를 확인한다. $r$은 연속으로 가정되어 있다. $W \subseteq Z$이고 $r^{-1}(W)$가 $Y$에서 열린집합이면, $q$가 연속이므로 $q^{-1}(r^{-1}(W)) = (r \circ q)^{-1}(W)$는 $X$에서 열린집합이고, $r \circ q$가 몫사상이므로 $W$는 $Z$에서 열린집합이다. 따라서 (1)에 의해 $r$은 몫사상이다.

**(6).** (i) [[homeomorphism|위상동형사상]]의 (4)에 의해 $i_X$는 연속인 전단사이지만 위상동형사상이 아니다. $i_X$가 몫사상이라면, 단사이므로 (4)의 (ii)에 의해 위상동형사상이어야 하므로 모순이다. 따라서 $i_X$는 몫사상이 아니다.

(ii) [[homeomorphism-examples|위상동형의 예]]의 (5)에 의해 $i_{\mathbb{R}} : \mathbb{R}_l \to \mathbb{R}$는 연속인 전단사이지만 위상동형사상이 아니다. (i)과 같이 (4)의 (ii)에 의해 몫사상이 아니다.
:::

## 예시와 반례

:::example[원소가 하나인 공간으로 가는 함수]
$X$가 공집합이 아닌 위상공간이고 $Y = \{p\}$라 합시다. $\mathscr{P}(Y) = \{\emptyset, Y\}$이고 위상은 $\emptyset$과 $Y$를 원소로 가져야 하므로, $Y$ 위의 위상은 $\{\emptyset, Y\}$ 하나뿐입니다. 모든 점을 $p$로 보내는 함수 $q : X \to Y$는 $X \ne \emptyset$이므로 전사입니다. $Y$의 부분집합은 $\emptyset$과 $Y$뿐이고, 둘 다 $Y$에서 열려 있으며, 역상 $q^{-1}(\emptyset) = \emptyset$과 $q^{-1}(Y) = X$도 $X$에서 열려 있습니다. 따라서 $q$는 $X$의 위상이 무엇이든 몫사상입니다. $X = \emptyset$이면 $X$에서 $Y$로 가는 함수(공집합)는 전사가 아니므로 몫사상이 아닙니다.
:::

:::counterexample[합성이 몫사상이어도 뒤의 함수는 몫사상이 아닐 수 있다]
(5)의 (ii)에서 $r$이 연속이라는 가정은 뺄 수 없습니다. $a \ne b$이고 $S = \{a, b\}$라 하고, $X = (S, \mathscr{P}(S))$, $Y = (S, \{\emptyset, S\})$, $Z = (S, \mathscr{P}(S))$로 둡니다. $q = i_S : X \to Y$는 [[continuous-map|위상공간 사이의 연속함수]]의 (4)에 의해 연속이고, $r = i_S : Y \to Z$는 같은 항목의 (6)의 (i)에 의해 연속이 아닙니다. 합성 $r \circ q = i_S : X \to Z$는 [[homeomorphism|위상동형사상]]의 (3)의 (i)에 의해 위상동형사상이므로 (4)의 (i)에 의해 몫사상입니다. 그러나 $r$은 연속이 아니므로 (2)의 (i)에 의해 몫사상이 아닙니다.
:::

## 확인 질문

:::check[같은 집합의 두 위상 사이의 항등함수가 몫사상일 조건은 무엇인가?]
$\mathcal{T}_1$, $\mathcal{T}_2$가 집합 $X$ 위의 위상일 때 $i_X : (X, \mathcal{T}_1) \to (X, \mathcal{T}_2)$는 전단사이고, 모든 $V \subseteq X$에서 $i_X^{-1}(V) = V$입니다([[continuous-map|위상공간 사이의 연속함수]]의 (1)). 그래서 $i_X$가 정하는 위상은 $\{V : V \in \mathcal{T}_1\} = \mathcal{T}_1$이고, 몫사상의 정의에 의해 $i_X$가 몫사상인 것은 정확히 $\mathcal{T}_2 = \mathcal{T}_1$일 때입니다.
:::

:::check[몫사상 $q : X \to Y$에서 $X$에 이산위상이 주어져 있으면 $Y$의 위상은 무엇인가?]
$Y$ 위의 이산위상입니다. 몫사상이므로 $Y$의 위상은 $\mathcal{T}_q$이고, [[quotient-topology|몫위상]]의 (7)에 의해 이산위상에서 나오는 함수가 정하는 위상은 이산위상입니다. 거꾸로 $Y$에 이산위상이 아닌 위상이 주어져 있으면, 이산공간 $X$에서 $Y$로 가는 전사는 모두 연속이지만([[continuous-map|위상공간 사이의 연속함수]]의 (3)) 몫사상은 아닙니다.
:::
