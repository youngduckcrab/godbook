---
title: 범주의 동치의 판정
title_en: Criterion for Equivalence of Categories
aliases: [본질적으로 전사, 대상에서 본질적으로 전사인 함자, 본질적 전사의 증인, 충실·충만·본질적 전사, essentially surjective on objects, essentially surjective functor]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 함자 F 가 동치를 주면 F 는 충실하고 충만하며 대상에서 본질적으로 전사이다. 거꾸로 F 가 충실하고 충만하며 본질적 전사의 증인, 곧 대상마다 원상 후보와 동형사상을 정해 주는 두 함수가 주어지면, 거꾸로 가는 함자와 두 자연 동형이 하나씩 정해져 동치가 되고, 이 동치는 삼각 항등식도 만족한다. 증인을 모을 집합족에 선택함수가 있으면 충실·충만·본질적 전사만으로 동치를 얻는다. 대상에서 단사인 충실·충만한 함자는 자기 상과의 범주의 동형이다.
requires: [function, cartesian-product, power-set, category, isomorphism-in-a-category, functor, faithful-and-full-functor, subcategory, isomorphism-of-categories, natural-transformation, natural-isomorphism, whiskering-and-interchange, equivalence-of-categories, choice-function, family-of-sets, small-categories-as-structures, monoid, preorder, examples-of-functors]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, Definition 1.3.17, p.34 (bct.txt:1661–1662), Proposition 1.3.18, p.34 (bct.txt:1664–1667), Corollary 1.3.19, p.35 (bct.txt:1681–1689), 연습문제 1.3.32, p.40 (bct.txt:1947–1955). 2.2절 Adjunctions via units and counits, Remark 2.2.8, p.55 (bct.txt:2598–2603). 2.3절 Adjunctions via initial objects, 연습문제 2.3.10, p.63 (bct.txt:3009–3010)
    checked: original
    note: "출처 Definition 1.3.17(p.34)은 모든 B ∈ ℬ 에 F(A) ≅ B 인 A ∈ 𝒜 가 있을 때 F 가 대상에서 본질적으로 전사(essentially surjective on objects)라 한다. 출처 Proposition 1.3.18(p.34)은 함자가 동치인 것은 정확히 충실하고 충만하며 대상에서 본질적으로 전사일 때라고 진술하고 증명을 연습문제 1.3.32(p.40)로 남긴다. 그 연습문제 (a)는 동치이면 세 성질을 갖는다는 것을 보이라고 하며 'prove faithfulness before fullness' 라고 힌트를 준다. 이 항목의 (1)의 증명이 그 순서를 따른다. (b)는 'For each B ∈ ℬ, choose an object G(B) of 𝒜 and an isomorphism ε_B : F(G(B)) → B' 로 시작해 G 를 함자로 늘리고 ε 가 자연 동형임을 보인 뒤 η 를 만들라고 한다. 이 항목은 그 고르기를 하지 않고, 고른 결과인 두 함수 (G₀, ε) 를 '본질적 전사의 증인'으로 가정에 두어 (2)로 진술했다. 고를 집합족에 선택함수가 있다는 가정에서 출처의 진술을 얻는 것이 (4)이다. 출처 Corollary 1.3.19(p.35)는 충실하고 충만한 F : 𝒞 → 𝒟 에 대하여 𝒞 가 F(C) 꼴의 대상으로 된 𝒟 의 충만 부분범주와 동치라 하고, 증명은 그 범주로 가는 F′ 이 충실·충만·본질적 전사라는 것으로 Proposition 1.3.18 을 쓰는 것이다. 출처는 'of the form F(C)' 를 'equal to F(C)' 로 읽든 'isomorphic to F(C)' 로 읽든 같은 증명으로 성립한다고 덧붙인다. 이 항목의 (5)는 'equal to F(C)' 로 읽은 것이고, F 가 대상에서 단사이면 범주의 동형이 되며, 단사가 아니면 원상을 주는 함수 s 를 가정에 둔다. 출처 Remark 2.2.8(p.55)은 동치의 η 와 ε 가 삼각 항등식을 만족할 까닭이 없다고 하고, 연습문제 2.3.10(p.63)은 동치 (F, G, η, ε) 에서 F 가 G 의 왼쪽 수반임을 보이라고 한다. 이 항목의 (2)의 (iii)은 증인에서 만든 η 가 삼각 항등식을 만족한다는 것이다."
  - ref: shulman-set-theory-for-category-theory
    loc: 7. Axioms for classes, Example 7.5, p. 13
    checked: original
    note: "출처는 클래스에 대한 선택 공리(global choice)를 쓰는 범주론의 구성의 예로, 충실하고 충만하며 본질적으로 전사인 함자 F : 𝒜 → ℬ 에서 b ∈ ℬ 마다 대상 Gb ∈ 𝒜 와 동형사상 FGb ≅ b 를 골라 거꾸로 가는 동치 G 를 만드는 것을 든다(Example 7.5). 출처의 틀은 큰 범주를 클래스로 다루는 NBG 이다. 이 사이트의 범주는 대상과 사상이 집합이므로 필요한 것은 클래스의 선택이 아니라 (4)의 집합족 𝒲 의 선택함수이다. 이 항목이 증인을 가정에 둔 까닭이 출처의 이 지적과 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합은 [[category|범주]]의 것이고, 동형사상, 역사상, $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자와 $F_{A, A'}$은 [[functor|함자]]의 것이고, 충실과 충만은 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이며, 충만 부분범주, 값을 부분범주로 줄인 함자, 함자의 상은 [[subcategory|부분범주]]의 것이고, 범주의 동형은 [[isomorphism-of-categories|범주의 동형]]의 것이다. 자연 변환과 자연 동형은 [[natural-transformation|자연 변환]]과 [[natural-isomorphism|자연 동형]]의 것이고, 위스커링은 [[whiskering-and-interchange|위스커링과 교환 법칙]]의 것이며, 동치와 동치를 주는 함자는 [[equivalence-of-categories|범주의 동치]]의 것이다. 집합족과 그 선택함수, 선택 공리는 [[family-of-sets|집합족]]과 [[choice-function|선택함수]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$는 범주이고 $F : \mathscr{A} \to \mathscr{B}$는 함자이다.

