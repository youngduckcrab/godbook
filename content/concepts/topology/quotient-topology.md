---
title: 몫위상
title_en: Quotient Topology
aliases: [몫공간, 표준 몫사상, 포화된 집합, 섬유, 몫위상을 준 집합, quotient topology, quotient space, canonical quotient map, saturated set, fibre]
kind: definition
field: topology
msc: ["54B15"]
level: undergrad
summary: 위상공간 X 에서 집합 Y 로 가는 함수 q 에 대하여 역상이 열린집합인 Y 의 부분집합 전체는 Y 위의 위상이고, q 를 연속으로 하는 가장 섬세한 위상이다. q 가 전사이면 이것을 몫위상이라 하고, 동치관계의 몫집합에 표준 몫사상으로 이 위상을 준 것을 몫공간이라 한다. 포화된 집합, 몫공간의 열린집합, 같음 관계와 한 류로 모으는 관계 같은 극단의 경우를 함께 본다.
requires: [set, subset, power-set, set-operations, function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, recursion-theorem, family-of-sets, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, topological-space, topology-examples, closed-set, comparing-topologies, continuous-map, homeomorphism]
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 정의 def-quotient-topology, content/homeomorphisms.tex:159–162; 보조정리 universal-property-quotients 의 진술, content/homeomorphisms.tex:187; 그 절의 Remark, content/homeomorphisms.tex:218–224"
    checked: original
    note: "출처의 정의(159–162)는 동치관계 ∼ 를 가진 위상공간 X 와 p(x) = [x] 인 p : X → X/∼ 에 대하여, p⁻¹(U) 가 열린 U ⊂ X/∼ 를 열린 것으로 하는 위상을 몫위상이라 하고, 그것이 p 를 몫사상으로 만드는 하나뿐인 위상이라고 적는다. 정의의 말투는 'is open if' 이고, 이 항목은 '정확히 ~일 때' 로 적었다. 출처는 그것이 위상이라는 것을 증명하지 않는다. 출처는 p 를 보조정리 universal-property-quotients 의 진술(187)에서 'the canonical surjection p(x) = [x]' 라 부른다. 이 항목의 이름 '표준 몫사상'은 그 말과 몫사상을 합친 것이다. 출처의 Remark(218–224)는 전사 f : X → Y 에 대하여 𝒯_Y = {U ⊂ Y | f⁻¹(U) ∈ 𝒯_X} 를 몫위상이라 부르는 것이 관례라고 적는다. 이 항목의 𝒯_q 는 그 집합족을 전사가 아닌 함수에도 정한 것이고, '몫위상'이라는 이름은 출처처럼 전사일 때에만 쓴다. (1)–(4), (5)의 (ii)(iii), (6)은 출처의 이 절에 진술로 나오지 않는다(이 절 148–313 을 'open', 'closed', 'finest', 'strongest' 로 찾았다). '포화된 집합'(saturated)이라는 말과 그 정의 q⁻¹(q(U)) = U 는 출처 전체에 나오지 않는다(content/ 의 모든 .tex 를 'saturat', 'p^{-1}(p(', 'f^{-1}(f(' 로 찾아 0건). 예시 '세 점 공간에서 두 점을 붙인 몫공간'의 세 점 공간은 출처 연습문제 1.2(content/exercises.tex:13)가 위상을 모두 구하라고 하는 세 점 집합 {a, b, c} 와 같은 대상이다."
  - ref: stacks-project-topology
    loc: "Submersive maps 절, Lemma 08ZK, topology.tex:474–516"
    checked: original
    note: "출처의 Lemma 08ZK 는 위상공간 X 에서 집합 Y 로 가는 전사 f 에 대하여 Y 의 몫위상이 (1) f 를 연속으로 하는 가장 강한 위상, (2) V 가 열린 것은 f⁻¹(V) 가 열린 것과 같다, (3) Z 가 닫힌 것은 f⁻¹(Z) 가 닫힌 것과 같다는 세 문장의 어느 것으로도 특징지어진다고 진술한다. 증명은 {V ⊂ Y | f⁻¹(V) 가 열림} 이 위상임을 역상과 합집합·교집합의 등식으로 보이고, 연속인 위상은 이것에 포함된다는 것과 원문이 f⁻¹(X∖E) = Y∖f⁻¹(E) 로 적은 여집합의 등식(514–515)을 쓴다. f : X → Y 이므로 이 식은 X 와 Y 를 맞바꾼 f⁻¹(Y∖E) = X∖f⁻¹(E) 를 뜻한다. 이 항목의 (1)(2)(3)과 같은 내용이고 증명도 같은 길이다. 출처의 '가장 강한(strongest)'은 이 사이트의 '가장 섬세하다'이다. 출처는 f 가 전사라고 가정하지만 이 항목의 (1)–(3)은 전사가 아닌 함수에서도 성립하고 증명에서도 전사를 쓰지 않는다. 출처의 이 절은 동치관계의 몫집합과 포화된 집합을 다루지 않는다(413–610 을 'equivalence relation', 'saturat', 'class' 로 찾아 0건). 앞 절 Bases 의 Lemma 0D5Q(topology.tex:376–406)는 열린집합족 𝓑 에서 동치관계를 정해 그 동치류의 집합으로 가는 사상 f 를 만들고, 𝓑 의 원소 U 마다 f⁻¹(f(U)) = U 라고 진술한다(386). 이 항목의 포화된 집합의 조건과 같은 식이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(한 구간을 모은 몫이 닫힌 사상이지만 열린 사상이 아닌 예, 공집합·한 점을 모을 때의 경계, 몫사상 판정의 두 방향). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 위상의 조건 (i)–(iii)은 [[topological-space]]의 것이고, 닫힌집합은 [[closed-set]]의 것이며, 이산위상과 밀착위상은 [[topology-examples]]의 것이다. "섬세하다"는 [[comparing-topologies]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이며, 위상동형사상과 열린 사상은 [[homeomorphism|위상동형사상]]의 것이다. 상과 역상은 [[image-and-preimage|상과 역상]]의 것이고, 집합족과 그 합집합은 [[family-of-sets]]의 것이다. 동치관계는 [[equivalence-relation|동치관계]]의 것이고, $x \sim y$, 동치류 $[x]$, 몫집합 $X/{\sim}$는 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$는 위상공간이고, $Y$는 집합이며, $q : X \to Y$는 함수이다.

