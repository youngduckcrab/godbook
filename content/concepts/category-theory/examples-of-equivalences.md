---
title: 범주의 동치의 예
title_en: Examples of Equivalences of Categories
aliases: [유한집합의 범주, 대상이 하나인 범주의 범주, 대상이 하나인 범주와 모노이드, 충만 부분범주로의 포함, category of finite sets, one-object categories and monoids]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 충만 부분범주가 동형류마다 대상을 하나 이상 품고, 대상마다 그 대표와 동형사상을 정해 주는 두 함수가 주어지면 포함 함자는 동치를 준다. 그래서 유한집합마다 같은 개수의 {1, …, n} 에서 오는 전단사가 주어지면 유한집합의 범주는 집합 {1, …, n} 들만 남긴 충만 부분범주와 동치이다. 두 범주는 동형이 아니다. 대상이 하나인 범주의 범주는 모노이드의 범주와 동치이고, 자기 사상 모노이드를 주는 함자는 𝔘 의 원소가 둘 이상이면 범주의 동형이 아니다.
requires: [set, subset, cartesian-product, power-set, function, function-composition, inverse-function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, category, isomorphism-in-a-category, functor, faithful-and-full-functor, subcategory, isomorphism-of-categories, categories-of-structures, isomorphisms-of-structures, preorder, small-categories-as-structures, examples-of-functors, monoid, natural-transformation, natural-isomorphism, equivalence-of-categories, equivalence-criterion]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, Example 1.3.20, p.35 (bct.txt:1691–1703), Example 1.3.21, p.35 (bct.txt:1705–1717). 1.1절 Categories, Examples 1.1.8(c), p.14 (bct.txt:755–760), (d), p.15 (bct.txt:776–778). 3.2절 Small and large categories, Example 3.2.7, p.76 (bct.txt:3521–3532), Example 3.2.11, p.77 (bct.txt:3561–3566)
    checked: original
    note: "(1)은 출처 Example 1.3.20(p.35)의 앞부분을 따른 것이다. 출처는 동형류마다 대상을 하나 이상 품는 충만 부분범주 ℬ 의 포함 함자가 충실하고 충만하며 대상에서 본질적으로 전사이므로 ℬ ≃ 𝒜 라 하고, Proposition 1.3.18 을 쓴다. 이 항목은 동형류마다의 대표와 동형사상을 두 함수 r, ε 로 가정에 두어 동치의 판정 항목의 (2)를 쓴다. (2)는 같은 예의 마지막 문단이다. 출처는 유한집합과 함수의 범주 FinSet 에서 자연수 n 마다 'choose a set n with n elements' 하고 그것들이 정하는 충만 부분범주 B 가 FinSet 과 동치라 하며 'even though B is in some sense much smaller than FinSet' 이라 덧붙인다. 이 항목은 n 마다의 집합을 {1, …, n} 으로 정하고, 고르기가 필요한 쪽, 곧 유한집합마다의 전단사 b_X 를 가정에 두었다. 예시 '서로 비교되는 두 원소 가운데 하나만 남긴 충만 부분범주'는 이 앞부분과 같은 발상('remove some (but not all) of the objects in each isomorphism class')을 동형류 하나에서 한 것이고, 반례 '원소가 하나인 집합 하나만 남긴 충만 부분범주'는 그 '(but not all)' 를 어겨 어떤 동형류(여기서는 ∅ 의 동형류)의 대상을 모두 뺀 경우이다. 출처 Example 3.2.7(p.76)은 같은 B 가 작은 범주이므로 FinSet 이 본질적으로 작다(essentially small)고 하고, 동치인 두 범주의 동형류 사이에 전단사가 있다는 것을 쓴다. (3)은 출처 Example 1.3.21(p.35)이다. 출처는 대상이 하나인 범주들이 정하는 CAT 의 충만 부분범주 C 와 모노이드의 범주 Mon 이 동치라 하며, 하나뿐인 대상에서 자기 자신으로 가는 사상들이 합성으로 모노이드를 이룬다는 것('at least, subject to some set-theoretic restrictions')으로 함자 F 를 만들고 F 가 충실하고 충만하며(Example 1.2.7) 대상에서 본질적으로 전사이므로 동치라고 한다. 출처는 집합론의 말이 모자란다며 Example 3.2.11(p.77)에서 이 결과로 돌아온다. 그곳은 작은 범주의 범주 Cat 의 충만 부분범주 M 을 쓰고 'Mon ≃ M' 이라 하며 증명은 Example 1.3.21 의 논법이라고 한다. 이 항목은 집합 𝔘 안의 범주로 그 크기 문제를 피하고, 동치의 넷 (F, G, η, ε) 을 직접 적었다. (3)의 (iii)의 두 범주 𝒜_a, 𝒜_b 는 하나뿐인 대상의 이름만 다르다. 출처 Examples 1.1.8(c)(p.14)는 대상이 하나인 범주와 군을 짝지으며 'What the object of A is called makes no difference' 라고 하고, 군의 범주와 대상이 하나이고 모든 사상이 동형사상인 (작은) 범주의 범주가 동치라는 것을 Example 3.2.11 로 미룬다. 출처 Examples 1.1.8(d)(p.15)는 모노이드를 'groups without inverses' 로 도입한다."
  - ref: shulman-set-theory-for-category-theory
    loc: 7. Axioms for classes, Example 7.6, p. 13
    checked: original
    note: "출처는 클래스에 대한 선택 공리(global choice)를 쓰는 구성의 예로, 동형류마다 대상 하나를 골라 큰 범주가 골격(skeleton)을 갖는다는 것을 든다('By choosing one object in each isomorphism class, we can show that any large category has a skeleton', Example 7.6). 이 항목의 (1)은 동형류마다의 대표와 동형사상을 두 함수 r, ε 로 가정에 두고, (2)는 유한집합의 범주에서 대표를 {1, …, n} 으로 정한 뒤 유한집합마다의 전단사 b_X 를 가정에 둔다. (2)의 (i)에 의해 𝒩 의 서로 동형인 두 대상은 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합은 [[category|범주]]의 것이고, 동형사상과 $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자와 그 합성, 항등 함자는 [[functor|함자]]의 것이고, 충실과 충만은 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이며, 충만 부분범주와 포함 함자 $I_{\mathscr{S}}$는 [[subcategory|부분범주]]의 것이고, 범주의 동형은 [[isomorphism-of-categories|범주의 동형]]의 것이다. 세쌍 $(S, T, f)$, $(\mathcal{O}, \beta, H)$가 정하는 범주와 조건 (H1)–(H3), $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mon}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 모노이드 $M$이 정하는 범주 $\mathscr{C}_M$과 자기 사상 모노이드는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이고, $F_\varphi$는 [[examples-of-functors|함자의 예]]의 (5)의 것이다. 자연 변환, 자연 동형, 항등 자연 변환 $1_F$는 [[natural-transformation|자연 변환]]과 [[natural-isomorphism|자연 동형]]의 것이고, 동치와 동치를 주는 함자는 [[equivalence-of-categories|범주의 동치]]의 것이며, 본질적 전사의 증인은 [[equivalence-criterion|범주의 동치의 판정]]의 것이다. $\{1, \dots, n\}$과 원소의 개수 $|X|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. 이 항목에서 $\mathfrak{U}$는 집합이다.