**본질적으로 전사.** 모든 $B \in \operatorname{Ob}\mathscr{B}$에 대하여 $F(A) \cong B$인 $A \in \operatorname{Ob}\mathscr{A}$가 있을 때 $F$를 **대상에서 본질적으로 전사**(essentially surjective on objects)라 한다.

**본질적 전사의 증인.** 두 함수 $G_0 : \operatorname{Ob}\mathscr{B} \to \operatorname{Ob}\mathscr{A}$와 $\varepsilon : \operatorname{Ob}\mathscr{B} \to \operatorname{Mor}\mathscr{B}$의 순서쌍 $(G_0, \varepsilon)$이 $F$의 **본질적 전사의 증인**인 것은 정확히 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $\varepsilon_B$가 $F(G_0(B))$에서 $B$로의 동형사상일 때이다. 여기서 $\varepsilon_B$는 $\varepsilon$의 $B$에서의 값이다. 증인이 있으면 $F$는 대상에서 본질적으로 전사이다.

다음이 성립한다.

1. (동치를 주는 함자) $(F, G, \eta, \varepsilon)$이 $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치라 하자.
   - (i) $F$는 충실하고 충만하며, $(G_{\mathrm{Ob}}, \varepsilon)$은 $F$의 본질적 전사의 증인이다. 따라서 $F$는 대상에서 본질적으로 전사이다. 같은 방법으로 $G$는 충실하고 충만하며 $(F_{\mathrm{Ob}}, \eta^{-1})$은 $G$의 본질적 전사의 증인이다.
   - (ii) $G$는 아래 (2)의 (i)에서 $F$와 증인 $(G_{\mathrm{Ob}}, \varepsilon)$으로 정해지는 함자와 같다. 곧 $g \in \mathscr{B}(B, B')$이면 $G(g)$는 $F(f) = \varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B$인 하나뿐인 $f \in \mathscr{A}(G(B), G(B'))$이다.
2. (증인에서 동치를 만들기) $F$가 충실하고 충만하며 $(G_0, \varepsilon)$이 $F$의 본질적 전사의 증인이라 하자.
   - (i) $g \in \mathscr{B}(B, B')$마다 $F(f) = \varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B$인 $f \in \mathscr{A}(G_0(B), G_0(B'))$이 정확히 하나 있다. 그것을 $g$에서의 값으로 하는 함수를 $G_{\mathrm{Mor}}$으로 쓰면 $G = (G_0, G_{\mathrm{Mor}})$는 함자 $\mathscr{B} \to \mathscr{A}$이고 $\varepsilon$은 $F \circ G$에서 $1_{\mathscr{B}}$로의 자연 동형이다. $G_{\mathrm{Mor}}$은 $(G_0, G_{\mathrm{Mor}})$가 함자이고 $\varepsilon$이 $F \circ G$에서 $1_{\mathscr{B}}$로의 자연 변환이 되는 하나뿐인 함수이다.
   - (ii) $A \in \operatorname{Ob}\mathscr{A}$마다 $F(f) = (\varepsilon_{F(A)})^{-1}$인 $f \in \mathscr{A}(A, G(F(A)))$가 정확히 하나 있다. 그것을 $A$에서의 값으로 하는 함수를 $\eta$로 쓰면 $\eta$는 $1_{\mathscr{A}}$에서 $G \circ F$로의 자연 동형이고, $(F, G, \eta, \varepsilon)$은 $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치이다.
   - (iii) (삼각 항등식) $\varepsilon F \circ F\eta = 1_F$이고 $G\varepsilon \circ \eta G = 1_G$이다. 곧 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\varepsilon_{F(A)} \circ F(\eta_A) = 1_{F(A)}$이고 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $G(\varepsilon_B) \circ \eta_{G(B)} = 1_{G(B)}$이다. (ii)의 $\eta$는 모든 $A$에서 $\eta_A \in \mathscr{A}(A, G(F(A)))$이고 첫 등식을 만족하는 하나뿐인 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$이다.