**함수가 정하는 위상.**
$$
\mathcal{T}_q = \{V \in \mathscr{P}(Y) : q^{-1}(V) \in \mathcal{T}_X\}
$$
로 정한다. 곧 $V \subseteq Y$가 $\mathcal{T}_q$의 원소인 것은 정확히 역상 $q^{-1}(V)$가 $X$에서 열린집합일 때이다. $q : X \to Y$가 전사이면 $\mathcal{T}_q$를 $q$가 $Y$에 정하는 **몫위상**(quotient topology)이라 한다.

**포화된 집합.** $U \subseteq X$가 $q$에 대하여 **포화된 집합**(saturated set)인 것은 정확히 $q^{-1}(q(U)) = U$일 때이다. 포화된 집합이면서 열린집합인 것을 포화된 열린집합, 닫힌집합인 것을 포화된 닫힌집합이라 한다. 또 $y \in Y$에 대하여 역상 $q^{-1}(\{y\})$를 $q$의 $y$ 위의 **섬유**(fibre)라 한다.

**표준 몫사상과 몫공간.** $\sim$이 $X$ 위의 동치관계라 하자. $X$의 각 원소 $x$마다 동치류 $[x]$는 몫집합 $X/{\sim}$의 원소로 정해져 있으므로, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $q = \{(x, [x]) : x \in X\}$는 함수 $q : X \to X/{\sim}$이고 모든 $x \in X$에서 $q(x) = [x]$이다. 이 $q$를 $\sim$의 **표준 몫사상**(canonical quotient map)이라 한다. 아래 (5)의 (i)에 의해 $q : X \to X/{\sim}$는 전사이다. $X/{\sim}$에 표준 몫사상이 정하는 몫위상 $\mathcal{T}_q$를 준 위상공간 $(X/{\sim}, \mathcal{T}_q)$를 $X$의 $\sim$에 대한 **몫공간**(quotient space)이라 한다. 위상을 밝히지 않고 몫집합 $X/{\sim}$를 위상공간이라 하면 이 몫위상을 준 것이다.

다음이 성립한다.

1. (위상이다) $\mathcal{T}_q$는 $Y$ 위의 위상이다. 이것은 $q$가 전사가 아니어도 성립한다.
2. (가장 섬세한 위상) $q : (X, \mathcal{T}_X) \to (Y, \mathcal{T}_q)$는 연속이다. $\mathcal{S}$가 $Y$ 위의 위상이면, $q : (X, \mathcal{T}_X) \to (Y, \mathcal{S})$가 연속인 것은 정확히 $\mathcal{S} \subseteq \mathcal{T}_q$일 때이다. 곧 $\mathcal{T}_q$는 $q$를 연속으로 하는 $Y$ 위의 위상 가운데 가장 섬세하다.
3. (닫힌집합) $F \subseteq Y$가 $(Y, \mathcal{T}_q)$에서 닫힌집합인 것은 정확히 $q^{-1}(F)$가 $X$에서 닫힌집합일 때이다.
4. (포화된 집합)
   - (i) $U \subseteq X$가 $q$에 대하여 포화된 집합인 것은 정확히 $U = q^{-1}(V)$인 $V \subseteq Y$가 있을 때이다. 특히 모든 $V \subseteq Y$에서 $q^{-1}(V)$는 포화된 집합이고, $X$와 $\emptyset$은 포화된 집합이다.
   - (ii) $q : X \to Y$가 전사이면 모든 $V \subseteq Y$에서 $q(q^{-1}(V)) = V$이다.
   - (iii) $U$가 포화된 열린집합이면 $q(U) \in \mathcal{T}_q$이다. $U$가 포화된 닫힌집합이면 $q(U)$는 $(Y, \mathcal{T}_q)$에서 닫힌집합이다.
   - (iv) $q : X \to Y$가 전사이면, $V \subseteq Y$가 $\mathcal{T}_q$의 원소인 것은 정확히 $V = q(U)$인 포화된 열린집합 $U$가 있을 때이고, 이때 $U = q^{-1}(V)$이다.
   - (v) $q$가 단사이면 $X$의 모든 부분집합은 $q$에 대하여 포화된 집합이다.
