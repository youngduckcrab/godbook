---
title: 몫사상과 몫공간
title_en: Quotient Maps and Quotient Spaces
aliases: [섬유의 동치관계, 몫사상이 정하는 몫공간, quotient map and quotient space, equivalence relation of fibres]
kind: theorem
field: topology
msc: ["54B15"]
level: undergrad
summary: 전사 q 의 섬유로 동치관계를 정하면 그 몫집합에서 공역으로 가는 전단사가 하나 정해진다. q 가 몫사상인 것은 정확히 이 전단사가 위상동형사상일 때이다. 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전사는 몫사상이므로 그 섬유로 만든 몫공간은 공역과 위상동형이고, 주어진 동치관계가 어떤 연속 전사의 섬유와 같으면 그 몫공간을 공역으로 알아볼 수 있다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, image-and-preimage, function-composition, preimage-and-set-operations, relation, equivalence-relation, equivalence-class, operation-on-equivalence-classes, topological-space, topology-examples, continuous-map, homeomorphism, homeomorphism-examples, lower-limit-topology, standard-topology-on-reals, product-topology, compact-space, hausdorff-space, continuous-image-of-compact, quotient-topology, quotient-map, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 문단과 Proposition quotients-are-equivalence-classes 와 그 증명, content/homeomorphisms.tex:202–217; 그 뒤의 Remark, content/homeomorphisms.tex:218–224"
    checked: original
    note: "출처의 문단(204–206)은 전사 f 에 대하여 x ∼_f x′ 을 f(x) = f(x′) 으로 정하고, 동치류가 정확히 y ∈ Y 에 대한 f⁻¹({y}) 이며 g(f⁻¹({y})) = y 로 정한 g : X/∼_f → Y 가 전단사이고 f = g ∘ p 라고 적는다(증명 없음). 이 항목의 (1)과 (2)이고, 기호 ∼_q 는 출처의 ∼_f 를 이 강의의 글자로 옮긴 것이다. 출처의 Proposition(207–210)은 f 가 몫사상이면 g 가 위상동형사상이라는 한 방향만 진술한다. 이 항목의 (3)은 거꾸로도 진술하고, 거꾸로는 quotient-map 의 (3), (4)의 (i), (5)의 (i)로 증명한다. 앞 방향의 증명(211–216)은 출처와 같은 길이다(V 가 열려 있으면 p⁻¹(V) = f⁻¹(g(V)) 가 열려 있으므로 g(V) 가 열려 있다). 출처는 그 증명에서 V = g⁻¹(U) 로 다시 쓰는 단계에 g 가 전단사라는 것을 따로 적지 않고 쓰고, 이 항목은 그것을 quotient-topology 의 (4)의 (v)(단사이면 모든 부분집합이 포화된 집합)로 적는다. 출처의 Remark(218–224)는 전사 f 에 몫위상 𝒯_Y 를 주면 Y 가 X/∼_f 와 위상동형이라고 적는다. 이 항목의 (3)을 quotient-map 의 (3)과 함께 쓴 것과 같은 내용이다. (4)와 (5)는 출처의 이 절에 진술로 나오지 않지만, 출처는 예 circle-from-interval(225–228)에서 이 Proposition 을 쓰려면 f 가 몫사상이라는 것을 보여야 한다고 적고, 그 증명을 Proposition closing-the-bag 으로 미룬다. 확인 질문 '(4)에서 $Y$가 하우스도르프 공간이라는 가정을 빼면 $\\bar q$는 여전히 위상동형사상인가?'의 항등함수는 출처 연습문제 1.3(content/exercises.tex:14)이 연속일 조건을 묻는 항등함수 (X, 𝒯₁) → (X, 𝒯₂)의 한 경우이다. 반례 '몫사상이 아닌 연속 전사가 주는 연속 전단사'의 ℝ_l 은 출처의 예 lower-limit-topology(content/topological-spaces.tex:166–173)의 공간이고, 출처의 Lemma(content/topological-spaces.tex:179–188)는 그 위상이 보통 위상보다 진짜로 섬세하다고 증명한다."
  - ref: fuglede-basic-topology
    loc: "Compactness in ℝⁿ 절의 Proposition closing-the-bag 의 증명, content/compactness.tex:247–274"
    checked: original
    note: "출처의 증명은 콤팩트 공간의 몫공간이 콤팩트이고 S^n 이 하우스도르프라는 것을 들어, 몫공간에서 S^n 으로 가는 연속 전단사를 만들면 위상동형사상이라는 길을 잡는다(248–250, 256). 이 항목의 (4)와 (5)의 마지막 문장과 같은 발상이다. 출처는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전단사의 위상동형 판정을 쓰고, 이 항목의 (4)는 q 가 몫사상이라는 것(open-or-closed-surjection-is-a-quotient-map 의 (3))과 (3)을 쓴다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(한 구간을 모은 몫이 닫힌 사상이지만 열린 사상이 아닌 예, 공집합·한 점을 모을 때의 경계, 몫사상 판정의 두 방향). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간은 [[topological-space]]의 것이고, 연속, 위상동형사상, $\simeq$는 [[continuous-map|위상공간 사이의 연속함수]]와 [[homeomorphism|위상동형사상]]의 것이다. 콤팩트 공간은 [[compact-space]]의 것이고 하우스도르프 공간은 [[hausdorff-space]]의 것이다. 몫사상은 [[quotient-map|몫사상]]의 것이고, 표준 몫사상, 몫공간, 포화된 집합, 섬유는 [[quotient-topology|몫위상]]의 것이다. 동치관계와 동치류, 몫집합은 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이고, $\bar f$는 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)의 것이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이고 $q : X \to Y$는 전사인 함수이다.

