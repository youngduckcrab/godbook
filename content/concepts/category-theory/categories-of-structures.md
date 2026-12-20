---
title: 집합·군·위상공간의 범주
title_en: Categories of Sets, Groups and Spaces
aliases: [집합의 범주, 모노이드의 범주, 군의 범주, 아벨군의 범주, 환의 범주, 가환환의 범주, 체의 범주, 가군의 범주, 위상공간의 범주, 바탕 집합, 밑점이 있는 위상공간, 밑점이 있는 위상공간의 범주, pointed space, category of sets, category of groups, category of topological spaces, underlying set]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 집합 하나를 정하고, 그 부분집합을 바탕으로 하는 집합·모노이드·군·아벨군·환·가환환·체·가군·위상공간을 대상으로, 정의역과 공역을 붙인 준동형이나 연속함수를 사상으로 하는 범주를 만든다. 바탕 집합과 함수로 범주를 만드는 일반 구성을 먼저 보이고, 같은 함수라도 공역이 다르면 다른 사상이라는 것, 바탕이 되는 집합이 공집합일 때와 커질 때를 다룬다. 밑점이 있는 위상공간의 범주도 같은 구성으로 만든다.
requires: [set, subset, power-set, cartesian-product, function, injective-surjective-bijective, function-composition, composition-is-associative, inverse-function, recursion-theorem, cantors-theorem, number-of-functions, category, monoid, group, group-homomorphism, ring, ring-homomorphism, field, module, module-homomorphism, topological-space, continuous-map, composition-of-continuous-maps]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Examples 1.1.3, pp.11–12 와 Remark 1.1.2(d), p.11. Mon 과 Ab 는 1.2절 Functors, Examples 1.2.3(c), p.18, CRing 은 Examples 1.2.4(b), p.19, Field 는 2.1절 Definition and examples, Examples 2.1.3(e), p.46. 환의 약속은 0장 Introduction, Example 0.2, p.2. 영환과 공집합은 2.1절 Definition and examples, Definition 2.1.7 뒤 문단, p.48
    checked: original
    note: "출처 Examples 1.1.3(pp.11–12)은 집합과 함수의 범주 Set, 군과 군 준동형의 Grp, 환과 환 준동형의 Ring, 체 k 위의 벡터공간과 선형사상의 Vect_k, 위상공간과 연속사상의 Top 을 들고, Set 의 합성은 보통의 함수의 합성, 항등사상은 'what you would expect' 라 하고, 이런 경우에는 합성과 항등사상을 따로 적지 않는다고 말한다. 이 항목은 출처 Set 의 대상('Its objects are sets', 모든 집합) 대신 집합 𝔘 를 하나 정해 바탕 집합이 𝔘 의 부분집합인 것만 모은다(까닭은 범주론 입문 강의 1단원 글과 출처 Remark 1.1.2(d), 3장). 출처의 Ab 와 Mon 은 Examples 1.2.3(c)(p.18), CRing 은 Examples 1.2.4(b)(p.19), Field('the category of fields, with ring homomorphisms as the maps')는 Examples 2.1.3(e)(p.46)에 나온다. 출처 Example 0.2(p.2)는 'rings … are always taken to have a multiplicative identity' 이고 환 준동형은 곱셈의 항등원을 지킨다고 약속한다. 이 항목의 Ring_𝔘 의 사상이 φ(1) = 1 인 환 준동형인 것은 이 약속을 따른 것이다. 출처 2.1절(p.48)은 'the trivial (one-element) ring is terminal in Ring' 이라 하므로 출처의 Ring 에는 영환이 있고, 이 항목의 Ring_𝔘 도 영환을 대상으로 둔다. 이 사이트의 '단위원을 갖는 환'은 1 ≠ 0 을 요구하므로, Ring_𝔘 의 대상은 '곱셈의 항등원을 갖는 환'으로 적었다. 확인 질문 'Set_𝔘 에서 공집합 ∅ 에서 A 로의 사상은 몇 개인가? A 에서 ∅ 로의 사상은?'의 앞 물음은 출처 2.1절(p.48)의 'the empty set is initial in Set' 과 같은 결론이다. 가군의 범주 Mod_{R,𝔘} 에 해당하는 출처의 예는 체 위의 벡터공간의 범주 Vect_k 이다. 사상을 세쌍 (S, T, f) 로 둔 것은 출처 Remark 1.1.2(e)(p.11)의 'Every map in every category has a definite domain and a definite codomain' 을 집합의 함수에서 지키려는 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합은 [[category|범주]]의 것이다. 함수, 합성, 항등함수 $i_A$는 [[function]], [[function-composition]], [[inverse-function]]의 것이고, $\mathscr{P}(X)$는 [[power-set|멱집합]]이다. 순서쌍 $((S, T), f)$를 **세쌍** $(S, T, f)$로 줄여 쓴다. 이 항목에서 $\mathfrak{U}$는 집합이다.

