---
title: 부분범주
title_en: Subcategory
aliases: [충만 부분범주, 포함 함자, 함자의 상, subcategory, full subcategory, inclusion functor]
kind: definition
field: category-theory
msc: ["18A05", "18A10"]
level: undergrad
summary: 범주의 대상과 사상 가운데 일부를 골라, 정의역과 공역, 항등사상, 합성을 그대로 물려받은 범주를 부분범주라 하고, 고른 대상 사이의 사상을 모두 가진 것을 충만 부분범주라 한다. 부분범주는 대상의 부분집합과 사상의 부분집합으로 정해지고, 포함 함자는 늘 충실하며 충만한 것은 정확히 충만 부분범주일 때이다. 동형사상과 동형인 대상이 부분범주에서 어떻게 보이는지, 함자의 값을 부분범주로 줄이는 것, 대상에서 단사인 함자의 상이 부분범주라는 것을 보이고, 구조의 범주 사이의 포함이 충만 부분범주라는 것을 확인한다.
requires: [set, subset, function, injective-surjective-bijective, category, isomorphism-in-a-category, functor, examples-of-functors, faithful-and-full-functor, categories-of-structures, small-categories-as-structures, monoid, preorder]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Definition 1.2.18 과 그 뒤 두 문단, p.25, Warning 1.2.19, pp.25–26, 연습문제 1.2.29, p.27. 1.3절 Example 1.3.20, p.35. 4.3절 Lemma 4.3.8 앞 문단, p.103
    checked: original
    note: "정의는 출처 Definition 1.2.18(p.25)의 것이다. 출처는 부분범주를 ob(A) 의 부분 모임과 S, S′ 마다 A(S, S′) 의 부분 모임으로서 합성과 항등사상에 닫힌 것으로, 충만 부분범주를 모든 S, S′ 에서 S(S, S′) = A(S, S′) 인 것으로 정한다. 이 항목은 부분범주를 그 자체로 범주인 것으로 정의하고, 출처의 꼴(대상과 사상의 부분집합으로 정하기)이 같은 것임을 (2)로 증명했다. 같은 쪽의 뒤 문단은 충만 부분범주가 대상만 말하면 정해진다고 하고 'Ab is the full subcategory of Grp consisting of the groups that are abelian' 을 예로 든다. 이것이 (3)과 (8)의 (ii)이다. 그다음 문단은 포함 함자 I : S → A 가 'automatically faithful' 이고 충만한 것은 정확히 충만 부분범주일 때라고 하며, 이것이 (4)이다. 출처 Example 1.3.20(p.35)도 포함 함자가 'faithful (like any inclusion of subcategories)' 라고 쓴다. 출처 Warning 1.2.19(pp.25–26)는 함자의 상이 부분범주가 아닐 수 있다고 하고, 대상 A, B, B′, C 와 사상 f : A → B, g : B′ → C 인 범주에서 F(B) = F(B′) 인 함자로 그 예를 든다. (7)이 대상에서 단사인 함자의 상은 부분범주라는 것이고, 반례 '대상을 겹치게 보내는 함자의 값 전체는 부분범주가 아닐 수 있다'는 출처 Warning 1.2.19 의 예와 같은 발상이다. 출처 Lemma 4.3.8 앞 문단(p.103)은 충만 부분범주의 두 대상 사이의 사상과 동형을 어느 범주에서 보아도 같다고 말하며, (5)의 둘째 문장이 그것이다. 출처 연습문제 1.2.29(p.27)는 (a) 순서집합의 부분범주와 (b) 군의 부분범주('Careful!')와 그 가운데 충만한 것을 묻는다. 예시 '정수의 덧셈 모노이드가 정하는 범주의 부분범주'와 첫째 확인 질문은 (b)와 같은 대상을 본 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 대상, 사상, 사상 집합, 합성할 수 있는 쌍, 두 범주의 같음, 빈 범주는 [[category|범주]]의 것이고, 동형사상과 $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 함자의 합성, 사상 집합 사이의 함수 $F_{A, A'}$은 [[functor|함자]]의 것이고, 충실과 충만은 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이다. 아래에서 $\mathscr{A}$와 $\mathscr{C}$는 범주이다.

**부분범주.** 범주 $\mathscr{S}$가 $\mathscr{A}$의 **부분범주**(subcategory)인 것은 정확히 다음 넷이 성립할 때이다.