다음이 성립한다.

1. (충만 부분범주로의 포함) $\mathscr{A}$가 범주이고 $O \subseteq \operatorname{Ob}\mathscr{A}$가 정하는 충만 부분범주를 $\mathscr{S}$라 하자. 함수 $r : \operatorname{Ob}\mathscr{A} \to O$와 $\varepsilon : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$가 있어, 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\varepsilon_A$가 $r(A)$에서 $A$로의 동형사상이라 하자.
   - (i) $(r, \varepsilon)$은 $I_{\mathscr{S}}$의 본질적 전사의 증인이고, 따라서 $I_{\mathscr{S}}$는 동치를 주는 함자이다. 그 동치 $(I_{\mathscr{S}}, G, \eta, \varepsilon)$은 $G(A) = r(A)$, $G(g) = \varepsilon_{A'}^{-1} \circ g \circ \varepsilon_A$ ($g \in \mathscr{A}(A, A')$), $\eta_S = \varepsilon_S^{-1}$ ($S \in O$)로 주어진다.
   - (ii) 모든 $S \in O$에서 $r(S) = S$이고 $\varepsilon_S = 1_S$이면, (i)의 $G$는 $G \circ I_{\mathscr{S}} = 1_{\mathscr{S}}$를 만족하고 $\eta$의 성분은 모두 항등사상이다.
2. (유한집합) 모든 정수 $n \ge 1$이 $\mathfrak{U}$의 원소라 하자. $\mathfrak{U}$의 유한 부분집합 전체가 정하는 $\mathbf{Set}_{\mathfrak{U}}$의 충만 부분범주를 $\mathbf{FinSet}_{\mathfrak{U}}$로, $\{\{1, \dots, n\} : n \ge 0\}$이 정하는 $\mathbf{FinSet}_{\mathfrak{U}}$의 충만 부분범주를 $\mathscr{N}$으로 쓴다.
   - (i) $\mathbf{FinSet}_{\mathfrak{U}}$에서 $X \cong Y$인 것은 정확히 $|X| = |Y|$일 때이다. $\mathscr{N}$의 두 대상이 $\mathscr{N}$에서 동형이면 두 대상은 같다.
   - (ii) $\mathfrak{U}$의 유한 부분집합 $X$마다 전단사 $b_X : \{1, \dots, |X|\} \to X$를 주는 함수 $b$가 주어지면, $r(X) = \{1, \dots, |X|\}$와 $\varepsilon_X = (\{1, \dots, |X|\}, X, b_X)$는 (1)의 가정을 만족한다. 따라서 포함 함자 $I_{\mathscr{N}}$은 동치를 주는 함자이고, $\mathscr{N}$과 $\mathbf{FinSet}_{\mathfrak{U}}$는 동치이다. $b$의 값을 $\{1, \dots, n\}$에서만 항등함수로 바꾼 함수는 (1)의 (ii)의 가정도 만족한다.
   - (iii) $\mathscr{N}$과 $\mathbf{FinSet}_{\mathfrak{U}}$는 동형이 아니다.