**바탕 집합과 함수로 만드는 범주.** $\mathcal{O}$가 집합이고 $\beta : \mathcal{O} \to \mathscr{P}(\mathfrak{U})$가 함수라 하자. $\beta(S)$를 $S$의 **바탕 집합**이라 한다. 집합 $H \subseteq (\mathcal{O} \times \mathcal{O}) \times \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$가 다음 세 조건을 만족한다고 하자.

- (H1) $(S, T, f) \in H$이면 $f$는 $\beta(S)$에서 $\beta(T)$로의 함수이다.
- (H2) $S \in \mathcal{O}$이면 $(S, S, i_{\beta(S)}) \in H$이다.
- (H3) $(S, T, f) \in H$이고 $(T, V, g) \in H$이면 $(S, V, g \circ f) \in H$이다.

이때 $\operatorname{Ob} = \mathcal{O}$, $\operatorname{Mor} = H$, $\operatorname{dom}(S, T, f) = S$, $\operatorname{cod}(S, T, f) = T$, $1_S = (S, S, i_{\beta(S)})$로 두고, 합성할 수 있는 쌍 $((T, V, g), (S, T, f))$의 합성을
$$
(T, V, g) \circ (S, T, f) = (S, V, g \circ f)
$$
로 정한 여섯 가지를 $(\mathcal{O}, \beta, H)$가 **정하는 범주**라 한다.

**𝔘 안의 구조의 범주.** 다음 아홉 범주는 모두 위의 구성으로 정한다. 대상의 집합 $\mathcal{O}$, 바탕 집합 $\beta$, 사상의 집합 $H$를 차례로 적는다. 사상의 집합은 언제나 "$(S, T, f) \in (\mathcal{O} \times \mathcal{O}) \times \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$이고 $f$가 $\beta(S)$에서 $\beta(T)$로의 [조건]인 함수"인 세쌍 전체이므로 조건만 적는다.

| 범주 | 대상 | 바탕 집합 | 사상의 조건 |
|---|---|---|---|
| $\mathbf{Set}_{\mathfrak{U}}$ | $\mathfrak{U}$의 부분집합 $A$ | $A$ | 없음 |
| $\mathbf{Mon}_{\mathfrak{U}}$ | [[monoid\|모노이드]] $(M, \ast)$, $M \subseteq \mathfrak{U}$ | $M$ | 모노이드 준동형 |
| $\mathbf{Grp}_{\mathfrak{U}}$ | [[group\|군]] $(G, \ast)$, $G \subseteq \mathfrak{U}$ | $G$ | [[group-homomorphism\|군 준동형]] |
| $\mathbf{Ab}_{\mathfrak{U}}$ | 아벨군 $(G, \ast)$, $G \subseteq \mathfrak{U}$ | $G$ | 군 준동형 |
| $\mathbf{Ring}_{\mathfrak{U}}$ | 곱셈의 항등원을 갖는 [[ring\|환]] $(R, +, \cdot)$, $R \subseteq \mathfrak{U}$ | $R$ | 곱셈의 항등원을 곱셈의 항등원으로 보내는 [[ring-homomorphism\|환 준동형]] |
| $\mathbf{CRing}_{\mathfrak{U}}$ | $\mathbf{Ring}_{\mathfrak{U}}$의 대상 가운데 가환환 | $R$ | $\mathbf{Ring}_{\mathfrak{U}}$와 같다 |
| $\mathbf{Field}_{\mathfrak{U}}$ | [[field\|체]] $(R, +, \cdot)$, $R \subseteq \mathfrak{U}$ | $R$ | $\mathbf{Ring}_{\mathfrak{U}}$와 같다 |
| $\mathbf{Mod}_{R, \mathfrak{U}}$ | $R$-[[module\|가군]] $M$, $M \subseteq \mathfrak{U}$ | $M$ | $R$-준동형([[module-homomorphism\|가군 준동형]]) |
| $\mathbf{Top}_{\mathfrak{U}}$ | [[topological-space\|위상공간]] $(X, \mathcal{T})$, $X \subseteq \mathfrak{U}$ | $X$ | [[continuous-map\|연속]] |

