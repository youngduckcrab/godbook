---
title: 몫사상의 보편 성질
title_en: Universal Property of Quotient Maps
aliases: [몫공간의 보편 성질, 몫공간 위의 연속함수, universal property of the quotient topology, universal property of quotient spaces]
kind: theorem
field: topology
msc: ["54B15", "54C05"]
level: undergrad
summary: 몫사상 q 에서 나가는 함수 g 는 g ∘ q 가 연속일 때 정확히 연속이다. q 의 섬유 위에서 상수인 함수 f 는 f = g ∘ q 인 함수 g 를 하나만 정하고, g 가 연속인 것은 f 가 연속인 것과 같다. 몫공간에서는 동치관계와 호환되는 함수가 몫공간 위의 함수를 정하고, 그 함수의 연속·전사·단사를 원래 함수로 판정한다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, image-and-preimage, function-composition, preimage-and-set-operations, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, topological-space, continuous-map, composition-of-continuous-maps, homeomorphism-examples, lower-limit-topology, standard-topology-on-reals, product-topology, maps-into-a-product, topology-examples, quotient-topology, quotient-map, open-or-closed-surjection-is-a-quotient-map]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 보조정리 universal-property-quotients 와 그 증명, content/homeomorphisms.tex:185–201"
    checked: original
    note: "출처의 보조정리는 동치관계 ∼ 를 가진 위상공간 X 와 x ∼ y 이면 f(x) = f(y) 인 f : X → Y 에 대하여 f = g ∘ p 인 g : X/∼ → Y 가 하나뿐이고 g 가 연속인 것은 f 가 연속인 것과 같다고 진술한다. 이 항목의 (3)의 (i)(ii)와 같은 내용이다. 출처의 증명은 g([x]) = f(x) 로 정하고 'The condition on f ensures that g is well-defined' 라고 적는다(190). 이 항목은 그 단계를 operation-on-equivalence-classes 의 (1)로 한다. 유일성(192–196)과 연속의 두 방향(198, 200)은 출처와 같은 길이다. 연속의 뒤쪽 방향에서 출처는 f⁻¹(V) = p⁻¹(g⁻¹(V)) 와 몫위상의 정의를 쓰고(200), 이 항목은 그것을 일반의 몫사상에 대한 (1)로 먼저 진술한 뒤 (3)에 쓴다. 일반의 몫사상에 대한 (1)과 (2)는 출처의 이 절(148–313)에 진술로 나오지 않는다(이 절에서 'if and only if' 가 든 6줄, 'unique' 2건, 'well-defined' 1건을 모두 읽었다). (3)의 (iii)은 일반의 꼴로는 이 절에 없고, 그 특별한 경우(전사 f 와 관계 ∼_f 에서 g(f⁻¹({y})) = y 로 정한 함수는 전단사)는 이 절의 문단(206)에 증명 없이 적혀 있다. 출처의 Proposition closing-the-bag 의 증명(content/compactness.tex:256)은 D^n 의 경계에서 상수인 ψ 에 이 보조정리를 써서 몫공간 위의 연속함수를 얻는다. 예시 '둘째 성분에 기대지 않는 함수'의 둘째 문단이 쓰는 사실(F 가 연속이면 한 성분을 고정한 함수가 연속)은 출처 연습문제 1.17(content/exercises.tex:63)이 보이라고 하는 것이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(한 구간을 모은 몫이 닫힌 사상이지만 열린 사상이 아닌 예, 공집합·한 점을 모을 때의 경계, 몫사상 판정의 두 방향). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 합성은 [[function-composition|함수의 합성]]의 것이다. 몫사상은 [[quotient-map|몫사상]]의 것이고, 표준 몫사상, 몫공간, 섬유는 [[quotient-topology|몫위상]]의 것이다. 동치관계 $\sim$과 "함수가 $\sim$과 호환된다"는 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$, $(Y, \mathcal{T}_Y)$, $(Z, \mathcal{T}_Z)$는 위상공간이다.