3. (판정) $F$가 동치를 주는 함자인 것은 정확히 $F$가 충실하고 충만하며 $F$의 본질적 전사의 증인이 있을 때이다.
4. (선택함수가 있을 때) $F$가 충실하고 충만하며 대상에서 본질적으로 전사라 하자. $B \in \operatorname{Ob}\mathscr{B}$마다 $e \in \mathscr{B}(F(A), B)$가 동형사상인 순서쌍 $(A, e) \in \operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$ 전체의 집합을 $W_B$로 두면 $\mathcal{W} = \{W_B : B \in \operatorname{Ob}\mathscr{B}\}$는 $\emptyset$을 원소로 갖지 않는 $\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$의 집합족이다. $\mathcal{W}$의 선택함수 $c$가 있으면, $c(W_B)$의 첫째 성분을 $G_0(B)$로, 둘째 성분을 $\varepsilon_B$로 하는 $(G_0, \varepsilon)$은 $F$의 본질적 전사의 증인이고, 따라서 $F$는 동치를 주는 함자이다. 특히 $\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$에 선택함수가 있으면 그렇다. 따라서 선택 공리가 성립하면, 모든 범주 사이의 모든 함자에 대하여 "동치를 주는 함자이다"와 "충실하고 충만하며 대상에서 본질적으로 전사이다"는 같다.
5. (충실·충만한 함자의 상) $\mathscr{C}$, $\mathscr{D}$가 범주이고 $F : \mathscr{C} \to \mathscr{D}$가 충실하고 충만한 함자라 하자. $O = \{F(C) : C \in \operatorname{Ob}\mathscr{C}\}$가 정하는 충만 부분범주를 $\mathscr{D}_O$로, [[subcategory|부분범주]]의 (6)에 의해 $F$의 값을 $\mathscr{D}_O$로 줄인 함자를 $F' : \mathscr{C} \to \mathscr{D}_O$로 쓴다.
   - (i) $F'$은 충실하고 충만하며 대상에서 본질적으로 전사이다.
   - (ii) 모든 $D \in O$에서 $F(s(D)) = D$인 함수 $s : O \to \operatorname{Ob}\mathscr{C}$가 주어지면, $D$에서의 값이 $1_D$인 함수 $\iota$에 대하여 $(s, \iota)$는 $F'$의 본질적 전사의 증인이고, 따라서 $\mathscr{C}$와 $\mathscr{D}_O$는 동치이다.
   - (iii) $F_{\mathrm{Ob}}$이 단사이면 $\mathscr{D}_O$는 $F$의 상이고, $F'$은 범주의 동형이다. 따라서 $\mathscr{C}$와 $F$의 상은 동형이고, 특히 동치이다.
6. (동형인 대상) $F$가 동치를 주는 함자이면 $A, A' \in \operatorname{Ob}\mathscr{A}$에서 $A \cong A'$인 것은 정확히 $F(A) \cong F(A')$일 때이다.
:::

:::english
A functor $F : \mathscr{A} \to \mathscr{B}$ is **essentially surjective on objects** if every $B$ is isomorphic to some $F(A)$. A **witness** of this is a pair of functions $G_0 : \operatorname{Ob}\mathscr{B} \to \operatorname{Ob}\mathscr{A}$ and $\varepsilon : \operatorname{Ob}\mathscr{B} \to \operatorname{Mor}\mathscr{B}$ with each $\varepsilon_B : F(G_0(B)) \to B$ an isomorphism.

1. If $(F, G, \eta, \varepsilon)$ is an equivalence, then $F$ is faithful and full and $(G_{\mathrm{Ob}}, \varepsilon)$ is a witness; moreover $G$ is determined by $F$ and this witness as in (2)(i).
2. If $F$ is faithful and full and $(G_0, \varepsilon)$ is a witness, then $G_0$ extends uniquely to a functor $G$ making $\varepsilon : F \circ G \to 1_{\mathscr{B}}$ natural, namely $F(G(g)) = \varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B$; defining $\eta_A$ by $F(\eta_A) = \varepsilon_{F(A)}^{-1}$ gives an equivalence $(F, G, \eta, \varepsilon)$, which satisfies the triangle identities $\varepsilon F \circ F\eta = 1_F$ and $G\varepsilon \circ \eta G = 1_G$.
3. $F$ gives an equivalence exactly when it is faithful, full and has a witness of essential surjectivity.
4. If $F$ is faithful, full and essentially surjective, and the family of sets $W_B$ of pairs $(A, e)$ with $e : F(A) \to B$ an isomorphism has a choice function, then $F$ gives an equivalence. Under the axiom of choice, the three properties characterize functors giving equivalences.
5. A faithful and full $F : \mathscr{C} \to \mathscr{D}$ is essentially surjective onto the full subcategory on $\{F(C)\}$; given a function $s$ with $F(s(D)) = D$, $\mathscr{C}$ is equivalent to it. If $F$ is injective on objects, $\mathscr{C}$ is isomorphic to the image of $F$.
6. If $F$ gives an equivalence, then $A \cong A'$ exactly when $F(A) \cong F(A')$.
:::