$\mathbf{Mod}_{R, \mathfrak{U}}$에서 $R$은 [[module|가군]]의 뜻의 단위원을 갖는 가환환이고, $R$-가군은 바탕 집합 $M$, 덧셈, 스칼라배를 차례로 적은 $(M, +, \cdot)$로 쓴다. 바탕 집합이 $\mathfrak{U}$의 부분집합인 영환도 $\mathbf{Ring}_{\mathfrak{U}}$의 대상이다. 이 범주들의 사상 $(S, T, f)$를 $S$와 $T$가 문맥에서 분명하면 $f$로 쓰기도 한다.

다음이 성립한다.

1. (구성) $(\mathcal{O}, \beta, H)$가 정하는 범주는 [[category|범주]]이고, $S, T \in \mathcal{O}$이면 그 사상 집합은 $\{f : (S, T, f) \in H\}$의 원소에 $S$와 $T$를 붙인 세쌍 전체, 곧 $\{(S', T', f) \in H : S' = S,\ T' = T\}$이다.
2. (아홉 범주) 위 표의 아홉 가지에서 $\mathcal{O}$와 $H$는 집합이고 (H1)–(H3)이 성립한다. 따라서 아홉 가지는 모두 범주이다.
3. (같은 함수, 다른 공역) $\mathbf{Set}_{\mathfrak{U}}$에서 $A, B, B' \subseteq \mathfrak{U}$이고 $f$가 $A$에서 $B$로의 함수이면서 $A$에서 $B'$로의 함수이며 $B \ne B'$이면, $(A, B, f)$와 $(A, B', f)$는 서로 다른 사상이다.
4. (𝔘 에 들지 않는 집합) $\mathscr{P}(\mathfrak{U}) \subseteq \mathfrak{U}$가 아니다. 따라서 $\mathscr{P}(\mathfrak{U})$는 $\mathbf{Set}_{\mathfrak{U}}$의 대상이 아니다.
5. (포함)
   - (i) $\mathfrak{U} \subseteq \mathfrak{U}'$이라 하자. 아홉 범주 각각(과 아래 (7)의 범주)에서 $\mathfrak{U}$에 대한 범주의 대상과 사상은 $\mathfrak{U}'$에 대한 범주의 대상과 사상이고, 두 범주의 정의역, 공역, 항등사상, 합성은 $\mathfrak{U}$에 대한 범주의 대상과 사상에서 값이 같다. 거꾸로 $\mathfrak{U}'$에 대한 범주의 대상 가운데 바탕 집합이 $\mathfrak{U}$의 부분집합인 것은 $\mathfrak{U}$에 대한 범주의 대상이고, $S$, $T$가 그런 두 대상이면 $S$에서 $T$로의 사상 집합은 두 범주에서 같다.
   - (ii) $\operatorname{Ob}\mathbf{Ab}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{Grp}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{Mon}_{\mathfrak{U}}$이고, 두 대상이 모두 작은 쪽 범주에 속하면 그 사이의 사상 집합은 세 범주에서 같다. 마찬가지로 $\operatorname{Ob}\mathbf{Field}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{CRing}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{Ring}_{\mathfrak{U}}$이고, 두 대상이 모두 작은 쪽 범주에 속하면 사상 집합은 세 범주에서 같다. 정의역, 공역, 항등사상, 합성도 같다.
6. ($\mathfrak{U} = \emptyset$) $\mathbf{Set}_{\emptyset}$은 대상이 $\emptyset$ 하나이고 사상이 $(\emptyset, \emptyset, \emptyset)$ 하나인 범주이다. $\mathbf{Top}_{\emptyset}$은 대상이 $(\emptyset, \{\emptyset\})$ 하나이고 사상이 하나인 범주이다. 나머지 일곱 범주는 빈 범주이다.
7. (밑점이 있는 위상공간) 위상공간 $(X, \mathcal{T})$와 $x_0 \in X$의 순서쌍 $((X, \mathcal{T}), x_0)$를 **밑점이 있는 위상공간**이라 하고 $x_0$을 그 **밑점**이라 한다. $\mathcal{O}$를 $X \subseteq \mathfrak{U}$인 밑점이 있는 위상공간 전체, $\beta((X, \mathcal{T}), x_0) = X$로 두고, 사상의 조건을 "연속이고 밑점을 밑점으로 보낸다"로 두면, 곧 $H$를 $f$가 $(X, \mathcal{T})$에서 $(Y, \mathcal{T}')$로의 연속함수이고 $f(x_0) = y_0$인 세쌍 $(((X, \mathcal{T}), x_0), ((Y, \mathcal{T}'), y_0), f)$ 전체로 두면, $\mathcal{O}$와 $H$는 집합이고 (H1)–(H3)이 성립한다. 이 범주를 $\mathbf{Top}_{*, \mathfrak{U}}$로 쓴다. $\mathfrak{U} = \emptyset$이면 빈 범주이다.
:::