3. (대상이 하나인 범주와 모노이드) $\operatorname{Ob}\mathscr{A}$와 $\operatorname{Mor}\mathscr{A}$가 $\mathfrak{U}$의 부분집합이고 $\operatorname{Ob}\mathscr{A}$의 원소가 하나뿐인 범주 $\mathscr{A}$ 전체를 $\mathcal{O}_1$로 쓰고, $\beta(\mathscr{A}) = \operatorname{Mor}\mathscr{A}$로 둔다. $H_1$은 세쌍 $(\mathscr{A}, \mathscr{B}, f)$ 가운데 $\mathscr{A}, \mathscr{B} \in \mathcal{O}_1$이고 $f : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$가 함수이며, $\operatorname{Ob}\mathscr{A}$에서 $\operatorname{Ob}\mathscr{B}$로의 하나뿐인 함수와 $f$의 순서쌍이 함자 $\mathscr{A} \to \mathscr{B}$인 것 전체이다.
   - (i) $\mathcal{O}_1$과 $H_1$은 집합이고 (H1)–(H3)이 성립한다. $(\mathcal{O}_1, \beta, H_1)$이 정하는 범주를 $\mathbf{Cat}_{1, \mathfrak{U}}$로 쓴다.
   - (ii) 대상 $\mathscr{A}$를 그 자기 사상 모노이드 $\mathbf{E}(\mathscr{A}) = (\operatorname{Mor}\mathscr{A}, \circ_{\mathscr{A}})$로, 사상 $(\mathscr{A}, \mathscr{B}, f)$를 $(\mathbf{E}(\mathscr{A}), \mathbf{E}(\mathscr{B}), f)$로 보내는 대응은 함자 $\mathbf{E} : \mathbf{Cat}_{1, \mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$이다. 대상 $(M, \ast)$를 $\mathscr{C}_M$으로, 사상 $(M, N, \varphi)$를 $(\mathscr{C}_M, \mathscr{C}_N, \varphi)$로 보내는 대응은 함자 $\mathbf{C} : \mathbf{Mon}_{\mathfrak{U}} \to \mathbf{Cat}_{1, \mathfrak{U}}$이고, $\mathbf{E} \circ \mathbf{C} = 1_{\mathbf{Mon}_{\mathfrak{U}}}$이다. $\eta_{\mathscr{A}} = (\mathscr{A}, \mathbf{C}(\mathbf{E}(\mathscr{A})), i_{\operatorname{Mor}\mathscr{A}})$로 두면 $(\mathbf{E}, \mathbf{C}, \eta, 1_{1_{\mathbf{Mon}_{\mathfrak{U}}}})$은 $\mathbf{Cat}_{1, \mathfrak{U}}$와 $\mathbf{Mon}_{\mathfrak{U}}$ 사이의 동치이다. $\mathscr{A}$의 하나뿐인 대상이 $A$일 때, $\eta_{\mathscr{A}} = 1_{\mathscr{A}}$인 것은 정확히 $A = 1_A$일 때이다.
   - (iii) $\mathbf{E}$가 범주의 동형인 것은 정확히 $\mathfrak{U}$의 원소가 많아야 하나일 때이다. $a, b$가 $\mathfrak{U}$의 서로 다른 원소이면, $\operatorname{Ob} = \{a\}$, $\operatorname{Mor} = \{a\}$, $1_a = a$인 범주 $\mathscr{A}_a$와 $\operatorname{Ob} = \{b\}$, $\operatorname{Mor} = \{a\}$, $1_b = a$인 범주 $\mathscr{A}_b$는 서로 다른 대상이지만 $\mathbf{E}(\mathscr{A}_a) = \mathbf{E}(\mathscr{A}_b)$이다.
:::

:::english
1. If $\mathscr{S}$ is the full subcategory of $\mathscr{A}$ on $O$, and functions $r : \operatorname{Ob}\mathscr{A} \to O$ and $\varepsilon$ with each $\varepsilon_A : r(A) \to A$ an isomorphism are given, then the inclusion $I_{\mathscr{S}}$ gives an equivalence $(I_{\mathscr{S}}, G, \eta, \varepsilon)$ with $G(g) = \varepsilon_{A'}^{-1} \circ g \circ \varepsilon_A$ and $\eta_S = \varepsilon_S^{-1}$; if $r(S) = S$ and $\varepsilon_S = 1_S$ on $O$, then $G \circ I_{\mathscr{S}} = 1_{\mathscr{S}}$ and $\eta$ is the identity.
2. If every positive integer lies in $\mathfrak{U}$, then, given a bijection $b_X : \{1, \dots, |X|\} \to X$ for each finite $X \subseteq \mathfrak{U}$, the category $\mathbf{FinSet}_{\mathfrak{U}}$ is equivalent to its full subcategory $\mathscr{N}$ on the sets $\{1, \dots, n\}$, but not isomorphic to it.
3. One-object categories inside $\mathfrak{U}$ form a category $\mathbf{Cat}_{1, \mathfrak{U}}$. Taking the monoid of endomorphisms and taking $\mathscr{C}_M$ give an equivalence $(\mathbf{E}, \mathbf{C}, \eta, 1)$ with $\mathbf{Mon}_{\mathfrak{U}}$ and $\mathbf{E} \circ \mathbf{C} = 1$. The functor $\mathbf{E}$ is an isomorphism of categories exactly when $\mathfrak{U}$ has at most one element.
:::

## 직관

범주의 동형은 대상과 사상을 남김없이 짝짓습니다. 동치는 그보다 느슨해서, 서로 동형인 대상이 여럿 있으면 그 가운데 하나만 남겨도, 거꾸로 이미 있는 대상과 동형인 대상을 더 넣어도 동치인 범주가 됩니다. (1)이 그 말을 정확히 한 것이고, (2)는 그 대표적인 경우입니다. 유한집합은 원소의 이름이 달라도 원소의 개수가 같으면 서로 동형이므로, 개수마다 $\{1, \dots, n\}$ 하나만 남긴 범주 $\mathscr{N}$이 $\mathbf{FinSet}_{\mathfrak{U}}$와 동치입니다. 다만 그 동치를 만들려면 유한집합마다 $\{1, \dots, n\}$에서 오는 전단사가 하나씩 정해져 있어야 하고, (2)는 그것을 함수 $b$로 가정에 둡니다. 그러나 $\mathbf{FinSet}_{\mathfrak{U}}$에는 서로 다른데 동형인 대상 $\{1\}$, $\{2\}$가 있고 $\mathscr{N}$에는 없으므로 두 범주는 동형이 아닙니다.

(3)은 "대상이 하나인 범주는 모노이드와 같은 것"이라는 말을 정확히 합니다. 대상이 하나인 범주에서 기억할 것은 사상과 합성뿐이고, 그것이 자기 사상 모노이드입니다. 하나뿐인 대상이 무엇인지는 모노이드에 남지 않으므로, 대상의 이름만 다른 두 범주 $\mathscr{A}_a$, $\mathscr{A}_b$는 같은 모노이드가 됩니다. 그래서 $\mathfrak{U}$의 원소가 둘 이상이면 $\mathbf{E}$는 동형이 아닙니다. 그래도 $\mathscr{A}$를 모노이드로 갔다가 되돌아온 $\mathscr{C}_{\mathbf{E}(\mathscr{A})}$는 대상의 이름을 $1_A$로 바꾼 것뿐이므로 $\mathscr{A}$와 동형이고, 이 동형이 $\eta$입니다.

:::remark[(1)–(3)의 증명]
**(1).** [[subcategory|부분범주]]의 (4)에 의해 $I_{\mathscr{S}}$는 충실하고, $\mathscr{S}$가 충만 부분범주이므로 충만하다. $I_{\mathscr{S}}(r(A)) = r(A)$이므로 가정은 $(r, \varepsilon)$이 $I_{\mathscr{S}}$의 본질적 전사의 증인이라는 것이다. 따라서 [[equivalence-criterion|범주의 동치의 판정]]의 (2)의 (i), (ii)에 의해 $G(A) = r(A)$이고, $g \in \mathscr{A}(A, A')$에서 $G(g)$는 $I_{\mathscr{S}}(f) = \varepsilon_{A'}^{-1} \circ g \circ \varepsilon_A$인 하나뿐인 $f \in \mathscr{S}(r(A), r(A'))$이며, $\eta_S$는 $I_{\mathscr{S}}(f) = \varepsilon_S^{-1}$인 하나뿐인 $f \in \mathscr{S}(S, r(S))$인 동치 $(I_{\mathscr{S}}, G, \eta, \varepsilon)$가 있다. $I_{\mathscr{S}}$는 사상을 그대로 보내므로 $G(g) = \varepsilon_{A'}^{-1} \circ g \circ \varepsilon_A$이고 $\eta_S = \varepsilon_S^{-1}$이다. (ii)의 가정 아래에서는 $S \in O$이면 $G(S) = r(S) = S$이고, $g \in \mathscr{S}(S, S')$이면 $G(g) = 1_{S'}^{-1} \circ g \circ 1_S = g$이므로 $G \circ I_{\mathscr{S}}$는 대상과 사상을 그대로 보낸다. 곧 $G \circ I_{\mathscr{S}} = 1_{\mathscr{S}}$이다. 또 $\eta_S = 1_S^{-1} = 1_S$이다.

**(2).** $\{1, \dots, n\} \subseteq \mathfrak{U}$이므로 $\{1, \dots, n\}$은 $\mathbf{FinSet}_{\mathfrak{U}}$의 대상이고, [[finite-set|유한집합]]의 (F2)에 의해 원소를 $n$개 갖는다. (i) [[subcategory|부분범주]]의 (5)와 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해, $\mathbf{FinSet}_{\mathfrak{U}}$에서 $X \cong Y$인 것은 정확히 $X$에서 $Y$로의 전단사가 있을 때이고, [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)에 의해 그것은 정확히 $|X| = |Y|$일 때이다. $\mathscr{N}$의 두 대상 $\{1, \dots, m\}$, $\{1, \dots, n\}$이 $\mathscr{N}$에서 동형이면 부분범주의 (5)에 의해 $\mathbf{FinSet}_{\mathfrak{U}}$에서도 동형이므로 $m = n$이고, 두 대상은 같다. (ii) $r(X) \in \operatorname{Ob}\mathscr{N}$이고, $b_X$가 전단사이므로 같은 두 항목의 같은 번호에 의해 $\varepsilon_X$는 $\mathbf{FinSet}_{\mathfrak{U}}$에서 $r(X)$에서 $X$로의 동형사상이다. 따라서 (1)의 가정이 성립하고, (1)의 (i)에 의해 $I_{\mathscr{N}}$은 동치를 주는 함자이다. $X = \{1, \dots, n\}$에서는 $|X| = n$이므로 $r(X) = X$이고, 그곳에서만 $b_X$를 $i_X$로 바꾼 함수로 만든 $\varepsilon$은 $\varepsilon_X = (X, X, i_X) = 1_X$를 만족한다. 이 함수도 유한 부분집합 $X$마다 전단사 $\{1, \dots, |X|\} \to X$를 주므로 (1)의 가정을 만족한다. (iii) $\Phi : \mathbf{FinSet}_{\mathfrak{U}} \to \mathscr{N}$이 범주의 동형이라 하자. $1, 2 \in \mathfrak{U}$이고 $\{1\}$, $\{2\}$는 둘 다 원소를 하나 가지므로 (i)에 의해 $\{1\} \cong \{2\}$이다. [[isomorphism-of-categories|범주의 동형]]의 (5)에 의해 $\Phi(\{1\}) \cong \Phi(\{2\})$이고, (i)에 의해 $\Phi(\{1\}) = \Phi(\{2\})$이다. $\{1\} \ne \{2\}$이므로 $\Phi_{\mathrm{Ob}}$은 단사가 아니고, 이것은 범주의 동형의 (2)에 어긋난다.

**(3)의 (i).** 범주는 여섯 가지를 묶은 것이고, $\mathscr{A} \in \mathcal{O}_1$이면 $\operatorname{Ob}\mathscr{A}$, $\operatorname{Mor}\mathscr{A}$는 $\mathscr{P}(\mathfrak{U})$의 원소이며, $\operatorname{dom}$, $\operatorname{cod}$, 항등사상을 주는 함수는 $\mathscr{P}(\mathfrak{U} \times \mathfrak{U})$의 원소이고, 합성은 $\mathscr{P}((\mathfrak{U} \times \mathfrak{U}) \times \mathfrak{U})$의 원소이다. 따라서 $\mathcal{O}_1$은 이 여섯 멱집합의 곱집합의 부분집합으로서 집합이고, $\beta$는 $\mathcal{O}_1$에서 $\mathscr{P}(\mathfrak{U})$로의 함수이며, $H_1$은 $(\mathcal{O}_1 \times \mathcal{O}_1) \times \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$의 부분집합이다. (H1)은 $H_1$의 정의 그대로이다. (H2): 항등 함자 $1_{\mathscr{A}}$는 $\operatorname{Ob}\mathscr{A}$ 위의 하나뿐인 함수 $i_{\operatorname{Ob}\mathscr{A}}$와 $i_{\operatorname{Mor}\mathscr{A}}$의 순서쌍이므로 $(\mathscr{A}, \mathscr{A}, i_{\operatorname{Mor}\mathscr{A}}) \in H_1$이다. (H3): $(\mathscr{A}, \mathscr{B}, f), (\mathscr{B}, \mathscr{D}, g) \in H_1$이 주는 함자를 $(u, f)$, $(v, g)$라 하면 [[functor|함자]]의 (3)에 의해 $(v \circ u, g \circ f)$는 함자 $\mathscr{A} \to \mathscr{D}$이고, $v \circ u$는 $\operatorname{Ob}\mathscr{A}$에서 $\operatorname{Ob}\mathscr{D}$로의 하나뿐인 함수이므로 $(\mathscr{A}, \mathscr{D}, g \circ f) \in H_1$이다.

**(3)의 (ii).** $\mathbf{E}$가 대상과 사상을 옳은 곳으로 보내는 것을 먼저 본다. [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (7)에 의해 $(\operatorname{Mor}\mathscr{A}, \circ_{\mathscr{A}})$는 항등원이 $1_A$인 모노이드이고 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$이므로 $\mathbf{Mon}_{\mathfrak{U}}$의 대상이다. $(\mathscr{A}, \mathscr{B}, f) \in H_1$이면 $f$는 함자의 사상 부분이므로 (F2)에 의해 $f(g \circ h) = f(g) \circ f(h)$이고, (F3)에 의해 $\mathscr{B}$의 하나뿐인 대상을 $B$라 할 때 $f(1_A) = 1_B$이다. 따라서 $f$는 모노이드 준동형이다. $\mathbf{C}$에 대해서는, $(M, \ast)$의 항등원을 $e$라 하면 $\operatorname{Ob}\mathscr{C}_M = \{e\}$와 $\operatorname{Mor}\mathscr{C}_M = M$은 $\mathfrak{U}$의 부분집합이므로 $\mathscr{C}_M \in \mathcal{O}_1$이고, [[examples-of-functors|함자의 예]]의 (5)에 의해 $F_\varphi$는 $\{e_M\}$에서 $\{e_N\}$으로의 하나뿐인 함수와 $\varphi$의 순서쌍인 함자이므로 $(\mathscr{C}_M, \mathscr{C}_N, \varphi) \in H_1$이다.

두 대응 모두 바탕 집합을 지키고 세쌍의 셋째 성분을 그대로 둔다. 곧 $\beta(\mathscr{A}) = \operatorname{Mor}\mathscr{A}$는 $\mathbf{E}(\mathscr{A})$의 바탕 집합이고, $M$은 $\mathscr{C}_M$의 바탕 집합 $\operatorname{Mor}\mathscr{C}_M$이다. 이런 대응은 함자이다. 실제로 $\mathscr{A}$의 항등사상 $(\mathscr{A}, \mathscr{A}, i_{\beta(\mathscr{A})})$는 $(\mathbf{E}(\mathscr{A}), \mathbf{E}(\mathscr{A}), i_{\beta(\mathscr{A})}) = 1_{\mathbf{E}(\mathscr{A})}$로 가고, 합성 $(\mathscr{B}, \mathscr{D}, g) \circ (\mathscr{A}, \mathscr{B}, f) = (\mathscr{A}, \mathscr{D}, g \circ f)$는 $(\mathbf{E}(\mathscr{A}), \mathbf{E}(\mathscr{D}), g \circ f)$로 가며 이것은 두 상의 합성이다. 대상의 값은 항등사상의 정의역과 공역이므로 (F1)도 성립한다. $\mathbf{C}$도 같다.

준순서와 모노이드가 정하는 범주의 (7)의 (i)에 의해 $\mathbf{E}(\mathscr{C}_M) = (M, \ast)$이고, $\mathbf{E}(\mathbf{C}(M, N, \varphi)) = (M, N, \varphi)$이다. 따라서 $\mathbf{E} \circ \mathbf{C} = 1_{\mathbf{Mon}_{\mathfrak{U}}}$이고, $1_{1_{\mathbf{Mon}_{\mathfrak{U}}}}$은 $\mathbf{E} \circ \mathbf{C}$에서 $1_{\mathbf{Mon}_{\mathfrak{U}}}$로의 자연 동형이다([[natural-isomorphism|자연 동형]]의 (2)).

$\mathscr{A} \in \mathcal{O}_1$의 하나뿐인 대상을 $A$라 하고 $\mathscr{A}' = \mathbf{C}(\mathbf{E}(\mathscr{A}))$로 쓴다. 같은 (7)의 (ii)에 의해 $\mathscr{A}'$은 $\mathscr{A}$와 사상의 집합, 합성이 같고 하나뿐인 대상이 $1_A$인 범주이다. $\mathscr{A}'$에서 모든 사상의 정의역과 공역은 $1_A$이고 항등사상 $1_{1_A}$는 모노이드의 항등원 $1_A$이다. $A$를 $1_A$로 보내는 함수와 $i_{\operatorname{Mor}\mathscr{A}}$의 순서쌍은 (F1)–(F3)을 만족하므로 $\eta_{\mathscr{A}} \in H_1$이고, 같은 까닭으로 $(\mathscr{A}', \mathscr{A}, i_{\operatorname{Mor}\mathscr{A}}) \in H_1$이다. $i_{\operatorname{Mor}\mathscr{A}}$는 전단사이고 그 역함수는 자기 자신이므로 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (1)의 (ii)에 의해 $\eta_{\mathscr{A}}$는 동형사상이다. 자연성: $(\mathscr{A}, \mathscr{B}, f) \in H_1$이면
$$
\begin{aligned}
&\mathbf{C}(\mathbf{E}(\mathscr{A}, \mathscr{B}, f)) \circ \eta_{\mathscr{A}} \\
&\quad = (\mathscr{A}, \mathscr{B}', f \circ i_{\operatorname{Mor}\mathscr{A}}), \\
&\eta_{\mathscr{B}} \circ (\mathscr{A}, \mathscr{B}, f) \\
&\quad = (\mathscr{A}, \mathscr{B}', i_{\operatorname{Mor}\mathscr{B}} \circ f)
\end{aligned}
$$
이고 두 셋째 성분은 둘 다 $f$이다. 여기서 $\mathscr{B}' = \mathbf{C}(\mathbf{E}(\mathscr{B}))$이다. 따라서 $\eta$는 $1_{\mathbf{Cat}_{1, \mathfrak{U}}}$에서 $\mathbf{C} \circ \mathbf{E}$로의 자연 변환이고, 자연 동형의 (1)에 의해 자연 동형이다. 그러므로 $(\mathbf{E}, \mathbf{C}, \eta, 1_{1_{\mathbf{Mon}_{\mathfrak{U}}}})$은 동치이다. 끝으로 $\eta_{\mathscr{A}} = 1_{\mathscr{A}} = (\mathscr{A}, \mathscr{A}, i_{\operatorname{Mor}\mathscr{A}})$인 것은 정확히 $\mathscr{A}' = \mathscr{A}$일 때이고, 같은 (7)의 (ii)에 의해 그것은 정확히 $A = 1_A$일 때이다.

**(3)의 (iii).** $\mathscr{A}_a$와 $\mathscr{A}_b$는 사상이 $a$ 하나뿐이고 $a \circ a = a$인 범주이므로 (C1)–(C4)가 성립하고, 둘 다 $\mathcal{O}_1$의 원소이다. $\operatorname{Ob}\mathscr{A}_a = \{a\} \ne \{b\} = \operatorname{Ob}\mathscr{A}_b$이므로 두 대상은 다르지만, 둘의 자기 사상 모노이드는 모두 $\{a\}$ 위의 연산 $a \circ a = a$이므로 $\mathbf{E}(\mathscr{A}_a) = \mathbf{E}(\mathscr{A}_b)$이다. 따라서 $\mathfrak{U}$에 서로 다른 두 원소가 있으면 $\mathbf{E}_{\mathrm{Ob}}$은 단사가 아니고, [[isomorphism-of-categories|범주의 동형]]의 (2)에 의해 $\mathbf{E}$는 범주의 동형이 아니다. 거꾸로 $\mathfrak{U} = \emptyset$이면 원소가 있는 $\operatorname{Ob}$과 항등원이 있는 모노이드가 $\emptyset$의 부분집합일 수 없으므로 두 범주 모두 대상도 사상도 없고, $\mathbf{E}$의 두 함수는 공집합 사이의 전단사이다. $\mathfrak{U} = \{a\}$이면 $\operatorname{Ob} = \operatorname{Mor} = \{a\}$이고 나머지 네 가지는 하나로 정해지므로 $\mathcal{O}_1 = \{\mathscr{A}_a\}$이고, $\mathbf{Mon}_{\mathfrak{U}}$의 대상도 $\{a\}$ 위의 모노이드 하나뿐이며, 두 범주의 사상은 모두 $\{a\}$ 위의 항등함수를 셋째 성분으로 갖는 것 하나뿐이다. 따라서 $\mathbf{E}$의 두 함수는 전단사이고, 범주의 동형의 (2)에 의해 $\mathbf{E}$는 범주의 동형이다.
:::

## 예시와 반례

:::example[서로 비교되는 두 원소 가운데 하나만 남긴 충만 부분범주]
$S = \{1, 2, 3\}$ 위의 준순서 $\preceq = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\}$이 정하는 범주 $\mathscr{C}_{\preceq}$에서 $O = \{1, 3\}$이 정하는 충만 부분범주 $\mathscr{S}$를 생각합니다. $\mathscr{S}$의 사상은 $(1, 1)$, $(3, 3)$뿐이므로 $\mathscr{S}$는 $\{1, 3\}$ 위의 이산 범주입니다.

$r(1) = r(2) = 1$, $r(3) = 3$으로 두고 $\varepsilon_1 = (1, 1)$, $\varepsilon_2 = (1, 2)$, $\varepsilon_3 = (3, 3)$으로 둡니다. $2 \preceq 1$이므로 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (2)에 의해 $(1, 2)$는 동형사상이고 그 역사상은 $(2, 1)$입니다. 따라서 (1)의 가정과 (1)의 (ii)의 가정이 모두 성립하고, 포함 함자는 동치를 줍니다. 거꾸로 가는 함자 $G$는 예를 들어
$$
\begin{aligned}
G((2, 1)) &= (1, 1) \circ (2, 1) \circ (1, 2) \\
&= (1, 1)
\end{aligned}
$$
이고, 대상 $1$, $2$를 둘 다 $1$로 보냅니다. 두 범주는 동치이지만, 대상이 셋인 범주와 둘인 범주이므로 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)에 의해 대상의 집합 사이에 전단사가 없고, [[isomorphism-of-categories|범주의 동형]]의 (2)에 의해 동형은 아닙니다.
:::

:::counterexample[원소가 하나인 집합 하나만 남긴 충만 부분범주]
(2)의 가정 아래 $\{\{1\}\}$이 정하는 $\mathbf{FinSet}_{\mathfrak{U}}$의 충만 부분범주를 $\mathscr{S}_1$이라 합니다. $\mathscr{S}_1$은 대상이 $\{1\}$ 하나이고 사상이 $1_{\{1\}}$ 하나인 범주입니다. 포함 함자는 충실하고 충만하지만, $\emptyset$에서 $\{1\}$로의 전단사가 없으므로 $\emptyset$은 $\{1\}$과 동형이 아니고, 포함 함자는 대상에서 본질적으로 전사가 아닙니다. [[equivalence-criterion|범주의 동치의 판정]]의 (1)의 (i)에 의해 포함 함자는 동치를 주지 않습니다.

두 범주는 다른 어떤 함자로도 동치가 아닙니다. $F : \mathbf{FinSet}_{\mathfrak{U}} \to \mathscr{S}_1$이 동치를 주는 함자라면 $F(\emptyset) = \{1\} = F(\{1\})$이므로 $F(\emptyset) \cong F(\{1\})$이고, 판정 항목의 (6)에 의해 $\emptyset \cong \{1\}$이 되어 어긋납니다.
:::

:::example[자기 사상 모노이드가 같은 두 범주]
$1, 2 \in \mathfrak{U}$라 하고 (3)의 (iii)에서 $a = 1$, $b = 2$로 둡니다. $\mathscr{A}_1$은 대상도 사상도 $1$ 하나인 범주이고, $\mathscr{A}_2$는 대상이 $2$이고 사상이 $1$ 하나인 범주입니다. 두 범주의 자기 사상 모노이드는 똑같이 $\{1\}$ 위의 연산 $1 \circ 1 = 1$이고, 그 항등원은 $1$입니다.

이 모노이드를 $M$이라 하면 $\mathscr{C}_M$은 대상이 $M$의 항등원 $1$이고 사상이 $1$ 하나인 범주이므로 $\mathscr{C}_M = \mathscr{A}_1$입니다. 따라서
$$
\eta_{\mathscr{A}_1} = 1_{\mathscr{A}_1}, \quad \eta_{\mathscr{A}_2} = (\mathscr{A}_2, \mathscr{A}_1, i_{\{1\}})
$$
이고, $\eta_{\mathscr{A}_2}$는 $\mathbf{Cat}_{1, \mathfrak{U}}$에서 서로 다른 두 대상 사이의 동형사상입니다. 대상의 이름 $1$과 $2$는 모노이드에 남지 않고, 동치는 그 차이를 동형사상 $\eta_{\mathscr{A}_2}$로 메웁니다.
:::

## 역사와 맥락

교재는 범주의 동치를 소개한 뒤 첫 예로 충만 부분범주로의 포함을 듭니다. 동형류마다 대상을 하나 이상 남기고 나머지를 빼도, 거꾸로 이미 있는 대상과 동형인 대상을 더 넣어도 처음 범주와 동치라는 것입니다. 유한집합의 범주가 개수마다 집합 하나씩만 남긴 범주와 동치라는 것이 그 대표적인 예이고, 교재는 뒤에서 이것으로 유한집합의 범주가 작은 범주와 동치, 곧 "본질적으로 작다"고 말합니다. 이 사이트의 범주는 대상과 사상이 집합이므로 크기의 구별은 집합 $\mathfrak{U}$로 대신합니다.

모노이드와 대상이 하나인 범주의 동치는 교재가 범주의 첫 예에서부터 예고한 것입니다. 교재는 대상이 하나인 범주와 군을 짝지으며 하나뿐인 대상을 무엇이라 부르든 상관없다고 하고, 정확한 진술은 집합론의 말을 갖춘 뒤로 미룹니다. (3)의 (iii)은 $\mathfrak{U}$의 원소가 둘 이상이면 그 "상관없다"가 동형이 아니라 동치의 수준에서만 참이라는 것을 보여 줍니다.

## 확인 질문

:::check[(1)에서 O 가 공집합이면 어떤 범주 𝒜 에서 가정이 성립하는가?]
함수 $r : \operatorname{Ob}\mathscr{A} \to \emptyset$이 있는 것은 정확히 $\operatorname{Ob}\mathscr{A} = \emptyset$일 때이고, 그러면 [[category|범주]]의 (5)에 의해 사상도 없으므로 $\mathscr{A}$는 빈 범주입니다. 이때 $r$과 $\varepsilon$은 공함수이고 $\mathscr{S}$도 빈 범주이므로 포함 함자는 $1_{\mathscr{A}}$이며, 동치는 [[equivalence-of-categories|범주의 동치]]의 (5)의 $(1_{\mathscr{A}}, 1_{\mathscr{A}}, 1_{1_{\mathscr{A}}}, 1_{1_{\mathscr{A}}})$입니다.
:::

:::check[(2)의 (ii)에서 공집합 X = ∅ 에 대한 b_∅ 와 ε_∅ 는 무엇인가?]
$|\emptyset| = 0$이고 $\{1, \dots, 0\} = \emptyset$이므로 $b_\emptyset$은 $\emptyset$에서 $\emptyset$으로의 하나뿐인 함수, 곧 공함수이고 이것은 전단사입니다. 따라서 $r(\emptyset) = \emptyset$이고 $\varepsilon_\emptyset = (\emptyset, \emptyset, \emptyset) = 1_\emptyset$이며, $b$를 고칠 필요가 없습니다.
:::

:::check[(3)의 함자 C 는 대상에서 단사인가? 그렇다면 그 상에 대하여 무엇을 말할 수 있는가?]
$\mathbf{E} \circ \mathbf{C} = 1_{\mathbf{Mon}_{\mathfrak{U}}}$이므로 $\mathbf{C}(M) = \mathbf{C}(N)$이면 $M = \mathbf{E}(\mathbf{C}(M)) = \mathbf{E}(\mathbf{C}(N)) = N$이고, $\mathbf{C}_{\mathrm{Ob}}$은 단사입니다. $\mathbf{C}$는 동치를 주는 함자이므로([[equivalence-of-categories|범주의 동치]]의 (3)) [[equivalence-criterion|범주의 동치의 판정]]의 (1)의 (i)에 의해 충실하고 충만합니다. 따라서 판정 항목의 (5)의 (iii)에 의해 $\mathbf{Mon}_{\mathfrak{U}}$는 $\mathbf{C}$의 상과 동형이고, [[subcategory|부분범주]]의 (7)에 의해 그 상은 $\mathscr{C}_M$ 꼴의 범주 전체가 정하는 충만 부분범주입니다.
:::