5. (몫공간) $\sim$이 $X$ 위의 동치관계이고 $q : X \to X/{\sim}$가 표준 몫사상이라 하자.
   - (i) $q : X \to X/{\sim}$는 전사이다. $x, x' \in X$이면 $q(x) = q(x')$인 것은 정확히 $x \sim x'$일 때이다. $P \in X/{\sim}$이면 $q^{-1}(\{P\}) = P$이다. 곧 $P$ 위의 섬유는 동치류 $P$ 자신이다.
   - (ii) $X/{\sim}$는 $X$의 집합족이고, $\mathcal{V} \subseteq X/{\sim}$이면 $q^{-1}(\mathcal{V}) = \bigcup \mathcal{V}$이다. 따라서 $\mathcal{V} \subseteq X/{\sim}$가 몫공간에서 열린집합인 것은 정확히 $\mathcal{V}$에 속한 동치류 전체의 합집합 $\bigcup \mathcal{V}$가 $X$에서 열린집합일 때이고, $\mathcal{V}$가 몫공간에서 닫힌집합인 것은 정확히 $\bigcup \mathcal{V}$가 $X$에서 닫힌집합일 때이다.
   - (iii) $U \subseteq X$가 $q$에 대하여 포화된 집합인 것은 정확히 모든 $x \in U$에서 $[x] \subseteq U$일 때, 곧 $x \in U$이고 $x' \in X$이며 $x \sim x'$이면 $x' \in U$일 때이다.
6. (극단의 경우) $\sim$이 $X$ 위의 동치관계이고 $q : X \to X/{\sim}$가 표준 몫사상이라 하자.
   - (i) (같음 관계) $\sim$이 같음 관계 $\{(x, y) \in X \times X : x = y\}$이면 모든 $x \in X$에서 $[x] = \{x\}$이고, $q : X \to X/{\sim}$는 위상동형사상이다. 따라서 $X \simeq X/{\sim}$이다.
   - (ii) (모두 한 류로) $X \ne \emptyset$이고 $\sim$이 $X \times X$이면 $X/{\sim} = \{X\}$이고 몫위상은 $\{\emptyset, \{X\}\}$이다. 곧 몫공간은 원소가 하나인 공간이다.
   - (iii) (공집합) $X = \emptyset$이면 $X/{\sim} = \emptyset$이고 몫위상은 $\{\emptyset\}$이다.
7. (이산위상과 밀착위상) $\mathcal{T}_X$가 이산위상이면 $\mathcal{T}_q$는 $Y$ 위의 이산위상이다. $\mathcal{T}_X$가 밀착위상이고 $q : X \to Y$가 전사이면 $\mathcal{T}_q$는 $Y$ 위의 밀착위상이다.
:::

:::english
Topological spaces, open sets and the conditions (i)–(iii) for a topology are as in the entry on topological spaces; closed sets, the discrete and indiscrete topologies, "finer", continuity, homeomorphisms and open maps are as in the corresponding entries. Images and preimages, families of sets and their unions are as before. Equivalence relations, $x \sim y$, equivalence classes $[x]$ and the quotient set $X/{\sim}$ are as in the entry on operations on equivalence classes. Below, $(X, \mathcal{T}_X)$ is a topological space, $Y$ is a set and $q : X \to Y$ is a function.

**The topology determined by a function.** Put
$$
\mathcal{T}_q = \{V \in \mathscr{P}(Y) : q^{-1}(V) \in \mathcal{T}_X\}.
$$
Thus $V \subseteq Y$ belongs to $\mathcal{T}_q$ exactly when the preimage $q^{-1}(V)$ is open in $X$. If $q : X \to Y$ is surjective, $\mathcal{T}_q$ is called the **quotient topology** on $Y$ determined by $q$.

**Saturated sets.** A set $U \subseteq X$ is **saturated** with respect to $q$ exactly when $q^{-1}(q(U)) = U$. A saturated set that is open is called a saturated open set, and one that is closed a saturated closed set. For $y \in Y$, the preimage $q^{-1}(\{y\})$ is called the **fibre** of $q$ over $y$.