1. (몫사상에서 나가는 함수의 연속) $q : X \to Y$가 몫사상이고 $g : Y \to Z$가 함수이면, $g$가 연속인 것은 정확히 $g \circ q : X \to Z$가 연속일 때이다.
2. (섬유 위에서 상수인 함수) $q : X \to Y$가 몫사상이고 $f : X \to Z$가 함수라 하자.
   - (i) $g \circ q = f$인 함수 $g : Y \to Z$가 있는 것은 정확히 다음이 성립할 때이다: 모든 $x, x' \in X$에 대하여 $q(x) = q(x')$이면 $f(x) = f(x')$이다.
   - (ii) (i)의 조건이 성립하면 $g \circ q = f$인 함수 $g : Y \to Z$는 하나뿐이다. 이 $g$는 모든 $x \in X$에서 $g(q(x)) = f(x)$를 만족하고, $g$가 연속인 것은 정확히 $f$가 연속일 때이다.
3. (몫공간) $\sim$이 $X$ 위의 동치관계이고 $q : X \to X/{\sim}$가 표준 몫사상이며, 함수 $f : X \to Z$가 $\sim$과 호환된다고 하자.
   - (i) 함수 $\bar f : X/{\sim} \to Z$로서 모든 $x \in X$에서 $\bar f([x]) = f(x)$인 것이 정확히 하나 있다. 이것은 $\bar f \circ q = f$인 함수 $X/{\sim} \to Z$가 이것 하나뿐이라는 것과 같다.
   - (ii) $\bar f$가 연속인 것은 정확히 $f$가 연속일 때이다.
   - (iii) $\bar f(X/{\sim}) = f(X)$이다. 따라서 $\bar f : X/{\sim} \to Z$가 전사인 것은 정확히 $f : X \to Z$가 전사일 때이다. 또 $\bar f$가 단사인 것은 정확히 모든 $x, x' \in X$에 대하여 $f(x) = f(x')$이면 $x \sim x'$일 때이다.
:::

:::english
Topological spaces, open sets, continuity and composition are as in the corresponding entries. Quotient maps are as in the entry on quotient maps, and canonical quotient maps, quotient spaces and fibres are as in the entry on quotient topologies. Equivalence relations $\sim$ and "a function is compatible with $\sim$" are as in the entry on operations on equivalence classes. Below, $(X, \mathcal{T}_X)$, $(Y, \mathcal{T}_Y)$, $(Z, \mathcal{T}_Z)$ are topological spaces.

1. (Continuity of functions out of a quotient map) If $q : X \to Y$ is a quotient map and $g : Y \to Z$ is a function, then $g$ is continuous exactly when $g \circ q : X \to Z$ is continuous.
2. (Functions constant on fibres) Let $q : X \to Y$ be a quotient map and $f : X \to Z$ a function.
   - (i) There is a function $g : Y \to Z$ with $g \circ q = f$ exactly when the following holds: for all $x, x' \in X$, $q(x) = q(x')$ implies $f(x) = f(x')$.
   - (ii) If the condition of (i) holds, there is only one function $g : Y \to Z$ with $g \circ q = f$. This $g$ satisfies $g(q(x)) = f(x)$ for all $x \in X$, and $g$ is continuous exactly when $f$ is continuous.
3. (Quotient spaces) Let $\sim$ be an equivalence relation on $X$, $q : X \to X/{\sim}$ its canonical quotient map, and $f : X \to Z$ a function compatible with $\sim$.
   - (i) There is exactly one function $\bar f : X/{\sim} \to Z$ with $\bar f([x]) = f(x)$ for all $x \in X$. Equivalently, it is the only function $X/{\sim} \to Z$ with $\bar f \circ q = f$.
   - (ii) $\bar f$ is continuous exactly when $f$ is continuous.
   - (iii) $\bar f(X/{\sim}) = f(X)$. Hence $\bar f : X/{\sim} \to Z$ is surjective exactly when $f : X \to Z$ is surjective. Moreover, $\bar f$ is injective exactly when, for all $x, x' \in X$, $f(x) = f(x')$ implies $x \sim x'$.