- $\operatorname{Ob}\mathscr{S} \subseteq \operatorname{Ob}\mathscr{A}$이고 $\operatorname{Mor}\mathscr{S} \subseteq \operatorname{Mor}\mathscr{A}$이다.
- 모든 $f \in \operatorname{Mor}\mathscr{S}$에서 $\operatorname{dom}_{\mathscr{S}} f = \operatorname{dom}_{\mathscr{A}} f$이고 $\operatorname{cod}_{\mathscr{S}} f = \operatorname{cod}_{\mathscr{A}} f$이다.
- 모든 $S \in \operatorname{Ob}\mathscr{S}$에서 $\mathscr{S}$의 항등사상 $1_S$는 $\mathscr{A}$의 항등사상 $1_S$와 같다.
- $(g, f)$가 $\mathscr{S}$에서 합성할 수 있는 쌍이면 $g \circ_{\mathscr{S}} f = g \circ_{\mathscr{A}} f$이다.

둘째 조건에 의해 $\mathscr{S}$에서 합성할 수 있는 쌍은 $\mathscr{A}$에서도 합성할 수 있으므로 넷째 조건의 오른쪽은 정해져 있다. 부분범주 $\mathscr{S}$가 모든 $S, S' \in \operatorname{Ob}\mathscr{S}$에서 $\mathscr{S}(S, S') = \mathscr{A}(S, S')$을 만족하면 $\mathscr{A}$의 **충만 부분범주**(full subcategory)라 한다.

**포함 함자.** $\mathscr{S}$가 $\mathscr{A}$의 부분범주이면, 값이 자기 자신인 두 함수 $\operatorname{Ob}\mathscr{S} \to \operatorname{Ob}\mathscr{A}$, $\operatorname{Mor}\mathscr{S} \to \operatorname{Mor}\mathscr{A}$의 순서쌍을 $\mathscr{S}$의 **포함 함자**(inclusion functor)라 하고 $I_{\mathscr{S}}$로 쓴다.

다음이 성립한다.

1. (사상 집합) $\mathscr{S}$가 $\mathscr{A}$의 부분범주이고 $S, S' \in \operatorname{Ob}\mathscr{S}$이면 $\mathscr{S}(S, S') = \mathscr{A}(S, S') \cap \operatorname{Mor}\mathscr{S}$이다. $f, g \in \operatorname{Mor}\mathscr{S}$일 때 $(g, f)$가 $\mathscr{S}$에서 합성할 수 있는 것은 정확히 $\mathscr{A}$에서 합성할 수 있을 때이다.
2. (두 부분집합으로 정하기) $O \subseteq \operatorname{Ob}\mathscr{A}$와 $M \subseteq \operatorname{Mor}\mathscr{A}$가 다음 셋을 만족한다고 하자.
   - (i) $f \in M$이면 $\operatorname{dom} f \in O$이고 $\operatorname{cod} f \in O$이다.
   - (ii) $S \in O$이면 $1_S \in M$이다.
   - (iii) $f, g \in M$이고 $(g, f)$가 $\mathscr{A}$에서 합성할 수 있는 쌍이면 $g \circ f \in M$이다.

   그러면 $\operatorname{Ob} = O$, $\operatorname{Mor} = M$으로 두고 $\mathscr{A}$의 $\operatorname{dom}$, $\operatorname{cod}$를 $M$으로, 항등사상을 정하는 함수를 $O$로, 합성을 $M$의 원소로 이루어진 합성할 수 있는 쌍 전체로 제한한 여섯 가지는 $\mathscr{A}$의 부분범주이다. 이것을 $O$와 $M$이 **정하는 부분범주**라 한다. 거꾸로 $\mathscr{S}$가 $\mathscr{A}$의 부분범주이면 $O = \operatorname{Ob}\mathscr{S}$, $M = \operatorname{Mor}\mathscr{S}$는 (i)–(iii)을 만족하고 $\mathscr{S}$는 이 $O$와 $M$이 정하는 부분범주이다. 따라서 $\mathscr{A}$의 두 부분범주는 대상의 집합과 사상의 집합이 각각 같으면 같다.
3. (충만 부분범주) $O \subseteq \operatorname{Ob}\mathscr{A}$이면
   $$
   \begin{aligned}
   M_O = \{f \in \operatorname{Mor}\mathscr{A} : \ &\operatorname{dom} f \in O, \\
   &\operatorname{cod} f \in O\}
   \end{aligned}
   $$
   은 $O$와 함께 (2)의 (i)–(iii)을 만족하고, $O$와 $M_O$가 정하는 부분범주는 충만 부분범주이다. 이것을 $O$가 **정하는 충만 부분범주**라 한다. $\mathscr{A}$의 부분범주 $\mathscr{S}$가 충만 부분범주인 것은 정확히 $\operatorname{Mor}\mathscr{S} = M_{\operatorname{Ob}\mathscr{S}}$일 때이고, 따라서 대상의 집합이 $O$인 충만 부분범주는 $O$가 정하는 충만 부분범주 하나뿐이다.
4. (포함 함자) $\mathscr{S}$가 $\mathscr{A}$의 부분범주이면 $I_{\mathscr{S}} : \mathscr{S} \to \mathscr{A}$는 함자이고 충실하며, 두 함수는 모두 단사이다. $I_{\mathscr{S}}$가 충만한 것은 정확히 $\mathscr{S}$가 충만 부분범주일 때이다. $\mathscr{A}$ 자신은 $\mathscr{A}$의 충만 부분범주이고 그 포함 함자는 항등 함자 $1_{\mathscr{A}}$이다.
5. (동형사상) $\mathscr{S}$가 $\mathscr{A}$의 부분범주이고 $f \in \operatorname{Mor}\mathscr{S}$가 $\mathscr{S}$의 동형사상이면 $f$는 $\mathscr{A}$의 동형사상이고 두 범주에서의 역사상은 같다. 따라서 $S, S' \in \operatorname{Ob}\mathscr{S}$가 $\mathscr{S}$에서 $S \cong S'$이면 $\mathscr{A}$에서도 $S \cong S'$이다. $\mathscr{S}$가 충만 부분범주이면 $f \in \operatorname{Mor}\mathscr{S}$가 $\mathscr{S}$의 동형사상인 것은 정확히 $\mathscr{A}$의 동형사상일 때이고, $S, S' \in \operatorname{Ob}\mathscr{S}$가 $\mathscr{S}$에서 동형인 것은 정확히 $\mathscr{A}$에서 동형일 때이다.
6. (값을 부분범주로 줄이기) $F : \mathscr{C} \to \mathscr{A}$가 함자이고 $\mathscr{S}$가 $\mathscr{A}$의 부분범주이며, 모든 $C \in \operatorname{Ob}\mathscr{C}$에서 $F(C) \in \operatorname{Ob}\mathscr{S}$이고 모든 $h \in \operatorname{Mor}\mathscr{C}$에서 $F(h) \in \operatorname{Mor}\mathscr{S}$라 하자. 그러면 같은 순서쌍 $(F_{\mathrm{Ob}}, F_{\mathrm{Mor}})$는 함자 $\mathscr{C} \to \mathscr{S}$이다. 이것을 $F'$으로 쓰면 $I_{\mathscr{S}} \circ F' = F$이다. $F'$이 충실한 것은 정확히 $F$가 충실할 때이다. $\mathscr{S}$가 충만 부분범주이면 $F'$이 충만한 것은 정확히 $F$가 충만할 때이다. 거꾸로 $G : \mathscr{C} \to \mathscr{S}$가 함자이면 $I_{\mathscr{S}} \circ G$는 $G$와 같은 순서쌍이고 함자 $\mathscr{C} \to \mathscr{A}$이다.
7. (함자의 상) $F : \mathscr{C} \to \mathscr{A}$가 함자이고 $F_{\mathrm{Ob}}$이 단사라 하자. $O = \{F(C) : C \in \operatorname{Ob}\mathscr{C}\}$와 $M = \{F(h) : h \in \operatorname{Mor}\mathscr{C}\}$는 (2)의 (i)–(iii)을 만족한다. $O$와 $M$이 정하는 부분범주를 $F$의 **상**이라 한다. $F$는 (6)에 의해 자기 상으로의 함자이기도 하다. $F$가 충만하기도 하면 $F$의 상은 $O$가 정하는 충만 부분범주이다.
8. (구조의 범주) [[categories-of-structures|집합·군·위상공간의 범주]]의 범주들에 대하여 다음이 성립한다.
   - (i) $\mathfrak{U} \subseteq \mathfrak{U}'$이면, 그 항목의 아홉 범주와 $\mathbf{Top}_{*}$ 각각에서 $\mathfrak{U}$에 대한 범주는 $\mathfrak{U}'$에 대한 범주의 충만 부분범주이다. 그 대상의 집합은 $\mathfrak{U}'$에 대한 범주의 대상 가운데 바탕 집합이 $\mathfrak{U}$의 부분집합인 것 전체이다.
   - (ii) $\mathbf{Ab}_{\mathfrak{U}}$는 $\mathbf{Grp}_{\mathfrak{U}}$의, $\mathbf{Grp}_{\mathfrak{U}}$는 $\mathbf{Mon}_{\mathfrak{U}}$의, $\mathbf{Field}_{\mathfrak{U}}$는 $\mathbf{CRing}_{\mathfrak{U}}$의, $\mathbf{CRing}_{\mathfrak{U}}$는 $\mathbf{Ring}_{\mathfrak{U}}$의 충만 부분범주이다.
   - (iii) (i)과 (ii)의 포함 함자는 [[examples-of-functors|함자의 예]]의 (3)의 대상과 사상을 그대로 보내는 함자와 같다.
9. (작은 경우와 부분범주의 부분범주)
   - (i) 빈 범주는 $\mathscr{A}$의 충만 부분범주이다. 곧 $\emptyset$이 정하는 충만 부분범주이다.
   - (ii) $\mathscr{S}$가 $\mathscr{A}$의 부분범주이고 $\mathscr{S}'$이 $\mathscr{S}$의 부분범주이면 $\mathscr{S}'$은 $\mathscr{A}$의 부분범주이고 $I_{\mathscr{S}'}^{\mathscr{A}} = I_{\mathscr{S}} \circ I_{\mathscr{S}'}^{\mathscr{S}}$이다. 여기서 위첨자는 포함 함자의 공역이다. 둘 다 충만 부분범주이면 $\mathscr{S}'$은 $\mathscr{A}$의 충만 부분범주이다.
:::

:::english
Categories, hom-sets and composable pairs are those of the item on categories; functors, $F_{A, A'}$, faithful and full functors are those of the items on functors. Below, $\mathscr{A}$ and $\mathscr{C}$ are categories.

**Subcategories.** A category $\mathscr{S}$ is a **subcategory** of $\mathscr{A}$ if $\operatorname{Ob}\mathscr{S} \subseteq \operatorname{Ob}\mathscr{A}$, $\operatorname{Mor}\mathscr{S} \subseteq \operatorname{Mor}\mathscr{A}$, and domains, codomains, identities and composites in $\mathscr{S}$ are those of $\mathscr{A}$. It is a **full subcategory** if moreover $\mathscr{S}(S, S') = \mathscr{A}(S, S')$ for all $S, S' \in \operatorname{Ob}\mathscr{S}$. The **inclusion functor** $I_{\mathscr{S}} : \mathscr{S} \to \mathscr{A}$ is the pair of inclusion functions.

1. (Hom-sets) $\mathscr{S}(S, S') = \mathscr{A}(S, S') \cap \operatorname{Mor}\mathscr{S}$, and a pair in $\operatorname{Mor}\mathscr{S}$ is composable in $\mathscr{S}$ exactly when it is composable in $\mathscr{A}$.
2. (Determined by two subsets) If $O \subseteq \operatorname{Ob}\mathscr{A}$ and $M \subseteq \operatorname{Mor}\mathscr{A}$ satisfy (i) $f \in M$ implies $\operatorname{dom} f, \operatorname{cod} f \in O$, (ii) $S \in O$ implies $1_S \in M$, (iii) $M$ is closed under composition in $\mathscr{A}$, then restricting the structure of $\mathscr{A}$ gives a subcategory, the **subcategory determined by** $O$ and $M$. Every subcategory arises this way from its own object and morphism sets; two subcategories with the same object and morphism sets are equal.
3. (Full subcategories) For $O \subseteq \operatorname{Ob}\mathscr{A}$, the set $M_O$ of morphisms with domain and codomain in $O$ gives the **full subcategory determined by** $O$; it is the only full subcategory with object set $O$.
4. (Inclusion functor) $I_{\mathscr{S}}$ is a faithful functor, injective on objects and on morphisms, and it is full exactly when $\mathscr{S}$ is a full subcategory. $\mathscr{A}$ is a full subcategory of itself with inclusion functor $1_{\mathscr{A}}$.
5. (Isomorphisms) An isomorphism of $\mathscr{S}$ is an isomorphism of $\mathscr{A}$ with the same inverse. If $\mathscr{S}$ is full, a morphism of $\mathscr{S}$ is an isomorphism in $\mathscr{S}$ exactly when it is one in $\mathscr{A}$, and two objects of $\mathscr{S}$ are isomorphic in $\mathscr{S}$ exactly when they are in $\mathscr{A}$.
6. (Corestriction) If a functor $F : \mathscr{C} \to \mathscr{A}$ takes all its values in $\mathscr{S}$, the same pair is a functor $F' : \mathscr{C} \to \mathscr{S}$ with $I_{\mathscr{S}} \circ F' = F$; $F'$ is faithful exactly when $F$ is, and if $\mathscr{S}$ is full, $F'$ is full exactly when $F$ is. Conversely $I_{\mathscr{S}} \circ G$ is the same pair as $G$ for every functor $G : \mathscr{C} \to \mathscr{S}$.
7. (Image) If $F : \mathscr{C} \to \mathscr{A}$ is injective on objects, its values on objects and on morphisms determine a subcategory, the **image** of $F$; if $F$ is also full, the image is the full subcategory determined by $\{F(C)\}$.
8. (Categories of structures) For $\mathfrak{U} \subseteq \mathfrak{U}'$, each category for $\mathfrak{U}$ is a full subcategory of the one for $\mathfrak{U}'$; $\mathbf{Ab}_{\mathfrak{U}} \subseteq \mathbf{Grp}_{\mathfrak{U}} \subseteq \mathbf{Mon}_{\mathfrak{U}}$ and $\mathbf{Field}_{\mathfrak{U}} \subseteq \mathbf{CRing}_{\mathfrak{U}} \subseteq \mathbf{Ring}_{\mathfrak{U}}$ are full subcategories. Their inclusion functors are the functors (3) of the item on examples of functors.
9. (Small cases) The empty category is a full subcategory of $\mathscr{A}$. A subcategory of a subcategory is a subcategory, with the composite inclusion functor, and full when both are full.
:::

## 직관

군 안에서 부분군을 고르듯, 범주 안에서 대상과 사상을 일부 골라 그것만으로 범주가 되게 한 것이 부분범주입니다. 고른 사상의 양 끝은 고른 대상이어야 하고((2)의 (i)), 고른 대상의 항등사상과 고른 사상끼리의 합성도 골라 두어야 합니다((2)의 (ii), (iii)). 이 셋만 지키면 나머지 구조는 큰 범주에서 그대로 물려받습니다.

충만 부분범주는 대상만 고르고, 고른 대상 사이의 사상은 하나도 버리지 않은 것입니다. 아벨군의 범주가 군의 범주 안에서 그렇습니다. 두 아벨군 사이의 군 준동형은 모두 아벨군의 범주의 사상입니다. 사상을 버리지 않으니 동형인지 아닌지도 두 범주에서 같게 보입니다((5)). 사상을 버린 부분범주에서는 큰 범주에서 동형사상이던 것이 역사상을 잃어 동형사상이 아니게 될 수 있습니다(아래 첫째 확인 질문).

함자의 값 전체가 언제나 부분범주가 되는 것은 아닙니다. 서로 다른 두 대상이 같은 대상으로 가면, 원래는 이어지지 않던 두 사상의 값이 이어지게 되는데 그 합성은 값 가운데 없을 수 있습니다(아래 반례). 대상을 겹치지 않게 보내는 함자에서는 이런 일이 없고((7)), 그때 함자는 자기 상으로의 함자가 됩니다.

:::remark[(1)–(4)의 증명]
(1) 부분범주의 둘째 조건에 의해 $f \in \operatorname{Mor}\mathscr{S}$의 정의역과 공역은 두 범주에서 같다. 따라서 $f \in \mathscr{S}(S, S')$인 것은 정확히 $f \in \operatorname{Mor}\mathscr{S}$이고 $f \in \mathscr{A}(S, S')$일 때이다. 같은 까닭으로 $f, g \in \operatorname{Mor}\mathscr{S}$이면 $\operatorname{dom}_{\mathscr{S}} g = \operatorname{cod}_{\mathscr{S}} f$인 것은 정확히 $\operatorname{dom}_{\mathscr{A}} g = \operatorname{cod}_{\mathscr{A}} f$일 때이다.

(2) (i)에 의해 $\operatorname{dom}$, $\operatorname{cod}$를 $M$으로 제한한 것은 $M$에서 $O$로의 함수이고, (ii)에 의해 항등사상을 정하는 함수를 $O$로 제한한 것은 $O$에서 $M$으로의 함수이며, (iii)에 의해 합성을 $M$의 원소로 이루어진 합성할 수 있는 쌍 전체로 제한한 것은 그 집합에서 $M$으로의 함수이다. (C1)–(C4)는 $\mathscr{A}$에서 모든 대상과 사상에 대해 성립하므로 $O$와 $M$의 원소에 대해서도 성립한다. 따라서 여섯 가지는 범주이고, 정의역, 공역, 항등사상, 합성이 $\mathscr{A}$의 것을 제한한 것이므로 부분범주의 네 조건이 성립한다. 거꾸로 $\mathscr{S}$가 부분범주이면, $f \in \operatorname{Mor}\mathscr{S}$의 $\operatorname{dom}_{\mathscr{A}} f = \operatorname{dom}_{\mathscr{S}} f$는 $\operatorname{Ob}\mathscr{S}$의 원소이고 공역도 그렇다((i)). $S \in \operatorname{Ob}\mathscr{S}$이면 $\mathscr{A}$의 $1_S$는 $\mathscr{S}$의 $1_S$와 같아 $\operatorname{Mor}\mathscr{S}$에 속한다((ii)). $f, g \in \operatorname{Mor}\mathscr{S}$가 $\mathscr{A}$에서 합성할 수 있으면 (1)에 의해 $\mathscr{S}$에서도 합성할 수 있고 $g \circ_{\mathscr{A}} f = g \circ_{\mathscr{S}} f \in \operatorname{Mor}\mathscr{S}$이다((iii)). $\mathscr{S}$의 여섯 가지는 부분범주의 조건에 의해 $\mathscr{A}$의 것을 제한한 것이므로, [[category|범주]]의 두 범주의 같음에 의해 $\mathscr{S}$는 이 $O$와 $M$이 정하는 부분범주와 같다. 마지막 문장은 이것에서 바로 나온다.

(3) $f \in M_O$이면 정의에 의해 (i)이 성립한다. $S \in O$이면 [[category|범주]]의 (C1)에 의해 $\operatorname{dom} 1_S = \operatorname{cod} 1_S = S \in O$이므로 $1_S \in M_O$이다. $f, g \in M_O$가 합성할 수 있으면 (C2)에 의해 $\operatorname{dom}(g \circ f) = \operatorname{dom} f \in O$, $\operatorname{cod}(g \circ f) = \operatorname{cod} g \in O$이므로 $g \circ f \in M_O$이다. 이 부분범주에서 $S, S' \in O$이면 (1)에 의해 사상 집합은 $\mathscr{A}(S, S') \cap M_O = \mathscr{A}(S, S')$이므로 충만 부분범주이다. 부분범주 $\mathscr{S}$에서 $O = \operatorname{Ob}\mathscr{S}$라 하자. (2)의 (i)에 의해 늘 $\operatorname{Mor}\mathscr{S} \subseteq M_O$이다. [[category|범주]]의 (1)에 의해 $M_O$는 $S, S' \in O$에 대한 $\mathscr{A}(S, S')$ 전체의 합집합이고 $\operatorname{Mor}\mathscr{S}$는 $\mathscr{S}(S, S')$ 전체의 합집합이므로, 모든 $S, S'$에서 $\mathscr{S}(S, S') = \mathscr{A}(S, S')$이면 $\operatorname{Mor}\mathscr{S} = M_O$이다. 거꾸로 $\operatorname{Mor}\mathscr{S} = M_O$이면 (1)에 의해 $\mathscr{S}(S, S') = \mathscr{A}(S, S') \cap M_O = \mathscr{A}(S, S')$이다. 마지막 문장은 이것과 (2)의 마지막 문장에서 나온다.

(4) 두 함수는 값이 자기 자신이므로 단사이다. 부분범주의 네 조건이 곧 [[functor|함자]]의 (F1), (F2), (F3)이므로 $I_{\mathscr{S}}$는 함자이다. $S, S' \in \operatorname{Ob}\mathscr{S}$에서 $(I_{\mathscr{S}})_{S, S'}$은 $\mathscr{S}(S, S')$에서 $\mathscr{A}(S, S')$으로 가는, 값이 자기 자신인 함수이므로 단사이고, 전사인 것은 정확히 $\mathscr{S}(S, S') = \mathscr{A}(S, S')$일 때이다(이미 (1)에 의해 $\mathscr{S}(S, S') \subseteq \mathscr{A}(S, S')$이다). 이것이 충실과 충만에 관한 두 문장이다. $O = \operatorname{Ob}\mathscr{A}$이면 $M_O = \operatorname{Mor}\mathscr{A}$이고, (3)에 의해 그것이 정하는 충만 부분범주는 제한할 것이 없어 $\mathscr{A}$ 자신이다. 그 포함 함자의 두 함수는 항등함수이므로 $1_{\mathscr{A}}$이다.
:::