**The canonical quotient map and the quotient space.** Let $\sim$ be an equivalence relation on $X$. For each $x \in X$ the class $[x]$ is a determined element of the quotient set $X/{\sim}$, so by (1) of the recursion theorem $q = \{(x, [x]) : x \in X\}$ is a function $q : X \to X/{\sim}$ with $q(x) = [x]$ for all $x \in X$. This $q$ is called the **canonical quotient map** of $\sim$. By (5)(i) below, $q : X \to X/{\sim}$ is surjective. The topological space $(X/{\sim}, \mathcal{T}_q)$, where $X/{\sim}$ carries the quotient topology determined by the canonical quotient map, is called the **quotient space** of $X$ by $\sim$. When the quotient set $X/{\sim}$ is called a topological space without naming a topology, it carries this quotient topology.

The following hold.

1. (It is a topology) $\mathcal{T}_q$ is a topology on $Y$. This holds even if $q$ is not surjective.
2. (The finest topology) $q : (X, \mathcal{T}_X) \to (Y, \mathcal{T}_q)$ is continuous. If $\mathcal{S}$ is a topology on $Y$, then $q : (X, \mathcal{T}_X) \to (Y, \mathcal{S})$ is continuous exactly when $\mathcal{S} \subseteq \mathcal{T}_q$. That is, $\mathcal{T}_q$ is the finest topology on $Y$ making $q$ continuous.
3. (Closed sets) A set $F \subseteq Y$ is closed in $(Y, \mathcal{T}_q)$ exactly when $q^{-1}(F)$ is closed in $X$.
4. (Saturated sets)
   - (i) A set $U \subseteq X$ is saturated with respect to $q$ exactly when $U = q^{-1}(V)$ for some $V \subseteq Y$. In particular $q^{-1}(V)$ is saturated for every $V \subseteq Y$, and $X$ and $\emptyset$ are saturated.
   - (ii) If $q : X \to Y$ is surjective, then $q(q^{-1}(V)) = V$ for every $V \subseteq Y$.
   - (iii) If $U$ is a saturated open set, then $q(U) \in \mathcal{T}_q$. If $U$ is a saturated closed set, then $q(U)$ is closed in $(Y, \mathcal{T}_q)$.
   - (iv) If $q : X \to Y$ is surjective, then $V \subseteq Y$ belongs to $\mathcal{T}_q$ exactly when $V = q(U)$ for some saturated open set $U$, and in that case $U = q^{-1}(V)$.
   - (v) If $q$ is injective, then every subset of $X$ is saturated with respect to $q$.
5. (Quotient spaces) Let $\sim$ be an equivalence relation on $X$ and $q : X \to X/{\sim}$ its canonical quotient map.
   - (i) $q : X \to X/{\sim}$ is surjective. For $x, x' \in X$, $q(x) = q(x')$ exactly when $x \sim x'$. If $P \in X/{\sim}$, then $q^{-1}(\{P\}) = P$. That is, the fibre over $P$ is the class $P$ itself.
   - (ii) $X/{\sim}$ is a family of subsets of $X$, and $q^{-1}(\mathcal{V}) = \bigcup \mathcal{V}$ for $\mathcal{V} \subseteq X/{\sim}$. Hence $\mathcal{V} \subseteq X/{\sim}$ is open in the quotient space exactly when the union $\bigcup \mathcal{V}$ of the classes in $\mathcal{V}$ is open in $X$, and $\mathcal{V}$ is closed in the quotient space exactly when $\bigcup \mathcal{V}$ is closed in $X$.
   - (iii) A set $U \subseteq X$ is saturated with respect to $q$ exactly when $[x] \subseteq U$ for every $x \in U$, that is, when $x \in U$, $x' \in X$ and $x \sim x'$ imply $x' \in U$.
6. (Extreme cases) Let $\sim$ be an equivalence relation on $X$ and $q : X \to X/{\sim}$ its canonical quotient map.
   - (i) (Equality) If $\sim$ is the equality relation $\{(x, y) \in X \times X : x = y\}$, then $[x] = \{x\}$ for every $x \in X$ and $q : X \to X/{\sim}$ is a homeomorphism. Hence $X \simeq X/{\sim}$.
   - (ii) (Everything in one class) If $X \ne \emptyset$ and $\sim$ is $X \times X$, then $X/{\sim} = \{X\}$ and the quotient topology is $\{\emptyset, \{X\}\}$. That is, the quotient space has exactly one element.
   - (iii) (The empty set) If $X = \emptyset$, then $X/{\sim} = \emptyset$ and the quotient topology is $\{\emptyset\}$.
7. (Discrete and indiscrete topologies) If $\mathcal{T}_X$ is the discrete topology, then $\mathcal{T}_q$ is the discrete topology on $Y$. If $\mathcal{T}_X$ is the indiscrete topology and $q : X \to Y$ is surjective, then $\mathcal{T}_q$ is the indiscrete topology on $Y$.
:::

## 직관