:::

## 직관

몫공간의 점은 동치류이고, 몫공간 위의 함수를 정하려면 동치류마다 값을 하나 주어야 합니다. 가장 손쉬운 방법은 원래 공간 위의 함수 $f$를 받아 "동치류 안의 점에서의 값"을 그 동치류의 값으로 삼는 것입니다. 동치류 안의 점들이 모두 같은 값을 가질 때, 곧 $f$가 $\sim$과 호환될 때에만 이 방법이 값을 하나로 정합니다((3)의 (i)).

연속은 따로 확인하지 않아도 됩니다. 몫공간의 열린집합은 역상이 열린 것이므로, $\bar f$의 연속은 $\bar f \circ q = f$의 연속과 같은 말이 됩니다((1)). 비유하자면 몫공간은 접어 붙인 지도이고, 접은 지도 위에 그린 그림이 매끄러운지는 지도를 펴서 펼친 그림이 매끄러운지 보면 됩니다. 접는 것이 $q$, 접은 지도 위의 그림이 $\bar f$, 펼친 그림이 $f$이고, "펴서 보면 된다"가 (1)의 "$g \circ q$가 연속이면 $g$가 연속"에 맞습니다. 이 비유가 통하는 것은 접은 지도의 위상이 펴 놓은 지도에서 읽힌다는 것, 곧 $q$가 몫사상이라는 것 때문입니다. 아래 반례처럼 $q$가 연속인 전사이기만 하면 (1)의 한쪽 방향이 깨질 수 있습니다.

(2)는 같은 것을 동치관계 없이, 몫사상 $q$의 섬유 $q^{-1}(\{y\})$를 동치류 대신 써서 말한 것입니다. 이 함수 $g$는 각 $y$마다 섬유의 점을 하나 "골라" 정하지 않습니다. 순서쌍 $(q(x), f(x))$ 전체의 집합이 처음부터 함수라는 것을 보입니다.

## 증명

:::idea
$(g \circ q)^{-1}(V) = q^{-1}(g^{-1}(V))$이므로, 몫사상의 정의가 $g^{-1}(V)$의 열림을 $(g \circ q)^{-1}(V)$의 열림으로 바꿔 준다. 함수 $g$는 순서쌍 $(q(x), f(x))$ 전체로 정의하고, 그것이 함수라는 것은 $q$가 전사라는 것과 $f$가 섬유에서 상수라는 것에서 나온다.
:::

:::hint
(2)의 (i): $g = \{(q(x), f(x)) : x \in X\}$가 $Y$에서 $Z$로의 함수의 두 조건(존재와 유일)을 만족하는지 봅니다.
:::