:::english
Categories and hom-sets are those of the item on categories. Functions, composites and identity functions $i_A$ are those of the language-of-mathematics items, and $\mathscr{P}(X)$ is the power set. The ordered pair $((S, T), f)$ is abbreviated to the **triple** $(S, T, f)$. In this item $\mathfrak{U}$ is a set.

**Categories built from underlying sets and functions.** Let $\mathcal{O}$ be a set and $\beta : \mathcal{O} \to \mathscr{P}(\mathfrak{U})$ a function; $\beta(S)$ is the **underlying set** of $S$. Let $H \subseteq (\mathcal{O} \times \mathcal{O}) \times \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$ be a set satisfying: (H1) if $(S, T, f) \in H$, then $f$ is a function from $\beta(S)$ to $\beta(T)$; (H2) if $S \in \mathcal{O}$, then $(S, S, i_{\beta(S)}) \in H$; (H3) if $(S, T, f) \in H$ and $(T, V, g) \in H$, then $(S, V, g \circ f) \in H$. The six pieces of data $\operatorname{Ob} = \mathcal{O}$, $\operatorname{Mor} = H$, $\operatorname{dom}(S, T, f) = S$, $\operatorname{cod}(S, T, f) = T$, $1_S = (S, S, i_{\beta(S)})$ and $(T, V, g) \circ (S, T, f) = (S, V, g \circ f)$ are called the category **determined by** $(\mathcal{O}, \beta, H)$.

**Categories of structures in 𝔘.** The following nine categories are all defined by this construction. In each case the morphisms are the triples $(S, T, f) \in (\mathcal{O} \times \mathcal{O}) \times \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$ with $f$ a function from $\beta(S)$ to $\beta(T)$ satisfying a condition: $\mathbf{Set}_{\mathfrak{U}}$ (subsets $A$ of $\mathfrak{U}$; no condition); $\mathbf{Mon}_{\mathfrak{U}}$ (monoids $(M, \ast)$ with $M \subseteq \mathfrak{U}$; monoid homomorphisms); $\mathbf{Grp}_{\mathfrak{U}}$ and $\mathbf{Ab}_{\mathfrak{U}}$ (groups, respectively abelian groups, with underlying set in $\mathfrak{U}$; group homomorphisms); $\mathbf{Ring}_{\mathfrak{U}}$ (rings with a multiplicative identity, underlying set in $\mathfrak{U}$; ring homomorphisms sending the multiplicative identity to the multiplicative identity); $\mathbf{CRing}_{\mathfrak{U}}$ and $\mathbf{Field}_{\mathfrak{U}}$ (the commutative ones, respectively fields; the same morphisms); $\mathbf{Mod}_{R, \mathfrak{U}}$ ($R$-modules with underlying set in $\mathfrak{U}$, for a commutative ring $R$ with unity; $R$-homomorphisms); $\mathbf{Top}_{\mathfrak{U}}$ (topological spaces $(X, \mathcal{T})$ with $X \subseteq \mathfrak{U}$; continuous maps). A zero ring whose underlying set is a subset of $\mathfrak{U}$ is also an object of $\mathbf{Ring}_{\mathfrak{U}}$. A morphism $(S, T, f)$ is also written $f$ when $S$ and $T$ are clear.

The following hold.