몫공간은 $X$의 점들을 동치류마다 하나로 붙여 만든 공간입니다. 붙인 점 하나는 $X$의 동치류 하나이고, 몫공간의 부분집합은 동치류들을 모은 것입니다(하나도 모으지 않은 공집합과 끝없이 많이 모은 것도 들어갑니다). 그런 모음을 열린 것으로 부르는 기준은 하나뿐입니다. 모은 동치류들을 다시 풀어 $X$의 점으로 늘어놓았을 때, 곧 합집합 $\bigcup \mathcal{V}$가 $X$에서 열려 있으면 열린 것으로 봅니다((5)의 (ii)).

비유하자면 학생들이 반으로 나뉘어 있고, 학교는 반 단위로만 일을 정한다고 합시다. "몇 개 반을 묶은 것"이 정식 모임이 되는 것은 그 반들의 학생을 모두 모았을 때 원래 명부에서 정식 모임일 때입니다. 학생이 $X$의 점, 반이 동치류, 원래 명부의 정식 모임이 $X$의 열린집합, 반을 묶은 것이 몫공간의 부분집합에 맞습니다. 이 비유에서 "반을 묶은 것"은 언제나 반 전체를 단위로 하므로, 한 반의 학생 일부만 담은 집합은 반들의 묶음을 풀어 얻을 수 없습니다. 풀어서 얻을 수 있는 집합, 곧 반을 통째로만 담은 $X$의 부분집합이 포화된 집합입니다((5)의 (iii)).

몫위상은 역상이 열려 있기만 하면 열린 것으로 쳐 주므로, $q$를 연속으로 하는 한도에서 열린집합을 가장 많이 둔 위상입니다((2)). 하나라도 더 두면 그 집합의 역상이 열려 있지 않아 $q$가 연속이 아니게 됩니다. 그래서 같음 관계처럼 아무것도 붙이지 않으면 원래 공간과 위상동형인 공간이 되고((6)의 (i)), 공집합이 아닌 공간의 모든 점을 한 류로 붙이면 점 하나만 남습니다((6)의 (ii)).

## 성질의 증명

:::proof
아래에서 "역상 (1)"처럼 쓴 것은 [[preimage-and-set-operations|역상과 집합의 연산]]의 번호이다.

**(1).** 위상의 조건을 차례로 확인한다. 역상 (7)에 의해 $q^{-1}(\emptyset) = \emptyset$이고 $q^{-1}(Y) = X$이며, 조건 (i)에 의해 둘 다 $\mathcal{T}_X$의 원소이므로 $\emptyset \in \mathcal{T}_q$이고 $Y \in \mathcal{T}_q$이다. $\mathcal{U} \subseteq \mathcal{T}_q$라 하자. 역상 (2)에 의해 $\{q^{-1}(V) : V \in \mathcal{U}\}$는 $X$의 집합족이고 $q^{-1}\bigl(\bigcup \mathcal{U}\bigr) = \bigcup \{q^{-1}(V) : V \in \mathcal{U}\}$이다. 이 집합족의 원소는 어떤 $V \in \mathcal{U}$에 대한 $q^{-1}(V)$이고, $V \in \mathcal{T}_q$이므로 $q^{-1}(V) \in \mathcal{T}_X$이다. 따라서 이 집합족은 $\mathcal{T}_X$의 부분집합이고, 조건 (ii)에 의해 그 합집합 $q^{-1}\bigl(\bigcup \mathcal{U}\bigr)$는 $\mathcal{T}_X$의 원소이다. 곧 $\bigcup \mathcal{U} \in \mathcal{T}_q$이다. $\mathcal{U} = \emptyset$이어도 같다. 끝으로 $U, V \in \mathcal{T}_q$이면 역상 (1)의 (v)에 의해 $q^{-1}(U \cap V) = q^{-1}(U) \cap q^{-1}(V)$이고, 조건 (iii)에 의해 이것은 $\mathcal{T}_X$의 원소이므로 $U \cap V \in \mathcal{T}_q$이다. 이 과정에서 $q$가 전사라는 것은 쓰지 않았다.

**(2).** $V \in \mathcal{T}_q$이면 $\mathcal{T}_q$의 정의에 의해 $q^{-1}(V) \in \mathcal{T}_X$이므로, [[continuous-map|연속]]의 정의에 의해 $q : (X, \mathcal{T}_X) \to (Y, \mathcal{T}_q)$는 연속이다. $\mathcal{S}$가 $Y$ 위의 위상이라 하자. $q : (X, \mathcal{T}_X) \to (Y, \mathcal{S})$가 연속이면 모든 $V \in \mathcal{S}$에서 $q^{-1}(V) \in \mathcal{T}_X$이므로 $V \in \mathcal{T}_q$이고, 곧 $\mathcal{S} \subseteq \mathcal{T}_q$이다. 거꾸로 $\mathcal{S} \subseteq \mathcal{T}_q$이면 모든 $V \in \mathcal{S}$에서 $V \in \mathcal{T}_q$이므로 $q^{-1}(V) \in \mathcal{T}_X$이고, $q$는 연속이다. (1)에 의해 $\mathcal{T}_q$ 자신은 $q$를 연속으로 하는 위상이고, $q$를 연속으로 하는 모든 위상 $\mathcal{S}$에서 $\mathcal{S} \subseteq \mathcal{T}_q$이므로, [[comparing-topologies]]의 정의에 의해 $\mathcal{T}_q$는 그런 위상 가운데 가장 섬세하다.