**섬유의 관계.** $X$ 위의 관계
$$
\begin{aligned} {\sim_q} = \{&(x, x') \in X \times X : \\ &q(x) = q(x')\} \end{aligned}
$$
를 $q$의 **섬유의 관계**라 한다. 곧 $x \sim_q x'$인 것은 정확히 $q(x) = q(x')$일 때이다. 아래 (1)에 의해 이것은 동치관계이고, $X/{\sim_q}$에는 몫위상을 주며, 그 표준 몫사상을 $p : X \to X/{\sim_q}$라 쓴다.

1. (동치류는 섬유이다) $\sim_q$는 $X$ 위의 동치관계이고, 모든 $x \in X$에서 $[x] = q^{-1}(\{q(x)\})$이다. 집합 $P$가 $X/{\sim_q}$의 원소인 것은 정확히 $P = q^{-1}(\{y\})$인 $y \in Y$가 있을 때이다.
2. (섬유와 점의 짝) $q$는 $\sim_q$와 호환되고, 그 $\bar q : X/{\sim_q} \to Y$, 곧 모든 $x \in X$에서 $\bar q([x]) = q(x)$인 하나뿐인 함수는 전단사이며 $\bar q \circ p = q$이다. 모든 $y \in Y$에서 $\bar q(q^{-1}(\{y\})) = y$이다. $q$가 연속이면 $\bar q$는 연속이다.
3. (몫사상의 판정) $q$가 몫사상인 것은 정확히 $\bar q$가 위상동형사상일 때이다. 따라서 $q$가 몫사상이면 $X/{\sim_q} \simeq Y$이다.
4. (콤팩트에서 하우스도르프로) $X$가 콤팩트이고 $Y$가 하우스도르프 공간이며 $q$가 연속이면, $q$는 몫사상이고 $\bar q$는 위상동형사상이다. 따라서 $X/{\sim_q} \simeq Y$이다.
5. (주어진 동치관계를 알아보기) $\sim$이 $X$ 위의 동치관계이고 $f : X \to Y$가 연속인 전사이며, 모든 $x, x' \in X$에서 $x \sim x'$인 것이 정확히 $f(x) = f(x')$일 때라 하자. 그러면 $\sim$과 $\sim_f$는 같은 관계이고, 모든 $x \in X$에서 $\bar f([x]) = f(x)$인 하나뿐인 함수 $\bar f : X/{\sim} \to Y$는 연속인 전단사이다. $f$가 몫사상이면 $\bar f$는 위상동형사상이고 $X/{\sim} \simeq Y$이다. 특히 $X$가 콤팩트이고 $Y$가 하우스도르프 공간이면 $\bar f$는 위상동형사상이고 $X/{\sim} \simeq Y$이다.
:::

:::english
Topological spaces, continuity, homeomorphisms, $\simeq$, compact spaces and Hausdorff spaces are as in the corresponding entries. Quotient maps are as in the entry on quotient maps, and canonical quotient maps, quotient spaces, saturated sets and fibres are as in the entry on quotient topologies. Equivalence relations, equivalence classes and quotient sets are as in the entry on operations on equivalence classes, and $\bar f$ is as in (3) of the entry on the universal property of quotient maps. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces and $q : X \to Y$ is a surjective function.

**The relation of fibres.** The relation
$$
\begin{aligned} {\sim_q} = \{&(x, x') \in X \times X : \\ &q(x) = q(x')\} \end{aligned}
$$
on $X$ is called the **relation of fibres** of $q$. Thus $x \sim_q x'$ exactly when $q(x) = q(x')$. By (1) below it is an equivalence relation; $X/{\sim_q}$ carries the quotient topology, and its canonical quotient map is written $p : X \to X/{\sim_q}$.