1. (The construction) The category determined by $(\mathcal{O}, \beta, H)$ is a category, and its hom-set from $S$ to $T$ is $\{(S', T', f) \in H : S' = S,\ T' = T\}$.
2. (The nine categories) In each of the nine cases $\mathcal{O}$ and $H$ are sets and (H1)–(H3) hold, so all nine are categories.
3. (Same function, different codomains) In $\mathbf{Set}_{\mathfrak{U}}$, if $A, B, B' \subseteq \mathfrak{U}$, $f$ is a function from $A$ to $B$ and also from $A$ to $B'$, and $B \ne B'$, then $(A, B, f)$ and $(A, B', f)$ are different morphisms.
4. (A set not in 𝔘) $\mathscr{P}(\mathfrak{U}) \subseteq \mathfrak{U}$ fails. Hence $\mathscr{P}(\mathfrak{U})$ is not an object of $\mathbf{Set}_{\mathfrak{U}}$.
5. (Inclusions)
   - (i) Let $\mathfrak{U} \subseteq \mathfrak{U}'$. In each of the nine cases (and for the category of (7) below) the objects and morphisms of the category for $\mathfrak{U}$ are objects and morphisms of the category for $\mathfrak{U}'$, and domains, codomains, identities and composites agree on them. Conversely, an object of the category for $\mathfrak{U}'$ whose underlying set is a subset of $\mathfrak{U}$ is an object of the category for $\mathfrak{U}$, and for two such objects $S$, $T$ the hom-sets from $S$ to $T$ in the two categories are equal.
   - (ii) $\operatorname{Ob}\mathbf{Ab}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{Grp}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{Mon}_{\mathfrak{U}}$, and for two objects of the smaller category the hom-sets agree in all three. Likewise $\operatorname{Ob}\mathbf{Field}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{CRing}_{\mathfrak{U}} \subseteq \operatorname{Ob}\mathbf{Ring}_{\mathfrak{U}}$ with the same hom-sets. Domains, codomains, identities and composites also agree.