**(3).** $F \subseteq Y$라 하자. [[closed-set]]의 정의에 의해 $F$가 $(Y, \mathcal{T}_q)$에서 닫힌집합인 것은 정확히 $Y - F \in \mathcal{T}_q$일 때, 곧 $q^{-1}(Y - F) \in \mathcal{T}_X$일 때이다. 역상 (3)에 의해 $q^{-1}(Y - F) = X - q^{-1}(F)$이고, 닫힌집합의 정의에 의해 $X - q^{-1}(F) \in \mathcal{T}_X$인 것은 정확히 $q^{-1}(F)$가 $X$에서 닫힌집합일 때이다.

**(4).** (i) $U$가 포화된 집합이면 $V = q(U)$로 두어 $U = q^{-1}(V)$이다. 거꾸로 $U = q^{-1}(V)$인 $V \subseteq Y$가 있다고 하자. 역상 (1)의 (iii)에 의해 $U \subseteq q^{-1}(q(U))$이다. 역상 (1)의 (vi)에 의해 $q(U) = q(q^{-1}(V)) \subseteq V$이고, 역상 (7)에 의해 $q^{-1}(q(U)) \subseteq q^{-1}(V) = U$이다. 따라서 $q^{-1}(q(U)) = U$이다. 역상 (7)에 의해 $X = q^{-1}(Y)$이고 $\emptyset = q^{-1}(\emptyset)$이므로 둘 다 포화된 집합이다.

(ii) 역상 (1)의 (vi)에 의해 $q(q^{-1}(V)) \subseteq V$이다. $y \in V$라 하자. $q : X \to Y$가 전사이므로 $q(x) = y$인 $x \in X$가 있고, $q(x) \in V$이므로 [[image-and-preimage|역상]]의 정의에 의해 $x \in q^{-1}(V)$이며, [[image-and-preimage|상]]의 정의에 의해 $y = q(x) \in q(q^{-1}(V))$이다. 따라서 $q(q^{-1}(V)) = V$이다.

(iii) $U$가 포화된 열린집합이면 $q^{-1}(q(U)) = U \in \mathcal{T}_X$이므로 $\mathcal{T}_q$의 정의에 의해 $q(U) \in \mathcal{T}_q$이다. $U$가 포화된 닫힌집합이면 $q^{-1}(q(U)) = U$가 $X$에서 닫힌집합이므로 (3)에 의해 $q(U)$는 $(Y, \mathcal{T}_q)$에서 닫힌집합이다.

(iv) $V = q(U)$이고 $U$가 포화된 열린집합이면 (iii)에 의해 $V \in \mathcal{T}_q$이고, $q^{-1}(V) = q^{-1}(q(U)) = U$이다. 거꾸로 $V \in \mathcal{T}_q$이면 $U = q^{-1}(V)$는 $X$에서 열린집합이고, (i)에 의해 포화된 집합이며, (ii)에 의해 $q(U) = q(q^{-1}(V)) = V$이다.

(v) $q$가 단사이고 $U \subseteq X$라 하자. 역상 (1)의 (iii)에 의해 $U \subseteq q^{-1}(q(U))$이다. $x \in q^{-1}(q(U))$이면 $q(x) \in q(U)$이므로 상의 정의에 의해 $q(x) = q(u)$인 $u \in U$가 있고, [[injective-surjective-bijective|단사]]의 동치 꼴에 의해 $x = u \in U$이다. 따라서 $q^{-1}(q(U)) = U$이다.

**(5).** 아래에서 반사성, 대칭성, 추이성은 [[equivalence-relation|동치관계]]의 세 조건이다.