## 직관

범주의 동형을 판정할 때는 거꾸로 가는 함자를 만들 필요 없이 두 함수가 전단사인지 보면 되었습니다([[isomorphism-of-categories|범주의 동형]]의 (2)). 이 항목은 동치에서 같은 일을 합니다. $F$가 사상 집합마다 전단사이고(충실하고 충만), 모든 대상이 $F$의 값과 동형이면 됩니다.

다만 거꾸로 가는 함자 $G$를 실제로 만들려면, $\mathscr{B}$의 대상 $B$마다 $F(A) \cong B$인 $A$를 하나, 그리고 그 동형사상을 하나 정해야 합니다. 대상마다 그런 것이 "있다"는 것과 모든 대상에 대해 한꺼번에 "정해 주는 함수가 있다"는 것은 다른 말이고, 그 사이를 잇는 것이 선택함수입니다. 이 사이트는 선택 공리를 받아들이지 않으므로, 정해 주는 두 함수 $(G_0, \varepsilon)$을 "증인"이라 부르고 가정에 둡니다((2)). 증인이 주어지면 그다음은 모두 하나로 정해집니다. $G$의 사상 부분은 $F$가 충실하고 충만하므로 $F(G(g)) = \varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B$를 만족하는 사상 하나로 정해지고, $\eta$도 같은 식으로 정해집니다.

(5)는 충실하고 충만한 함자를 "충만 부분범주의 포함"처럼 볼 수 있다는 것입니다. 대상에서 단사이면 고를 것이 없어 동형까지 얻습니다. 단사가 아니면 같은 대상 $D$로 가는 원상이 여럿일 수 있어, 그중 하나를 정해 주는 함수 $s$를 가정에 둡니다.

## 증명