1. (Classes are fibres) $\sim_q$ is an equivalence relation on $X$, and $[x] = q^{-1}(\{q(x)\})$ for every $x \in X$. A set $P$ belongs to $X/{\sim_q}$ exactly when $P = q^{-1}(\{y\})$ for some $y \in Y$.
2. (Fibres paired with points) $q$ is compatible with $\sim_q$, and its $\bar q : X/{\sim_q} \to Y$, that is, the only function with $\bar q([x]) = q(x)$ for all $x \in X$, is bijective and satisfies $\bar q \circ p = q$. For every $y \in Y$, $\bar q(q^{-1}(\{y\})) = y$. If $q$ is continuous, then $\bar q$ is continuous.
3. (Criterion for quotient maps) $q$ is a quotient map exactly when $\bar q$ is a homeomorphism. Hence, if $q$ is a quotient map, then $X/{\sim_q} \simeq Y$.
4. (From compact to Hausdorff) If $X$ is compact, $Y$ is Hausdorff and $q$ is continuous, then $q$ is a quotient map and $\bar q$ is a homeomorphism. Hence $X/{\sim_q} \simeq Y$.
5. (Recognizing a given equivalence relation) Let $\sim$ be an equivalence relation on $X$ and $f : X \to Y$ a continuous surjection such that, for all $x, x' \in X$, $x \sim x'$ exactly when $f(x) = f(x')$. Then $\sim$ and $\sim_f$ are the same relation, and the only function $\bar f : X/{\sim} \to Y$ with $\bar f([x]) = f(x)$ for all $x \in X$ is a continuous bijection. If $f$ is a quotient map, then $\bar f$ is a homeomorphism and $X/{\sim} \simeq Y$. In particular, if $X$ is compact and $Y$ is Hausdorff, then $\bar f$ is a homeomorphism and $X/{\sim} \simeq Y$.
:::

## 직관

전사 $q$는 $X$의 점들을 $Y$의 점마다 한 무리씩, 곧 섬유 $q^{-1}(\{y\})$로 나눕니다. 그 무리 하나하나를 한 점으로 붙인 몫공간 $X/{\sim_q}$는 집합으로는 $Y$와 점이 하나씩 짝지어집니다((2)). 이 항목은 그 짝짓기가 위상까지 맞는 때가 정확히 $q$가 몫사상일 때라는 것입니다((3)). 그래서 위상동형인 공간을 같게 보면 "몫사상"과 "동치관계로 만든 몫공간"은 같은 것을 두 가지로 말하는 방법입니다. 몫사상이 주어지면 섬유로 몫공간을 만들 수 있고, 몫공간이 주어지면 표준 몫사상이 몫사상입니다.

이 항목을 쓰기 쉬운 꼴은 (5)입니다. 동치관계 $\sim$으로 붙인 공간이 무엇인지 알고 싶을 때, 붙인 점들이 정확히 같은 값을 갖는 연속 전사 $f$를 찾습니다. 그러면 몫공간은 $f$의 공역과 연속인 전단사로 짝지어지고, $f$가 몫사상이면 위상동형입니다. $f$가 몫사상인지 확인하는 손쉬운 길이 (4)의 "콤팩트에서 하우스도르프로"입니다.

비유하자면 $q$는 학생을 반에 배정하는 일이고, 섬유는 한 반에 배정된 학생 전체입니다. 반 이름표($Y$의 점)와 학생 무리(동치류)는 하나씩 짝지어집니다. 몫사상이라는 것은 "어느 반들의 묶음이 정식 모임인지"가 학생 명부에서 읽힌다는 뜻이고, 그때 반 이름표의 모임과 학생 무리의 모임이 같은 규칙을 따릅니다.

## 증명

:::idea
$q$를 $\sim_q$와 호환되는 함수로 보고 보편 성질로 $\bar q$를 얻는다. $\bar q$가 단사인 것은 $\sim_q$의 정의, 전사인 것은 $q$의 전사에서 나온다. (3)의 앞 방향은 몫공간의 열린집합 $\mathcal{V}$의 상 $\bar q(\mathcal{V})$의 역상이 $p^{-1}(\mathcal{V})$라는 것으로, 뒤 방향은 몫사상의 합성 $q = \bar q \circ p$로 보인다.
:::

:::hint
(3)의 앞 방향: $q^{-1}(\bar q(\mathcal{V})) = p^{-1}(\bar q^{-1}(\bar q(\mathcal{V})))$이고, $\bar q$가 단사이므로 $\bar q^{-1}(\bar q(\mathcal{V})) = \mathcal{V}$입니다.
:::

:::hint
(5): 두 관계는 둘 다 $X \times X$의 부분집합이고 원소가 같습니다. 그러면 몫집합도, 표준 몫사상도 같습니다.
:::

:::proof
아래에서 "역상 (4)"처럼 쓴 것은 [[preimage-and-set-operations|역상과 집합의 연산]]의 번호이고, "몫위상 (4)"는 [[quotient-topology|몫위상]], "몫사상 (3)"은 [[quotient-map|몫사상]], "보편 성질 (3)"은 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 번호이다.

**(1).** $\sim_q$는 $X \times X$의 부분집합이므로 [[relation|관계]]이다. 모든 $x$에서 $q(x) = q(x)$이므로 반사적이고, $q(x) = q(x')$이면 $q(x') = q(x)$이므로 대칭적이며, $q(x) = q(x')$이고 $q(x') = q(x'')$이면 $q(x) = q(x'')$이므로 추이적이다. 따라서 [[equivalence-relation|동치관계]]이다. [[equivalence-class|동치류]]의 정의에 의해 $[x] = \{x' \in X : x' \sim_q x\} = \{x' \in X : q(x') = q(x)\}$이고, [[image-and-preimage|역상]]의 정의에 의해 이것은 $q^{-1}(\{q(x)\})$이다.