:::remark[(5)–(9)의 증명]
(5) $g$가 $\mathscr{S}$에서 $f$의 역사상이면 $g \circ_{\mathscr{S}} f$와 $f \circ_{\mathscr{S}} g$가 $\mathscr{S}$의 항등사상인데, 부분범주의 조건에 의해 이것은 $\mathscr{A}$의 합성과 항등사상이다. 따라서 $g$는 $\mathscr{A}$에서도 $f$의 역사상이다. 동형인 대상에 관한 문장은 이것에서 나온다. $\mathscr{S}$가 충만 부분범주이면 (4)에 의해 $I_{\mathscr{S}}$는 충실하고 충만하므로, [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (3)의 (i)과 (ii)를 $I_{\mathscr{S}}$에 쓰면 나머지 두 문장이 나온다.

(6) $F$가 함자이므로 (F1)에 의해 $h \in \operatorname{Mor}\mathscr{C}$이면 $\operatorname{dom}_{\mathscr{A}} F(h) = F(\operatorname{dom} h)$이고, $F(h) \in \operatorname{Mor}\mathscr{S}$이므로 부분범주의 둘째 조건에 의해 $\operatorname{dom}_{\mathscr{S}} F(h) = \operatorname{dom}_{\mathscr{A}} F(h)$이다. 공역도 같다. 따라서 $(F_{\mathrm{Ob}}, F_{\mathrm{Mor}})$는 $\mathscr{S}$에 대해 (F1)을 만족한다. $(g, h)$가 $\mathscr{C}$에서 합성할 수 있으면 $(F(g), F(h))$는 방금 본 것에 의해 $\mathscr{S}$에서 합성할 수 있고, 넷째 조건에 의해 $F(g) \circ_{\mathscr{S}} F(h) = F(g) \circ_{\mathscr{A}} F(h) = F(g \circ h)$이다. 셋째 조건에 의해 $F(1_C) = 1_{F(C)}$는 $\mathscr{S}$의 항등사상이기도 하다. 따라서 $F'$은 함자이다. $I_{\mathscr{S}}$의 두 함수는 값이 자기 자신이므로 $I_{\mathscr{S}} \circ F'$의 두 함수는 $F$의 두 함수와 값이 같고, [[functor|함자]]의 함자의 같음에 의해 $I_{\mathscr{S}} \circ F' = F$이다. $C, C' \in \operatorname{Ob}\mathscr{C}$에서 $F'_{C, C'}$과 $F_{C, C'}$은 모든 $h$에서 값이 같은 함수이고 공역만 $\mathscr{S}(F(C), F(C'))$과 $\mathscr{A}(F(C), F(C'))$으로 다르다. 따라서 하나가 단사인 것은 정확히 다른 하나가 단사일 때이고, 충만 부분범주이면 두 공역이 같아 전사도 함께 간다. 마지막 문장은 (4)와 [[functor|함자]]의 (3)에서 나온다. $I_{\mathscr{S}}$의 함수가 값이 자기 자신이므로 합성의 값은 $G$의 값과 같다.

(7) (i) $F(h) \in M$이면 (F1)에 의해 $\operatorname{dom} F(h) = F(\operatorname{dom} h) \in O$이고 공역도 그렇다. (ii) $F(C) \in O$이면 (F3)에 의해 $1_{F(C)} = F(1_C) \in M$이다. (iii) $F(g), F(h) \in M$이 합성할 수 있으면 $F(\operatorname{dom} g) = \operatorname{dom} F(g) = \operatorname{cod} F(h) = F(\operatorname{cod} h)$이고 $F_{\mathrm{Ob}}$이 단사이므로 $\operatorname{dom} g = \operatorname{cod} h$이다. 따라서 $(g, h)$는 합성할 수 있고 (F2)에 의해 $F(g) \circ F(h) = F(g \circ h) \in M$이다. 둘째 문장은 (6)이다. $F$가 충만하다고 하자. (2)의 (i)에 의해 $M \subseteq M_O$이다. 거꾸로 $k \in M_O$이면 $\operatorname{dom} k = F(C)$, $\operatorname{cod} k = F(C')$인 $C, C'$이 있고, $F$가 충만하므로 $k = F(h)$인 $h \in \mathscr{C}(C, C')$이 있어 $k \in M$이다. 따라서 $M = M_O$이고 (3)에 의해 상은 $O$가 정하는 충만 부분범주이다.

(8) (i) [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)의 (i)에 의해 $\mathfrak{U}$에 대한 범주의 대상과 사상은 $\mathfrak{U}'$에 대한 범주의 대상과 사상이고 정의역, 공역, 항등사상, 합성의 값이 같다. 따라서 부분범주이다. 같은 번호의 뒷문장에 의해 대상의 집합은 바탕 집합이 $\mathfrak{U}$의 부분집합인 대상 전체이고 두 대상 사이의 사상 집합은 두 범주에서 같으므로 충만 부분범주이다. $\mathbf{Top}_{*}$도 같은 번호가 $\mathbf{Top}_{*, \mathfrak{U}}$를 포함해 말한다. (ii) 같은 항목의 (5)의 (ii)가 대상의 집합의 포함과 사상 집합, 정의역, 공역, 항등사상, 합성이 같다는 것을 말한다. 사상의 집합의 포함은 [[category|범주]]의 (1)에 의해 각 사상이 자기 사상 집합에 속한다는 것에서 나온다. (iii) 포함 함자와 [[examples-of-functors|함자의 예]]의 (3)의 함자는 둘 다 대상과 사상을 각각 자기 자신으로 보내는 두 함수의 순서쌍이므로 [[functor|함자]]의 함자의 같음에 의해 같다.

(9) (i) $O = \emptyset$이면 $M_\emptyset = \emptyset$이고((2)의 (i)), (3)에 의해 $\emptyset$이 정하는 충만 부분범주는 대상과 사상이 없는 범주, 곧 빈 범주([[category|범주]]의 (5))이다. (ii) $\operatorname{Ob}\mathscr{S}' \subseteq \operatorname{Ob}\mathscr{S} \subseteq \operatorname{Ob}\mathscr{A}$이고 사상도 그렇다. $\mathscr{S}'$의 정의역, 공역, 항등사상, 합성은 $\mathscr{S}$의 것과 같고 그것은 $\mathscr{A}$의 것과 같다. 포함 함자의 두 함수는 값이 자기 자신이므로 합성도 그렇다. 둘 다 충만하면 $S, S' \in \operatorname{Ob}\mathscr{S}'$에서 $\mathscr{S}'(S, S') = \mathscr{S}(S, S') = \mathscr{A}(S, S')$이다.
:::

## 예시와 반례

:::example[정수의 덧셈 모노이드가 정하는 범주의 부분범주]
$M = (\mathbb{Z}, +)$이 정하는 범주 $\mathscr{C}_M$은 대상이 항등원 $0$ 하나이고 사상의 집합이 $\mathbb{Z}$이며 합성이 덧셈입니다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (5)). (2)로 부분범주를 모두 찾아봅니다. $O = \emptyset$이면 (i)에 의해 $M$으로 쓸 수 있는 것은 $\emptyset$뿐이고, 빈 범주가 나옵니다. $O = \{0\}$이면 (ii)에 의해 항등사상 $0$이 들어 있어야 하고 (iii)에 의해 덧셈에 닫혀 있어야 하므로, 부분범주는 정확히 $0$을 품고 덧셈에 닫힌 $\mathbb{Z}$의 부분집합 $N$마다 하나씩입니다. 예를 들어 $N = \mathbb{Z}_{\geq 0}$([[monoid|모노이드]]의 (2)의 (i))은 부분범주를 정하지만, $\mathbb{Z}_{\geq 0}$은 $(\mathbb{Z}, +)$의 부분군이 아닙니다($1$의 역원 $-1$이 없습니다). 그래서 군이 정하는 범주의 부분범주는 부분군이 아니라 항등원을 품고 연산에 닫힌 부분집합에 대응합니다. 충만한 것은 $N = \mathbb{Z}$인 것과 빈 범주 둘뿐입니다((3)).
:::

:::counterexample[대상을 겹치게 보내는 함자의 값 전체는 부분범주가 아닐 수 있다]
$\mathscr{C}$를 네 원소 $0, 1, 2, 3$ 위의 준순서 $\preceq_1$이 정하는 범주라 합니다. 여기서 $\preceq_1$은 $i = 0, 1, 2, 3$에 대한 순서쌍 $(i, i)$ 넷과 $(0, 1)$, $(2, 3)$으로 이루어진 관계입니다. $\mathscr{A}$를 정수의 $\le$를 $\{0, 1, 2\}$로 제한한 준순서 $\preceq_2$가 정하는 범주라 합니다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)). 함수 $f$를 $f(0) = 0$, $f(1) = f(2) = 1$, $f(3) = 2$로 정하면 $(0, 1)$과 $(2, 3)$이 $(0, 1)$과 $(1, 2)$로 가므로 $f$는 순서를 지키는 함수이고([[preorder|준순서]]의 (6)), [[examples-of-functors|함자의 예]]의 (6)에 의해 함자 $F_f : \mathscr{C} \to \mathscr{A}$를 줍니다. 그 사상의 값 전체는
$$
\begin{aligned}
M = \{&(0, 0), (1, 1), (2, 2), \\
&(0, 1), (1, 2)\}
\end{aligned}
$$
입니다. $(1, 2)$와 $(0, 1)$은 $\mathscr{A}$에서 합성할 수 있고 그 합성은 $(0, 2)$인데 $(0, 2) \notin M$이므로 (2)의 (iii)이 깨집니다. 따라서 대상의 값 전체 $\{0, 1, 2\}$와 $M$은 부분범주를 정하지 않습니다. $F_f$는 서로 다른 대상 $1$, $2$를 같은 대상으로 보내므로 (7)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[예시의 범주에서 사상 1 은 𝒞_M 의 동형사상이다. 부분범주 ℤ≥0 에서도 동형사상인가?]
아닙니다. $\mathscr{C}_M$에서 $1$의 역사상은 $-1$입니다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (6)). 부분범주에서 역사상이 있다면 그것은 $\mathscr{C}_M$에서도 역사상이므로((5)) $-1$이어야 하는데, $-1 \notin \mathbb{Z}_{\geq 0}$입니다. 이 부분범주는 충만하지 않으므로 (5)의 둘째 문장과 어긋나지 않습니다.
:::

:::check[부분범주 𝒮 의 포함 함자가 충실하고 충만하며 대상에서 전사이면 𝒮 는 무엇인가?]
$\mathscr{A}$ 자신입니다. 충만하므로 (4)에 의해 $\mathscr{S}$는 충만 부분범주이고, 대상에서 전사이므로 $\operatorname{Ob}\mathscr{S} = \operatorname{Ob}\mathscr{A}$입니다. (3)에 의해 $\mathscr{S}$는 $\operatorname{Ob}\mathscr{A}$가 정하는 충만 부분범주이고, (4)의 마지막 문장에 의해 그것은 $\mathscr{A}$입니다.
:::