(i) $P \in X/{\sim}$이면 몫집합의 정의에 의해 $P = [p]$인 $p \in X$가 있고, $q(p) = [p] = P$이다. 따라서 $q : X \to X/{\sim}$는 전사이다. $x, x' \in X$이면 $q(x) = q(x')$은 $[x] = [x']$이라는 뜻이고, [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 이것은 정확히 $x \sim x'$일 때이다. $P \in X/{\sim}$에 대한 $q^{-1}(\{P\}) = P$는 아래 (ii)를 $\mathcal{V} = \{P\}$에 쓰면 나온다. [[family-of-sets]]의 (3)에 의해 $\bigcup \{P\} = P$이기 때문이다.

(ii) $X/{\sim}$의 원소는 어떤 $p \in X$에 대한 $[p]$이고, [[equivalence-class|동치류]]의 정의에 의해 $[p] = \{x \in X : x \sim p\}$는 $X$의 부분집합이다. 따라서 $X/{\sim} \subseteq \mathscr{P}(X)$, 곧 $X/{\sim}$는 $X$의 집합족이고, 그 부분집합 $\mathcal{V}$도 $X$의 집합족이다. $x \in X$라 하자. $x \in q^{-1}(\mathcal{V})$이면 $[x] \in \mathcal{V}$이고, 반사성에 의해 $x \sim x$이므로 $x \in [x]$이며, 따라서 $x \in \bigcup \mathcal{V}$이다. 거꾸로 $x \in \bigcup \mathcal{V}$이면 $x \in P$인 $P \in \mathcal{V}$가 있다. $P = [p]$인 $p \in X$가 있고 $x \sim p$이므로, 두 동치류가 같을 조건에 의해 $[x] = [p] = P \in \mathcal{V}$이고 $x \in q^{-1}(\mathcal{V})$이다. 따라서 $q^{-1}(\mathcal{V}) = \bigcup \mathcal{V}$이다. 몫공간의 위상은 $\mathcal{T}_q$이므로, $\mathcal{V}$가 열린집합인 것은 정의에 의해 정확히 $q^{-1}(\mathcal{V}) = \bigcup \mathcal{V}$가 $X$에서 열린집합일 때이고, 닫힌집합인 것은 (3)에 의해 정확히 $\bigcup \mathcal{V}$가 $X$에서 닫힌집합일 때이다.

(iii) $U$가 포화된 집합이고 $x \in U$, $x \sim x'$이라 하자. (i)에 의해 $q(x') = q(x) \in q(U)$이므로 $x' \in q^{-1}(q(U)) = U$이다. 거꾸로 $x \in U$이고 $x \sim x'$이면 $x' \in U$라 하자. 역상 (1)의 (iii)에 의해 $U \subseteq q^{-1}(q(U))$이다. $x' \in q^{-1}(q(U))$이면 $q(x') = q(x)$인 $x \in U$가 있고, (i)에 의해 $x' \sim x$이며, 대칭성에 의해 $x \sim x'$이므로 $x' \in U$이다. 따라서 $U$는 포화된 집합이다. 끝으로, $[x] \subseteq U$라는 것은 $x' \sim x$인 모든 $x' \in X$가 $U$에 든다는 것이고, 대칭성에 의해 $x' \sim x$와 $x \sim x'$은 같은 말이므로, 두 조건은 같은 말이다.

**(6).** (i) 같음 관계는 반사적, 대칭적, 추이적이므로 동치관계이다. $x \in X$이면 $[x] = \{y \in X : y = x\} = \{x\}$이다. (5)의 (i)에 의해 $q(x) = q(x')$이면 $x \sim x'$, 곧 $x = x'$이므로 $q$는 단사이고, (5)의 (i)에 의해 $q : X \to X/{\sim}$는 전사이므로 전단사이다. (2)에 의해 $q$는 연속이다. $U$가 $X$의 열린집합이면 (4)의 (v)에 의해 $U$는 포화된 열린집합이고, (4)의 (iii)에 의해 $q(U)$는 몫공간에서 열린집합이다. 따라서 $q$는 열린 사상이고, [[homeomorphism|위상동형사상]]의 (1)에 의해 연속인 전단사이면서 열린 사상인 $q$는 위상동형사상이다.

(ii) $X \times X$는 $X$ 위의 관계이고, 모든 순서쌍을 담으므로 반사적, 대칭적, 추이적이다. $x \in X$이면 $[x] = \{y \in X : (y, x) \in X \times X\} = X$이다. $X \ne \emptyset$이므로 $x_0 \in X$가 있고 $X = [x_0] \in X/{\sim}$이며, $X/{\sim}$의 원소는 모두 어떤 $x$에 대한 $[x] = X$이므로 $X/{\sim} = \{X\}$이다. $\mathscr{P}(\{X\}) = \{\emptyset, \{X\}\}$이고 (1)에 의해 몫위상은 위상의 조건 (i)에 따라 $\emptyset$과 $\{X\}$를 둘 다 원소로 가지므로 $\{\emptyset, \{X\}\}$이다.

(iii) $X = \emptyset$이면 $X/{\sim} = \{[a] : a \in X\}$에는 원소가 없으므로 $X/{\sim} = \emptyset$이다. [[topological-space]]의 공집합 단락에 의해 $\emptyset$ 위의 위상은 $\{\emptyset\}$ 하나뿐이고, (1)에 의해 몫위상은 이것이다.

**(7).** $\mathcal{T}_X = \mathscr{P}(X)$이면 모든 $V \subseteq Y$에서 $q^{-1}(V) \in \mathscr{P}(X) = \mathcal{T}_X$이므로 $\mathcal{T}_q = \mathscr{P}(Y)$이고, 이것은 [[topology-examples]]의 (1)의 이산위상이다. $\mathcal{T}_X = \{\emptyset, X\}$이고 $q : X \to Y$가 전사라 하자. (1)과 위상의 조건 (i)에 의해 $\{\emptyset, Y\} \subseteq \mathcal{T}_q$이다. $V \in \mathcal{T}_q$이면 $q^{-1}(V)$는 $\emptyset$이거나 $X$이다. $q^{-1}(V) = \emptyset$이면 (4)의 (ii)와 역상 (5)에 의해 $V = q(q^{-1}(V)) = q(\emptyset) = \emptyset$이고, $q^{-1}(V) = X$이면 $V = q(X) = q(q^{-1}(Y)) = Y$이다. 따라서 $\mathcal{T}_q = \{\emptyset, Y\}$이고, 이것은 [[topology-examples]]의 (2)의 밀착위상이다.
:::

## 예시와 반례

:::example[세 점 공간에서 두 점을 붙인 몫공간]
$X = \{1, 2, 3\}$에 [[topology-examples]]의 (8)의 (ii)의 위상 $\mathcal{T}_X = \{\emptyset, \{2\}, \{1, 2\}, \{2, 3\}, X\}$를 주고, $1$과 $2$를 붙이는 동치관계 $\sim$을 생각합니다(곧 $x \sim y$는 $x = y$이거나 $\{x, y\} = \{1, 2\}$일 때입니다). 동치류는 $P = \{1, 2\}$와 $Q = \{3\}$이고 $X/{\sim} = \{P, Q\}$입니다. $X/{\sim}$의 부분집합 넷을 (5)의 (ii)로 하나씩 따지면 다음과 같습니다.

- $\emptyset$: 합집합은 $\emptyset$이고 열려 있습니다.
- $\{P\}$: 합집합은 $\{1, 2\}$이고 $\mathcal{T}_X$의 원소입니다.
- $\{Q\}$: 합집합은 $\{3\}$이고 $\mathcal{T}_X$의 원소가 아닙니다.
- $\{P, Q\}$: 합집합은 $X$이고 열려 있습니다.

따라서 몫위상은 $\{\emptyset, \{P\}, \{P, Q\}\}$입니다. $X$의 열린집합 가운데 $\{2\}$와 $\{2, 3\}$은 포화된 집합이 아닙니다. 예컨대 $2 \in \{2\}$이고 $2 \sim 1$인데 $1 \notin \{2\}$이므로 (5)의 (iii)의 조건이 깨집니다. 포화된 열린집합은 $\emptyset$, $\{1, 2\}$, $X$뿐이고, 그 상 $\emptyset$, $\{P\}$, $\{P, Q\}$가 (4)의 (iv)대로 몫위상의 원소 전부입니다.
:::

:::counterexample[전사가 아닌 함수가 정하는 위상]
(7)의 둘째 문장에서 전사라는 가정은 뺄 수 없습니다. $X = \{0\}$에 밀착위상 $\{\emptyset, X\}$를 주고(원소가 하나이므로 [[topology-examples]]의 (3)에 의해 이것은 이산위상이기도 합니다), $Y = \{0, 1\}$, $q(0) = 0$으로 정한 $q : X \to Y$를 봅니다. $q^{-1}(\{1\}) = \emptyset$과 $q^{-1}(\{0\}) = X$가 모두 $\mathcal{T}_X$의 원소이고, $q^{-1}(\emptyset) = \emptyset$, $q^{-1}(Y) = X$도 그렇습니다. 따라서 $\mathcal{T}_q = \mathscr{P}(Y)$이고(이것은 (7)의 첫 문장과 맞습니다), $Y$에 서로 다른 두 점 $0$, $1$이 있으므로 [[topology-examples]]의 (3)에 의해 이 위상은 밀착위상이 아닙니다. 상 $q(X) = \{0\}$ 밖의 점 $1$은 역상이 언제나 비어 있어서 아무 제약도 받지 않기 때문입니다.
:::

## 확인 질문

:::check[$X = \{1, 2, 3\}$에 이산위상을 주고 동치류가 $\{1, 3\}$과 $\{2\}$인 동치관계로 몫공간을 만들면 몫위상은 무엇인가?]
(7)에 의해 몫위상은 $X/{\sim} = \{\{1, 3\}, \{2\}\}$ 위의 이산위상, 곧 $X/{\sim}$의 부분집합 네 개 전체입니다. 이산위상에서는 모든 부분집합이 열려 있으므로, 어떤 동치류를 모아 합집합을 만들어도 $X$에서 열려 있기 때문입니다.
:::

:::check[$\sim$이 $X$ 위의 동치관계이고 $\mathcal{T}_X$가 밀착위상일 때, 포화된 열린집합은 무엇인가?]
열린집합은 $\emptyset$과 $X$뿐이고, (4)의 (i)에 의해 둘 다 포화된 집합입니다. 따라서 포화된 열린집합은 정확히 $\emptyset$과 $X$입니다. 이것은 (7)과 맞습니다. 표준 몫사상은 전사이므로((5)의 (i)) 몫위상은 밀착위상이고, 그 원소 $\emptyset$, $X/{\sim}$는 각각 $q(\emptyset)$, $q(X)$입니다.
:::