$P \in X/{\sim_q}$이면 몫집합의 정의에 의해 $P = [x]$인 $x \in X$가 있고, $y = q(x)$로 두면 $P = q^{-1}(\{y\})$이다. 거꾸로 $y \in Y$이면 $q$가 전사이므로 $q(x) = y$인 $x \in X$가 있고, $q^{-1}(\{y\}) = [x] \in X/{\sim_q}$이다.

**(2).** $x \sim_q x'$이면 정의에 의해 $q(x) = q(x')$이므로 $q$는 $\sim_q$와 호환된다. 보편 성질 (3)의 (i)을 $Z = Y$, $f = q$에 쓰면 모든 $x$에서 $\bar q([x]) = q(x)$인 함수 $\bar q$가 정확히 하나 있고 $\bar q \circ p = q$이다. 보편 성질 (3)의 (iii)에 의해, $q$가 전사이므로 $\bar q$는 전사이고, $q(x) = q(x')$이면 $x \sim_q x'$이므로 $\bar q$는 단사이다. 따라서 $\bar q$는 전단사이다. $y \in Y$이고 $q(x) = y$이면 (1)에 의해 $q^{-1}(\{y\}) = [x]$이므로 $\bar q(q^{-1}(\{y\})) = \bar q([x]) = q(x) = y$이다. $q$가 연속이면 보편 성질 (3)의 (ii)에 의해 $\bar q$는 연속이다.

**(3).** $q$가 몫사상이라 하자. 몫사상 (2)의 (i)에 의해 $q$는 연속이고, (2)에 의해 $\bar q$는 연속인 전단사이다. $\bar q$가 열린 사상임을 보인다. $\mathcal{V}$가 몫공간 $X/{\sim_q}$의 열린집합이라 하자. $\bar q$가 단사이므로 몫위상 (4)의 (v)에 의해 $\mathcal{V}$는 $\bar q$에 대하여 포화된 집합, 곧 $\bar q^{-1}(\bar q(\mathcal{V})) = \mathcal{V}$이다. $q = \bar q \circ p$이므로 역상 (4)에 의해
$$
\begin{aligned} q^{-1}(\bar q(\mathcal{V})) &= p^{-1}\bigl(\bar q^{-1}(\bar q(\mathcal{V}))\bigr) \\ &= p^{-1}(\mathcal{V}) \end{aligned}
$$
이다. 몫사상 (3)과 (2)의 (i)에 의해 $p$는 연속이므로 $p^{-1}(\mathcal{V})$는 $X$에서 열린집합이고, $q$가 몫사상이므로 그 정의에 의해 $\bar q(\mathcal{V})$는 $Y$에서 열린집합이다. 따라서 $\bar q$는 열린 사상이고, [[homeomorphism|위상동형사상]]의 (1)에 의해 연속인 전단사이면서 열린 사상인 $\bar q$는 위상동형사상이다.

거꾸로 $\bar q$가 위상동형사상이라 하자. 몫사상 (4)의 (i)에 의해 $\bar q$는 몫사상이고, 몫사상 (3)에 의해 $p$는 몫사상이다. 몫사상 (5)의 (i)에 의해 그 합성 $\bar q \circ p = q$는 몫사상이다. 끝으로 $\bar q$가 위상동형사상이면 [[homeomorphism|위상동형사상]]의 정의에 의해 $X/{\sim_q} \simeq Y$이다.

**(4).** [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)에 의해 연속인 전사 $q$는 몫사상이고, (3)에 의해 $\bar q$는 위상동형사상이다.

**(5).** $(x, x') \in X \times X$이면 가정에 의해 $(x, x') \in {\sim}$인 것은 정확히 $f(x) = f(x')$일 때, 곧 $(x, x') \in {\sim_f}$일 때이다. 두 관계는 원소가 같은 집합이므로 같다. 따라서 두 관계의 동치류, 몫집합, 몫위상, 표준 몫사상도 같고, 함수 $\bar f$는 (2)를 $q = f$에 쓴 그 함수이다. $f$가 연속인 전사이므로 (2)에 의해 $\bar f$는 연속인 전단사이다. $f$가 몫사상이면 (3)에 의해 $\bar f$는 위상동형사상이고, $X$가 콤팩트이고 $Y$가 하우스도르프 공간이면 (4)에 의해 그렇다.
:::

## 예시와 반례

:::example[사영의 섬유로 만든 몫공간]
$(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$가 위상공간이고 $X_2 \ne \emptyset$이라 합시다. 사영 $\pi_1 : X_1 \times X_2 \to X_1$은 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (4)에 의해 몫사상입니다. 그 섬유의 관계는 $(x, y) \sim_{\pi_1} (x', y')$이 정확히 $x = x'$일 때이고, [[product-topology|두 공간의 곱위상]]의 (6)의 (a)에 의해 $x$ 위의 섬유는 $\pi_1^{-1}(\{x\}) = \{x\} \times X_2$입니다. (3)에 의해 $(X_1 \times X_2)/{\sim_{\pi_1}} \simeq X_1$입니다. 곱공간에서 "둘째 성분을 잊는" 몫공간은 첫째 인자와 위상동형입니다.
:::

:::counterexample[몫사상이 아닌 연속 전사가 주는 연속 전단사]
(3)의 "몫사상"을 "연속인 전사"로 약하게 하면 $\bar q$는 연속인 전단사이기는 하지만 위상동형사상이 아닐 수 있습니다. $q = i_{\mathbb{R}} : \mathbb{R}_l \to \mathbb{R}$는 [[homeomorphism-examples|위상동형의 예]]의 (5)에 의해 연속인 전단사이고, [[quotient-map|몫사상]]의 (6)의 (ii)에 의해 몫사상이 아닙니다. $q$가 단사이므로 $x \sim_q x'$은 $x = x'$과 같고, 섬유는 한 점 집합들입니다. (2)에 의해 $\bar q : \mathbb{R}_l/{\sim_q} \to \mathbb{R}$는 연속인 전단사이지만, (3)에 의해 위상동형사상이 아닙니다. [[quotient-topology|몫위상]]의 (6)의 (i)에 의해 몫공간 $\mathbb{R}_l/{\sim_q}$ 자신은 $\mathbb{R}_l$과 위상동형입니다.
:::

## 확인 질문

:::check[(4)에서 $Y$가 하우스도르프 공간이라는 가정을 빼면 $\bar q$는 여전히 위상동형사상인가?]
그렇지 않을 수 있습니다. $a \ne b$인 $X = \{a, b\}$에 이산위상을, 같은 집합 $Y = X$에 밀착위상을 주고 $q = i_X$라 합시다. [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (4)의 (i)에 의해 $q$는 콤팩트 공간에서 가는 연속인 전단사이고, [[quotient-map|몫사상]]의 (6)의 (i)에 의해 몫사상이 아니므로, (3)에 의해 $\bar q$는 위상동형사상이 아닙니다. [[hausdorff-space]]의 (4)에 의해 밀착위상을 준 $Y$는 하우스도르프 공간이 아니므로 (4)와 어긋나지 않습니다.
:::

:::check[(2)의 $\bar q$가 전단사라는 데 $q$의 연속이 쓰이는가?]
쓰이지 않습니다. 단사는 $\sim_q$의 정의에서, 전사는 $q$가 전사라는 것에서 나오고, 두 공간의 위상은 나오지 않습니다. 집합으로는 몫집합 $X/{\sim_q}$와 $Y$가 늘 하나씩 짝지어지고, 연속과 위상동형은 그 짝이 위상을 얼마나 지키는지를 따로 묻는 것입니다.
:::