6. ($\mathfrak{U} = \emptyset$) $\mathbf{Set}_{\emptyset}$ has one object $\emptyset$ and one morphism $(\emptyset, \emptyset, \emptyset)$. $\mathbf{Top}_{\emptyset}$ has one object $(\emptyset, \{\emptyset\})$ and one morphism. The other seven are the empty category.
7. (Pointed spaces) A **pointed space** is a pair $((X, \mathcal{T}), x_0)$ of a topological space and a point $x_0 \in X$, its **base point**. Let $\mathcal{O}$ be the set of pointed spaces with $X \subseteq \mathfrak{U}$, $\beta((X, \mathcal{T}), x_0) = X$, and let $H$ consist of the triples $(((X, \mathcal{T}), x_0), ((Y, \mathcal{T}'), y_0), f)$ with $f$ continuous and $f(x_0) = y_0$. Then $\mathcal{O}$ and $H$ are sets and (H1)–(H3) hold. This category is written $\mathbf{Top}_{*, \mathfrak{U}}$. If $\mathfrak{U} = \emptyset$ it is the empty category.
:::

## 직관

교과서는 "모든 집합과 함수의 범주", "모든 군과 준동형의 범주"를 말합니다. 그러나 이 사이트에서 범주의 대상과 사상은 집합을 이루어야 하고, 모든 집합의 모임은 집합으로 다루지 않습니다([[set]]의 러셀의 역설 언급). 그래서 집합 $\mathfrak{U}$를 하나 정해 두고 바탕 집합이 $\mathfrak{U}$의 부분집합인 것만 모읍니다. $\mathfrak{U}$를 넉넉하게 잡으면 한 번에 다루는 집합과 군은 모두 들어옵니다. (5)의 (i)은 $\mathfrak{U}$를 키워도 이미 있던 대상과 사상의 계산이 바뀌지 않는다는 것입니다. 그러나 어떤 $\mathfrak{U}$를 잡아도 모든 집합이 들어오지는 않습니다((4)).

사상을 함수 $f$ 하나가 아니라 세쌍 $(S, T, f)$로 두는 까닭은 공역 때문입니다. [[function]]에서 공역은 집합 $f$만으로 정해지지 않으므로, 함수만으로는 [[category|범주]]의 $\operatorname{cod}$를 정할 수 없습니다. 세쌍은 정의역과 공역을 함께 들고 다닙니다.

일반 구성 (1)이 하는 일은 단순합니다. 범주의 결합법칙과 항등법칙은 함수의 합성의 결합법칙과 항등함수의 성질이 그대로 넘어온 것이고, 각 범주에서 확인할 것은 "항등함수가 사상이다"(H2)와 "사상의 합성이 사상이다"(H3)뿐입니다. 그 둘은 군 준동형, 연속함수 등의 항목에 이미 있습니다.

:::remark[(1)의 증명]
$\operatorname{dom}$, $\operatorname{cod}$, 항등사상, 합성은 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수이다. 항등사상의 값 $(S, S, i_{\beta(S)})$는 (H2)에 의해 $H$에 속한다. 합성할 수 있는 쌍은 $\operatorname{dom}(T', V, g) = T' = T = \operatorname{cod}(S, T, f)$인 쌍이므로 $((T, V, g), (S, T, f))$ 꼴이고, (H1)에 의해 $f : \beta(S) \to \beta(T)$, $g : \beta(T) \to \beta(V)$이므로 [[function-composition|합성]] $g \circ f : \beta(S) \to \beta(V)$가 정해지며, (H3)에 의해 $(S, V, g \circ f) \in H$이다. 또 $g \circ f \subseteq \beta(S) \times \beta(V) \subseteq \mathfrak{U} \times \mathfrak{U}$이다.

(C1), (C2)는 세쌍의 첫째·둘째 성분에서 바로 나온다. (C3): $(S, T, f)$, $(T, V, g)$, $(V, W, h)$이면 두 쪽은 $(S, W, (h \circ g) \circ f)$와 $(S, W, h \circ (g \circ f))$이고 [[composition-is-associative|합성의 결합법칙]]에 의해 같다. (C4): $f : \beta(S) \to \beta(T)$이면 $f \circ i_{\beta(S)}$와 $i_{\beta(T)} \circ f$는 정의역이 $\beta(S)$이고 모든 $x \in \beta(S)$에서 값이 $f(x)$이므로 [[function]]의 함수의 같음에 의해 $f$와 같다. 따라서 $(S, T, f) \circ 1_S = (S, T, f)$이고 $1_T \circ (S, T, f) = (S, T, f)$이다. 사상 집합은 정의역이 $S$이고 공역이 $T$인 원소, 곧 첫째·둘째 성분이 $S$, $T$인 세쌍 전체이다.
:::

:::remark[(2)의 증명]
**집합이다.** 모노이드 $(M, \ast)$에서 $\ast \subseteq (M \times M) \times M \subseteq (\mathfrak{U} \times \mathfrak{U}) \times \mathfrak{U}$이므로 $\operatorname{Ob}\mathbf{Mon}_{\mathfrak{U}}$는 $\mathscr{P}(\mathfrak{U}) \times \mathscr{P}((\mathfrak{U} \times \mathfrak{U}) \times \mathfrak{U})$에서 "모노이드이다"라는 조건으로 고른 부분집합이다. 군, 아벨군도 같다. 환, 가환환, 체는 두 연산을 가지므로 $(\mathscr{P}(\mathfrak{U}) \times \mathscr{P}((\mathfrak{U} \times \mathfrak{U}) \times \mathfrak{U})) \times \mathscr{P}((\mathfrak{U} \times \mathfrak{U}) \times \mathfrak{U})$의 부분집합이다. $R$-가군의 스칼라배는 $(R \times \mathfrak{U}) \times \mathfrak{U}$의 부분집합이다. 위상공간 $(X, \mathcal{T})$에서 $\mathcal{T} \subseteq \mathscr{P}(X) \subseteq \mathscr{P}(\mathfrak{U})$이므로 $\operatorname{Ob}\mathbf{Top}_{\mathfrak{U}} \subseteq \mathscr{P}(\mathfrak{U}) \times \mathscr{P}(\mathscr{P}(\mathfrak{U}))$이다. $\operatorname{Ob}\mathbf{Set}_{\mathfrak{U}} = \mathscr{P}(\mathfrak{U})$이다. 바탕 집합 $\beta$는 첫째 성분을 내는 함수이고(집합의 경우는 $\beta(A) = A$), [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수이다. $H$는 $(\mathcal{O} \times \mathcal{O}) \times \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$에서 조건으로 고른 부분집합이다. (H1)은 $H$의 정의에 들어 있다.

**(H2)와 (H3).** 집합: 항등함수와 합성은 함수이다. 모노이드: [[monoid|모노이드]]의 (3). 군과 아벨군: [[group-homomorphism|군 준동형]]의 (4). 환: [[ring-homomorphism|환 준동형]]의 (6)에 의해 항등함수와 환 준동형의 합성은 환 준동형이고, $i_R(1) = 1$이며, $\varphi(1) = 1$이고 $\psi(1) = 1$이면 $(\psi \circ \varphi)(1) = \psi(1) = 1$이다. 가환환과 체도 같은 사상이므로 같다. 가군: [[module-homomorphism|가군 준동형]]의 (3). 위상공간: [[continuous-map|연속함수]]의 (1)과 [[composition-of-continuous-maps|연속함수의 합성]]의 (1).
:::

:::remark[(3)–(7)의 증명]
(3) 순서쌍 $((A, B), f)$와 $((A, B'), f)$는 첫째 성분 $(A, B) \ne (A, B')$가 다르므로 다르다.

(4) $\mathscr{P}(\mathfrak{U}) \subseteq \mathfrak{U}$라 하자. $u \in \mathfrak{U}$에 대하여 $u \in \mathscr{P}(\mathfrak{U})$이면 $g(u) = u$, 그렇지 않으면 $g(u) = \emptyset$으로 정하면, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g : \mathfrak{U} \to \mathscr{P}(\mathfrak{U})$는 함수이다. $X \in \mathscr{P}(\mathfrak{U})$이면 가정에 의해 $X \in \mathfrak{U}$이고 $g(X) = X$이므로 $g$는 [[injective-surjective-bijective|전사]]이다. 이것은 [[cantors-theorem|칸토어 정리]]의 (2)에 어긋난다.

(5) (i) $\mathfrak{U} \subseteq \mathfrak{U}'$이면 $\mathscr{P}(\mathfrak{U}) \subseteq \mathscr{P}(\mathfrak{U}')$이고 $\mathfrak{U} \times \mathfrak{U} \subseteq \mathfrak{U}' \times \mathfrak{U}'$이다. 대상과 사상의 조건(모노이드이다, 준동형이다 등)은 $\mathfrak{U}$를 쓰지 않으므로, $\mathfrak{U}$에 대한 대상과 사상은 $\mathfrak{U}'$에 대한 조건도 만족한다. 정의역, 공역, 항등사상, 합성은 세쌍과 바탕 집합만으로 정해지므로 같다. 거꾸로 $\mathfrak{U}'$ 쪽 대상의 바탕 집합이 $\mathfrak{U}$의 부분집합이면, 그 대상의 나머지 성분(연산, 스칼라배, 위상, 밑점)은 바탕 집합(가군에서는 바탕 집합과 $R$)으로 만든 집합의 부분집합이거나 바탕 집합의 원소이므로 (2)의 증명의 집합에 들고, 대상의 조건은 $\mathfrak{U}$를 쓰지 않으므로 $\mathfrak{U}$ 쪽 대상이다. 그런 $S$, $T$ 사이의 $\mathfrak{U}'$ 쪽 사상 $(S, T, f)$에서 $f \subseteq \beta(S) \times \beta(T) \subseteq \mathfrak{U} \times \mathfrak{U}$이므로 $(S, T, f)$는 $\mathfrak{U}$ 쪽 사상이다. (ii) 아벨군은 군이고 군은 모노이드이며([[monoid|모노이드]]의 (1)), 두 군 사이의 함수가 모노이드 준동형인 것은 정확히 군 준동형일 때이다(같은 곳). 체는 가환환이고([[field|체]]의 정의), 체와 가환환은 곱셈의 항등원을 갖는 환이며, 세 범주의 사상의 조건은 같다.

(6) $\mathscr{P}(\emptyset) = \{\emptyset\}$이고 $\emptyset \times \emptyset = \emptyset$이므로 $\mathscr{P}(\emptyset \times \emptyset) = \{\emptyset\}$이다. 공집합은 $\emptyset$에서 $\emptyset$으로의 함수이므로 $\mathbf{Set}_{\emptyset}$의 사상은 $(\emptyset, \emptyset, \emptyset)$ 하나이다. $\emptyset$ 위의 위상은 $\{\emptyset\}$ 하나뿐이고([[topological-space|위상공간]]의 '공집합' 문단), 그 사이의 함수 $\emptyset$은 연속이다(역상이 모두 $\emptyset$이다). 모노이드와 군은 공집합이 아니고([[monoid|모노이드]]의 (2)의 (v), [[group|군]]의 (4)), 곱셈의 항등원을 갖는 환, 체, 가군은 덧셈이 군이므로 공집합이 아니다. 따라서 나머지 일곱 범주는 대상이 없고, [[category|범주]]의 (5)에 의해 빈 범주이다.

(7) $x_0 \in X \subseteq \mathfrak{U}$이므로 $\mathcal{O}$는 $\operatorname{Ob}\mathbf{Top}_{\mathfrak{U}} \times \mathfrak{U}$에서 "$x_0 \in X$"라는 조건으로 고른 부분집합이고, $H$도 (2)의 증명처럼 조건으로 고른 부분집합이다. (H1)은 $H$의 정의에 들어 있다. (H2): 항등함수는 연속이고([[continuous-map|연속함수]]의 (1)) $i_X(x_0) = x_0$이다. (H3): 연속함수의 합성은 연속이고([[composition-of-continuous-maps|연속함수의 합성]]의 (1)), $f(x_0) = y_0$이고 $g(y_0) = z_0$이면 $(g \circ f)(x_0) = z_0$이다. $\mathfrak{U} = \emptyset$이면 $X = \emptyset$이라 $x_0 \in X$인 $x_0$이 없으므로 대상이 없고, [[category|범주]]의 (5)에 의해 빈 범주이다.
:::

## 예시와 반례

:::example[원소가 둘인 𝔘 의 집합 범주]
$\mathfrak{U} = \{0, 1\}$이면 $\mathbf{Set}_{\mathfrak{U}}$의 대상은 $\emptyset$, $\{0\}$, $\{1\}$, $\{0, 1\}$의 넷입니다. $A$에서 $B$로의 함수는 [[number-of-functions|함수의 개수]]의 (3)에 의해 $|B|^{|A|}$개이므로, 사상 집합의 크기는 다음과 같습니다(행이 정의역, 열이 공역).

| | $\emptyset$ | $\{0\}$ | $\{1\}$ | $\{0, 1\}$ |
|---|---|---|---|---|
| $\emptyset$ | 1 | 1 | 1 | 1 |
| $\{0\}$ | 0 | 1 | 1 | 2 |
| $\{1\}$ | 0 | 1 | 1 | 2 |
| $\{0, 1\}$ | 0 | 1 | 1 | 4 |

사상은 모두 $18$개입니다. 집합 $f = \{(0, 0)\}$은 $\{0\}$에서 $\{0\}$으로의 함수이면서 $\{0\}$에서 $\{0, 1\}$로의 함수이고, (3)에 의해 $(\{0\}, \{0\}, f)$와 $(\{0\}, \{0, 1\}, f)$는 다른 사상입니다. 앞의 것은 $\{0\}$의 항등사상이고, 뒤의 것은 항등사상이 아닙니다.
:::

:::example[𝔘 = {0} 에서 𝔘 = ℤ 로 키운 군의 범주]
$\mathfrak{U} = \{0\}$이면 $\mathbf{Grp}_{\mathfrak{U}}$의 대상은 $\{0\}$ 위의 하나뿐인 군 하나입니다([[group|군]]의 (5)). 정수의 덧셈은 군이지만 $\mathbb{Z} \not\subseteq \{0\}$이므로 이 범주의 대상이 아닙니다. $\mathfrak{U} = \mathbb{Z}$로 키우면 $(\mathbb{Z}, +)$와 $(\{0\}, +)$가 모두 대상이고, (5)의 (i)에 의해 $\{0\}$ 위의 군의 항등사상은 두 범주에서 같은 세쌍입니다.
:::

:::counterexample[영환이 아닌 환 위의 영 준동형은 환의 범주의 사상이 아니다]
$\mathfrak{U}$가 집합이고 $(R, +, \cdot)$가 $R \subseteq \mathfrak{U}$이고 $1 \ne 0$인 곱셈의 항등원을 갖는 환이라 합시다. 모든 $a \in R$에서 $\varphi(a) = 0$인 함수 $\varphi : R \to R$은 [[ring-homomorphism|환 준동형]]의 (7)의 (iii)의 영 준동형이므로 환 준동형이지만 $\varphi(1) = 0 \ne 1$이므로 $(R, R, \varphi)$는 $\mathbf{Ring}_{\mathfrak{U}}$의 사상이 아닙니다. $\mathbf{Ring}_{\mathfrak{U}}$의 사상의 조건은 [[ring-homomorphism|환 준동형]]의 정의보다 강합니다.
:::

## 확인 질문

:::check[Set_𝔘 에서 공집합 ∅ 에서 A 로의 사상은 몇 개인가? A 에서 ∅ 로의 사상은?]
$\emptyset$에서 $A$로의 사상은 $(\emptyset, A, \emptyset)$ 하나입니다. 공집합에서 가는 함수는 공집합 하나뿐이기 때문입니다. $A$에서 $\emptyset$으로의 사상은 $A = \emptyset$일 때 하나, $A \ne \emptyset$일 때 없습니다. 공집합이 아닌 집합에서 공집합으로 가는 함수는 없기 때문입니다([[function]]의 예시).
:::

:::check[Grp_𝔘 의 사상 (G, H, φ) 와 Mon_𝔘 의 사상 (G, H, φ) 는 같은가?]
$G$와 $H$가 군이면 같은 세쌍입니다. (5)의 (ii)에 의해 두 군 사이의 사상 집합은 두 범주에서 같습니다. 모노이드 준동형의 둘째 조건 $\varphi(e) = e'$은 군 준동형이면 저절로 성립하기 때문입니다.
:::