:::hint
(3)의 (iii)의 단사: $\bar f([x]) = \bar f([x'])$은 $f(x) = f(x')$과 같은 말이고, $[x] = [x']$은 $x \sim x'$과 같은 말입니다.
:::

:::proof
아래에서 "역상 (4)"처럼 쓴 것은 [[preimage-and-set-operations|역상과 집합의 연산]]의 번호이고, "몫사상 (1)"처럼 쓴 것은 [[quotient-map|몫사상]]의 번호이다.

**(1).** $g$가 연속이라 하자. 몫사상 (2)의 (i)에 의해 $q$는 연속이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $g \circ q$는 연속이다. 거꾸로 $g \circ q$가 연속이라 하고 $V$가 $Z$의 열린집합이라 하자. 역상 (4)에 의해 $(g \circ q)^{-1}(V) = q^{-1}(g^{-1}(V))$이고, 이것은 $X$에서 열린집합이다. $q$가 몫사상이므로, 몫사상의 정의에 의해 $Y$의 부분집합 $g^{-1}(V)$는 $Y$에서 열린집합이다. 따라서 $g$는 연속이다.

**(2).** (i) $g \circ q = f$인 $g$가 있고 $q(x) = q(x')$이라 하자. 그러면 $f(x) = g(q(x)) = g(q(x')) = f(x')$이다([[function-composition|함수의 합성]]).

거꾸로 (i)의 조건이 성립한다고 하자.
$$
\begin{aligned} g = \{&(y, z) \in Y \times Z : \\ &\text{어떤 } x \in X \text{에 대하여} \\ &y = q(x) \text{이고 } z = f(x)\} \end{aligned}
$$
로 둔다. 이것은 $Y \times Z$의 부분집합, 곧 $Y$에서 $Z$로의 관계이다. [[function]]의 두 조건을 확인한다. 존재: $y \in Y$이면 $q$가 몫사상이므로 전사이고, $q(x) = y$인 $x \in X$가 있으며, $(y, f(x)) \in g$이다. 유일: $(y, z) \in g$이고 $(y, z') \in g$이면 $y = q(x)$, $z = f(x)$인 $x$와 $y = q(x')$, $z' = f(x')$인 $x'$이 있다. $q(x) = q(x')$이므로 (i)의 조건에 의해 $f(x) = f(x')$, 곧 $z = z'$이다. 따라서 $g$는 함수 $g : Y \to Z$이다. $x \in X$이면 $(q(x), f(x)) \in g$이므로 $g(q(x)) = f(x)$이고, $g \circ q$와 $f$는 정의역이 $X$이고 모든 점에서 값이 같으므로 [[function]]의 함수의 같음에 의해 $g \circ q = f$이다.

(ii) $g' : Y \to Z$도 $g' \circ q = f$라 하자. $y \in Y$이면 $q$가 전사이므로 $q(x) = y$인 $x \in X$가 있고, $g'(y) = g'(q(x)) = f(x) = g(q(x)) = g(y)$이다. $g'$와 $g$는 정의역이 $Y$이고 모든 점에서 값이 같으므로 $g' = g$이다. $g(q(x)) = f(x)$는 $g \circ q = f$를 점마다 적은 것이다. 끝으로 (1)에 의해 $g$가 연속인 것은 정확히 $g \circ q = f$가 연속일 때이다.

**(3).** (i) $f$가 $\sim$과 호환되므로 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 모든 $x \in X$에서 $\bar f([x]) = f(x)$인 함수 $\bar f : X/{\sim} \to Z$가 정확히 하나 있다. $[x] = q(x)$이므로 $\bar f([x]) = f(x)$가 모든 $x$에서 성립하는 것은 [[function]]의 함수의 같음에 의해 $\bar f \circ q = f$와 같은 말이다.

(ii) [[quotient-map|몫사상]]의 (3)에 의해 $q$는 몫사상이고, (1)을 $g = \bar f$에 쓰면 $\bar f$가 연속인 것은 정확히 $\bar f \circ q = f$가 연속일 때이다.

(iii) $z \in \bar f(X/{\sim})$이면 [[image-and-preimage|상]]의 정의에 의해 $z = \bar f(P)$인 $P \in X/{\sim}$가 있고, 몫집합의 정의에 의해 $P = [x]$인 $x \in X$가 있으므로 $z = \bar f([x]) = f(x) \in f(X)$이다. 거꾸로 $z = f(x)$이면 $z = \bar f([x]) \in \bar f(X/{\sim})$이다. 따라서 $\bar f(X/{\sim}) = f(X)$이고, [[injective-surjective-bijective|전사]]의 정의에 의해 두 함수가 전사인 것은 각각 정확히 이 상이 $Z$일 때이므로 서로 같은 말이다.

단사: $\bar f$가 단사이고 $f(x) = f(x')$이라 하자. $\bar f([x]) = f(x) = f(x') = \bar f([x'])$이므로 $[x] = [x']$이고, [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $x \sim x'$이다. 거꾸로 "$f(x) = f(x')$이면 $x \sim x'$"이라 하고 $\bar f(P) = \bar f(P')$이라 하자. $P = [x]$, $P' = [x']$인 $x, x' \in X$가 있고, $f(x) = \bar f(P) = \bar f(P') = f(x')$이므로 $x \sim x'$이며, 두 동치류가 같을 조건에 의해 $P = [x] = [x'] = P'$이다. 따라서 $\bar f$는 단사이다.
:::

## 예시와 반례

:::example[둘째 성분에 기대지 않는 함수]
$(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$가 위상공간이고 $X_2 \ne \emptyset$이라 합시다. [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (4)에 의해 사영 $\pi_1 : X_1 \times X_2 \to X_1$은 몫사상입니다. $F : X_1 \times X_2 \to Z$가 함수이고 모든 $x \in X_1$, $y, y' \in X_2$에서 $F(x, y) = F(x, y')$이라 합시다. $\pi_1(x, y) = \pi_1(x', y')$은 $x = x'$이라는 뜻이므로, 이때 $F(x, y) = F(x', y')$이고 (2)의 (i)의 조건이 성립합니다. 그래서 $G \circ \pi_1 = F$인 함수 $G : X_1 \to Z$가 하나 있고 $G(x) = F(x, y)$입니다. (2)의 (ii)에 의해 $G$가 연속인 것은 정확히 $F$가 연속일 때입니다.

뒤쪽 방향, 곧 "$F$가 연속이면 $G$가 연속"은 다른 길로도 확인됩니다. $y_0 \in X_2$를 하나 두면 $G(x) = F(x, y_0)$이고, [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (iv)에 의해 $x$를 $F(x, y_0)$로 보내는 함수는 연속입니다. 두 길이 같은 결론을 줍니다.
:::

:::counterexample[연속인 전사에서 나가는 함수]
(1)에서 $q$가 몫사상이라는 가정을 "연속인 전사"로 바꾸면 "$g \circ q$가 연속이면 $g$가 연속"이 깨질 수 있습니다. $q = i_{\mathbb{R}} : \mathbb{R}_l \to \mathbb{R}$와 $g = i_{\mathbb{R}} : \mathbb{R} \to \mathbb{R}_l$을 봅시다. [[homeomorphism-examples|위상동형의 예]]의 (5)에 의해 $q$는 연속인 전단사이고 $g$는 연속이 아닙니다. 그러나 $g \circ q$는 $\mathbb{R}_l$에서 $\mathbb{R}_l$로 가는 항등함수이므로 [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 연속입니다. [[quotient-map|몫사상]]의 (6)의 (ii)에 의해 이 $q$는 몫사상이 아니므로 (1)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[이산공간의 몫공간 위의 함수는 모두 연속인가?]
그렇습니다. $X$에 이산위상을 주고 $\sim$이 $X$ 위의 동치관계라 합시다. $g : X/{\sim} \to Z$가 아무 함수이면 $g \circ q : X \to Z$는 이산위상에서 나가는 함수이므로 [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 연속이고, (1)에 의해 $g$가 연속입니다. [[quotient-topology|몫위상]]의 (7)에 의해 몫위상이 이산위상이라는 것으로도 같은 결론이 나옵니다.
:::

:::check[(3)에서 $f$가 $\sim$과 호환되지 않으면 $\bar f \circ q = f$인 함수 $\bar f$가 있을 수 있는가?]
없습니다. [[quotient-map|몫사상]]의 (3)에 의해 표준 몫사상 $q$는 몫사상이고, [[quotient-topology|몫위상]]의 (5)의 (i)에 의해 $q(x) = q(x')$인 것은 정확히 $x \sim x'$일 때입니다. 그래서 (2)의 (i)의 조건은 "$x \sim x'$이면 $f(x) = f(x')$", 곧 $f$가 $\sim$과 호환된다는 것과 같은 말이고, 호환되지 않으면 (2)의 (i)에 의해 그런 함수가 없습니다.
:::