:::idea
(1)은 자연 동형 $\eta$의 자연성 네모에서 $\eta_{A'}$을 소거해 충실을 얻고, 거꾸로 가는 동치에서 $G$도 충실하다는 것을 써서 충만을 얻는다. (2)는 $F$가 사상 집합마다 전단사라는 것으로 사상을 하나씩 정하고, 등식은 모두 $F$를 씌워 비교한 뒤 충실을 써서 되돌린다. (4)는 선택함수로 증인을 만들고, (5)는 원상과 항등사상이 증인이 된다는 것이다.
:::

:::hint
- (1)의 충실: $G(F(f_i)) \circ \eta_A = \eta_{A'} \circ f_i$에서 $F(f_1) = F(f_2)$이면 $\eta_{A'} \circ f_1 = \eta_{A'} \circ f_2$이다.
- (1)의 충만: $h : F(A) \to F(A')$에 대하여 $f = \eta_{A'}^{-1} \circ G(h) \circ \eta_A$로 두고, $G(F(f)) = G(h)$에서 $G$의 충실을 쓴다.
- (2)의 함자 조건: $F(G(g') \circ G(g))$와 $F(G(g' \circ g))$를 계산하면 가운데의 $\varepsilon_{B'} \circ \varepsilon_{B'}^{-1}$이 지워진다.
- (2)의 (iii)의 둘째 등식: $F(G(\varepsilon_B)) = \varepsilon_{F(G(B))}$이다.
:::

:::proof
아래에서 충실하고 충만한 함자에 대해 자주 쓰는 사실은 이것이다. $F$가 충실하고 충만하면 모든 $A, A'$에서 $F_{A, A'} : \mathscr{A}(A, A') \to \mathscr{B}(F(A), F(A'))$이 전사이고 단사이므로, 모든 $h \in \mathscr{B}(F(A), F(A'))$에 $F(f) = h$인 $f \in \mathscr{A}(A, A')$이 정확히 하나 있다. 또 같은 사상 집합의 두 사상 $f_1$, $f_2$가 $F(f_1) = F(f_2)$이면 $f_1 = f_2$이다. 사상 넷 이상의 합성은 [[category|범주]]의 (4)에 의해 괄호 없이 쓴다.

**증인이 있으면 본질적으로 전사.** $(G_0, \varepsilon)$이 증인이면 모든 $B$에서 $\varepsilon_B$는 $F(G_0(B))$에서 $B$로의 동형사상이므로 $F(G_0(B)) \cong B$이다.

**(1)** (i) 먼저 충실을 보인다. $f_1, f_2 \in \mathscr{A}(A, A')$이고 $F(f_1) = F(f_2)$라 하자. $\eta$의 자연성 네모에 의해 $i = 1, 2$에서 $G(F(f_i)) \circ \eta_A = \eta_{A'} \circ f_i$이고 왼쪽이 같으므로 $\eta_{A'} \circ f_1 = \eta_{A'} \circ f_2$이다. $\eta_{A'}$은 동형사상이므로 왼쪽에서 $\eta_{A'}^{-1}$을 합성하면 $f_1 = f_2$이다. [[equivalence-of-categories|범주의 동치]]의 (3)에 의해 $(G, F, \varepsilon^{-1}, \eta^{-1})$도 동치이므로, 같은 논증을 이 동치에 쓰면 $G$도 충실하다.

다음으로 충만을 보인다. $h \in \mathscr{B}(F(A), F(A'))$이라 하자. $G(h) \in \mathscr{A}(G(F(A)), G(F(A')))$이므로
$$
f = \eta_{A'}^{-1} \circ G(h) \circ \eta_A \in \mathscr{A}(A, A')
$$
이고 $\eta_{A'} \circ f = G(h) \circ \eta_A$이다. $\eta$의 자연성 네모에 의해 $G(F(f)) \circ \eta_A = \eta_{A'} \circ f = G(h) \circ \eta_A$이고, 오른쪽에서 $\eta_A^{-1}$을 합성하면 $G(F(f)) = G(h)$이다. $F(f)$와 $h$는 둘 다 $\mathscr{B}(F(A), F(A'))$의 원소이고 $G$는 충실하므로 $F(f) = h$이다.

[[equivalence-of-categories|범주의 동치]]의 (1)에 의해 $\varepsilon_B$는 $F(G(B))$에서 $B$로의 동형사상이므로 $(G_{\mathrm{Ob}}, \varepsilon)$은 증인이다. 동치 $(G, F, \varepsilon^{-1}, \eta^{-1})$에 같은 것을 쓰면 $G$는 충실하고 충만하며 $(F_{\mathrm{Ob}}, \eta^{-1})$은 $G$의 증인이다.

(ii) (i)에 의해 $F$는 충실하고 충만하고 $(G_{\mathrm{Ob}}, \varepsilon)$은 증인이므로 (2)의 (i)을 쓸 수 있다. $G$는 함자이고 $\varepsilon$은 $F \circ G$에서 $1_{\mathscr{B}}$로의 자연 변환이므로, (2)의 (i)의 유일성에 의해 $G_{\mathrm{Mor}}$은 그 항목에서 정해지는 함수와 같다.

**(2)** (i) $g \in \mathscr{B}(B, B')$이면 $\varepsilon_B \in \mathscr{B}(F(G_0(B)), B)$이고 $\varepsilon_{B'}^{-1} \in \mathscr{B}(B', F(G_0(B')))$이므로 $\varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B \in \mathscr{B}(F(G_0(B)), F(G_0(B')))$이다. 첫 문단에 의해 이것을 $F$로 보내는 $f \in \mathscr{A}(G_0(B), G_0(B'))$이 정확히 하나 있다. 이렇게 정한 $G = (G_0, G_{\mathrm{Mor}})$이 함자임을 보인다. $G(g) \in \mathscr{A}(G(B), G(B'))$이므로 [[functor|함자]]의 (1)에 의해 (F1)이 성립한다. $g \in \mathscr{B}(B, B')$, $g' \in \mathscr{B}(B', B'')$이면
$$
\begin{aligned}
&F(G(g') \circ G(g)) \\
&\quad = F(G(g')) \circ F(G(g)) \\
&\quad = \varepsilon_{B''}^{-1} \circ g' \circ \varepsilon_{B'} \circ \varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B \\
&\quad = \varepsilon_{B''}^{-1} \circ g' \circ g \circ \varepsilon_B \\
&\quad = F(G(g' \circ g))
\end{aligned}
$$
이고 $G(g') \circ G(g)$와 $G(g' \circ g)$는 둘 다 $\mathscr{A}(G(B), G(B''))$의 원소이므로 $F$의 충실에 의해 같다. 이것이 (F2)이다. 또 $F(1_{G(B)}) = 1_{F(G(B))} = \varepsilon_B^{-1} \circ 1_B \circ \varepsilon_B$이므로 $G(1_B)$의 정의에 의해 $G(1_B) = 1_{G(B)}$이고, 이것이 (F3)이다.

$\varepsilon_B \in \mathscr{B}(F(G(B)), B)$이므로 $\varepsilon$은 $F \circ G$에서 $1_{\mathscr{B}}$로의 (N1)을 만족한다. $g \in \mathscr{B}(B, B')$이면 $F(G(g)) = \varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B$의 두 쪽에 왼쪽에서 $\varepsilon_{B'}$을 합성해 $\varepsilon_{B'} \circ F(G(g)) = g \circ \varepsilon_B$를 얻고, 이것이 (N2)이다. 성분이 모두 동형사상이므로 [[natural-isomorphism|자연 동형]]의 (1)에 의해 $\varepsilon$은 자연 동형이다.

유일성: $(G_0, G'_{\mathrm{Mor}})$이 함자이고 $\varepsilon$이 $F \circ (G_0, G'_{\mathrm{Mor}})$에서 $1_{\mathscr{B}}$로의 자연 변환이면, $g \in \mathscr{B}(B, B')$에서 자연성 네모 $g \circ \varepsilon_B = \varepsilon_{B'} \circ F(G'_{\mathrm{Mor}}(g))$의 두 쪽에 왼쪽에서 $\varepsilon_{B'}^{-1}$을 합성하면 $F(G'_{\mathrm{Mor}}(g)) = \varepsilon_{B'}^{-1} \circ g \circ \varepsilon_B$이다. [[functor|함자]]의 (1)에 의해 $G'_{\mathrm{Mor}}(g) \in \mathscr{A}(G_0(B), G_0(B'))$이므로 정의의 유일성에 의해 $G'_{\mathrm{Mor}}(g) = G_{\mathrm{Mor}}(g)$이다.

(ii) $A \in \operatorname{Ob}\mathscr{A}$이면 $\varepsilon_{F(A)}$은 $F(G(F(A)))$에서 $F(A)$로의 동형사상이므로 $(\varepsilon_{F(A)})^{-1} \in \mathscr{B}(F(A), F(G(F(A))))$이고, 첫 문단에 의해 $F(\eta_A) = (\varepsilon_{F(A)})^{-1}$인 $\eta_A \in \mathscr{A}(A, G(F(A)))$이 정확히 하나 있다. 이것이 (N1)이다. $f \in \mathscr{A}(A, A')$이면 (i)의 정의에 의해 $F(G(F(f))) = \varepsilon_{F(A')}^{-1} \circ F(f) \circ \varepsilon_{F(A)}$이므로
$$
\begin{aligned}
&F(G(F(f)) \circ \eta_A) \\
&\quad = \varepsilon_{F(A')}^{-1} \circ F(f) \circ \varepsilon_{F(A)} \circ \varepsilon_{F(A)}^{-1} \\
&\quad = \varepsilon_{F(A')}^{-1} \circ F(f) \\
&\quad = F(\eta_{A'} \circ f)
\end{aligned}
$$
이다. 두 사상 $G(F(f)) \circ \eta_A$와 $\eta_{A'} \circ f$는 둘 다 $\mathscr{A}(A, G(F(A')))$의 원소이므로 $F$의 충실에 의해 같고, 이것이 (N2)이다. $F(\eta_A)$는 동형사상이므로 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (3)의 (i)에 의해 $\eta_A$도 동형사상이고, [[natural-isomorphism|자연 동형]]의 (1)에 의해 $\eta$는 자연 동형이다. (i)과 합치면 $(F, G, \eta, \varepsilon)$은 동치이다.

(iii) 위스커링의 정의에 의해 $(\varepsilon F \circ F\eta)_A = \varepsilon_{F(A)} \circ F(\eta_A)$이고 $(G\varepsilon \circ \eta G)_B = G(\varepsilon_B) \circ \eta_{G(B)}$이다. 첫째는 $\eta_A$의 정의에 의해 $\varepsilon_{F(A)} \circ \varepsilon_{F(A)}^{-1} = 1_{F(A)} = (1_F)_A$이다. 둘째에서 $\varepsilon_B \in \mathscr{B}(F(G(B)), B)$이므로 (i)의 정의에 의해
$$
\begin{aligned}
F(G(\varepsilon_B)) &= \varepsilon_B^{-1} \circ \varepsilon_B \circ \varepsilon_{F(G(B))} \\
&= \varepsilon_{F(G(B))}
\end{aligned}
$$
이고, 따라서 $F(G(\varepsilon_B) \circ \eta_{G(B)}) = \varepsilon_{F(G(B))} \circ \varepsilon_{F(G(B))}^{-1} = 1_{F(G(B))} = F(1_{G(B)})$이다. $G(\varepsilon_B) \circ \eta_{G(B)}$와 $1_{G(B)}$는 둘 다 $\mathscr{A}(G(B), G(B))$의 원소이므로 $F$의 충실에 의해 같다. 마지막 문장: $\eta'_A \in \mathscr{A}(A, G(F(A)))$이고 $\varepsilon_{F(A)} \circ F(\eta'_A) = 1_{F(A)}$이면 왼쪽에서 $\varepsilon_{F(A)}^{-1}$을 합성해 $F(\eta'_A) = \varepsilon_{F(A)}^{-1}$이므로 (ii)의 유일성에 의해 $\eta'_A = \eta_A$이다.

**(3)** $F$가 동치를 주는 함자이면 (1)의 (i)에 의해 충실하고 충만하며 증인이 있다. 거꾸로는 (2)의 (ii)이다.

**(4)** $B \in \operatorname{Ob}\mathscr{B}$이면 $F$가 대상에서 본질적으로 전사이므로 $F(A) \cong B$인 $A$가 있고, 그 동형사상 $e \in \mathscr{B}(F(A), B)$에 대하여 $(A, e) \in W_B$이다. 따라서 $W_B \neq \emptyset$이다. $W_B$는 $\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$의 부분집합이므로 $\mathcal{W}$는 그 집합족이고 $\emptyset \notin \mathcal{W}$이다. $c$가 $\mathcal{W}$의 선택함수이면 $c(W_B) \in W_B$이므로 그 첫째 성분 $G_0(B)$와 둘째 성분 $\varepsilon_B$에 대하여 $\varepsilon_B$는 $F(G_0(B))$에서 $B$로의 동형사상이다. 따라서 $(G_0, \varepsilon)$은 증인이고, (2)에 의해 $F$는 동치를 주는 함자이다. $\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$에 선택함수가 있으면 [[choice-function|선택함수]]의 (2)에 의해 그것을 $\mathcal{W}$로 제한한 것이 $\mathcal{W}$의 선택함수이다. 선택 공리가 성립하면 모든 집합 $\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$에 선택함수가 있으므로, (3)의 ⇒와 합쳐 마지막 문장을 얻는다.

**(5)** [[subcategory|부분범주]]의 (3)에 의해 $O$가 정하는 충만 부분범주 $\mathscr{D}_O$가 있고, $h \in \operatorname{Mor}\mathscr{C}$이면 $\operatorname{dom}F(h) = F(\operatorname{dom}h) \in O$, $\operatorname{cod}F(h) \in O$이므로 $F(h) \in \operatorname{Mor}\mathscr{D}_O$이다. 따라서 같은 항목의 (6)에 의해 $F'$이 정해지고, $F'$은 충실하며 $\mathscr{D}_O$가 충만 부분범주이므로 충만하다.

(i) $D \in O$이면 $D = F(C)$인 $C$가 있고, $\mathscr{D}_O$에서 $1_D$는 $F'(C) = D$에서 $D$로의 동형사상이므로 $F'(C) \cong D$이다.

(ii) $D \in O$이면 $F'(s(D)) = D$이므로 $\iota_D = 1_D$는 $\mathscr{D}_O$에서 $F'(s(D))$에서 $D$로의 동형사상이다. 따라서 $(s, \iota)$는 $F'$의 증인이고, (2)에 의해 $F'$은 동치를 주는 함자이다.

(iii) [[subcategory|부분범주]]의 (7)에 의해 $F_{\mathrm{Ob}}$이 단사이고 $F$가 충만하면 $F$의 상은 $O$가 정하는 충만 부분범주 $\mathscr{D}_O$이다. $F'_{\mathrm{Ob}} = F_{\mathrm{Ob}}$은 단사이고 그 값의 집합이 $O$이므로 $\operatorname{Ob}\mathscr{C}$에서 $O$로의 전단사이다. $F'$은 충실하고 충만하므로 [[isomorphism-of-categories|범주의 동형]]의 (3)에 의해 범주의 동형이다. 동형인 범주가 동치라는 것은 [[equivalence-of-categories|범주의 동치]]의 (2)이다.

**(6)** (1)에 의해 $F$는 충실하고 충만하므로 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (3)의 (ii)이다.
:::

## 예시와 반례

:::example[모노이드 준동형이 주는 함자가 동치를 주는 경우]
$M$, $N$이 모노이드이고 $\varphi : M \to N$이 모노이드 준동형이라 합시다. $F_\varphi : \mathscr{C}_M \to \mathscr{C}_N$([[examples-of-functors|함자의 예]]의 (5))은 하나뿐인 대상 $e_M$을 $e_N$으로 보내므로, $\{e_N\}$ 위의 함수 $G_0(e_N) = e_M$과 $\varepsilon_{e_N} = 1_{e_N}$이 증인입니다. 따라서 (3)에 의해 $F_\varphi$가 동치를 주는 함자인 것은 정확히 충실하고 충만할 때이고, [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (6)의 (iii)에 의해 이것은 $\varphi$가 단사이고 전사일 때, 곧 [[monoid|모노이드]]의 뜻으로 $\varphi$가 모노이드 동형사상일 때입니다. 그때 [[isomorphism-of-categories|범주의 동형]]의 (7)의 (i)에 의해 $F_\varphi$는 범주의 동형이기도 합니다. 대상이 하나인 범주 사이에서는 고를 것이 없어 증인이 저절로 있고, 동치를 주는 함자와 범주의 동형이 같습니다.
:::

:::counterexample[두 원소 이산 범주를 두 원소 사슬에 넣는 함자]
$\{0, 1\}$ 위의 이산 범주 $\mathscr{C}_{=}$와, 정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서가 정하는 범주 $\mathscr{C}_{\le}$를 잡습니다. 항등함수 $f : \{0, 1\} \to \{0, 1\}$은 같음에서 $\le$로 순서를 지키므로 [[examples-of-functors|함자의 예]]의 (6)의 함자 $F_f : \mathscr{C}_{=} \to \mathscr{C}_{\le}$가 있습니다. $F_f$는 대상을 그대로 보내므로 $G_0(x) = x$, $\varepsilon_x = 1_x$가 증인이고, [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (6)의 (iv)에 의해 충실합니다. 그러나 $0 \le 1$인데 $0 = 1$이 아니므로 같은 번호에 의해 $F_f$는 충만하지 않습니다. 따라서 (1)에 의해 $F_f$는 동치를 주는 함자가 아닙니다. 이 함자에서는 증인이 있고 충실하지만, 충만이 빠져 동치가 되지 않습니다.
:::

## 역사와 맥락

교재는 이 판정을 "모든 전단사 군 준동형은 동형사상이다"나 "성분이 모두 동형사상인 자연 변환은 자연 동형이다"와 견줍니다. 역사상을 직접 만들지 않고도 동형임을 보일 수 있게 해 주듯, 이 판정은 거꾸로 가는 $G$나 $\eta$, $\varepsilon$을 만들지 않고도 동치를 보일 수 있게 해 준다는 것입니다. 교재는 증명을 연습문제로 남기고, 그 연습문제는 대상마다 원상과 동형사상을 고르는 것으로 시작합니다. 범주론의 집합론적 바탕을 정리한 Shulman 의 해설은 이 구성을 클래스에 대한 선택 공리를 쓰는 예의 하나로 듭니다. 이 사이트는 고른 결과를 증인으로 가정에 두고, 선택함수가 있을 때의 꼴을 (4)로 따로 적습니다.

## 확인 질문

:::check[본질적 전사의 증인이 있으면 F 는 대상에서 본질적으로 전사인가?]
그렇습니다. 증인 $(G_0, \varepsilon)$의 $\varepsilon_B$가 $F(G_0(B))$에서 $B$로의 동형사상이므로 모든 $B$에서 $F(G_0(B)) \cong B$입니다. 거꾸로 본질적으로 전사이면 집합 $W_B$가 모두 공집합이 아니고, 그 집합족에 선택함수가 있으면 증인이 생깁니다((4)).
:::

:::check[(2)에서 g 가 항등사상 1_B 이면 G(g) 는 무엇인가?]
$1_{G_0(B)}$입니다. $F(1_{G_0(B)}) = 1_{F(G_0(B))} = \varepsilon_B^{-1} \circ 1_B \circ \varepsilon_B$이므로, $F$를 씌워 $\varepsilon_B^{-1} \circ 1_B \circ \varepsilon_B$가 되는 하나뿐인 사상이 $1_{G_0(B)}$입니다.
:::

:::check[(5)에서 F 가 대상에서 단사이면 함수 s 를 따로 줄 필요가 있는가?]
없습니다. $F_{\mathrm{Ob}}$이 단사이면 $D \in O$마다 $F(C) = D$인 $C$가 하나뿐이므로, 그것을 $s(D)$로 하는 함수가 하나로 정해집니다. 실제로 (iii)에 의해 이때는 동치보다 강한 범주의 동형을 얻습니다.
:::
