---
title: 범주의 동치
title_en: Equivalence of Categories
aliases: [동치인 범주, 동치를 주는 함자, 범주의 동치의 합성, equivalence of categories, equivalent categories, equivalence]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: "범주 𝒜 와 ℬ 사이의 동치는 함자 F : 𝒜 → ℬ, G : ℬ → 𝒜 와 자연 동형 η : 1_𝒜 → G∘F, ε : F∘G → 1_ℬ 의 넷을 묶은 것이고, 그런 넷이 있으면 𝒜 와 ℬ 는 동치라 한다. 범주의 동형은 η 와 ε 의 성분이 모두 항등사상인 동치와 같다. 동치의 넷을 뒤집거나 위스커링으로 이어 붙이면 다시 동치가 되므로, 동치라는 관계는 반사적이고 대칭적이며 추이적이다. 반대 범주로 옮겨도 동치이고, 빈 범주와 동치인 범주는 빈 범주뿐이다."
requires: [function, category, isomorphism-in-a-category, opposite-and-product-category, functor, isomorphism-of-categories, natural-transformation, functor-category, natural-isomorphism, whiskering-and-interchange, small-categories-as-structures, preorder, examples-of-functors]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, 절의 동치 도입 글, pp.33–34 (bct.txt:1613–1640), Definition 1.3.15, p.34 (bct.txt:1641–1650), Warning 1.3.16, p.34 (bct.txt:1652–1656), 연습문제 1.3.34, p.40 (bct.txt:1967–1968). 2.2절 Adjunctions via units and counits, Remark 2.2.8, p.55 (bct.txt:2598–2603)
    checked: original
    note: "출처 pp.33–34 는 집합의 두 원소는 같거나 다를 뿐이지만 범주의 두 대상은 같거나, 다르지만 동형이거나, 동형도 아닐 수 있다고 말한 뒤, 범주의 동형을 정하는 등식 G∘F = 1_𝒜, F∘G = 1_ℬ 를 자연 동형으로 바꾸어 동치를 얻는다. 출처 Definition 1.3.15(p.34)는 동치를 두 함자 F, G 와 자연 동형 η : 1_𝒜 → G∘F, ε : F∘G → 1_ℬ 로 이루어진 것으로 정의하고, 그런 것이 있으면 𝒜 와 ℬ 가 동치(equivalent)라 하며 𝒜 ≃ ℬ 로 쓰고, F 와 G 를 '동치'(equivalences)라 부른다. 이 항목은 동치를 넷 (F, G, η, ε) 로 정의하고 기호 ≃ 를 쓰지 않는다. 함자에는 '동치를 주는 함자'라는 이름을 쓴다. 출처 Warning 1.3.16(p.34)은 ≅ 를 대상과 범주의 동형에, ≃ 를 범주의 동치에 쓴다고 구별한다. 출처는 η 와 ε 의 방향은 어차피 동형이라 중요하지 않고 이 방향을 고른 까닭은 수반 함자를 다룰 때 드러난다고 적는다(p.34). 연습문제 1.3.34(p.40)는 범주의 동치가 동치관계임을 보이라고 하며 '보기만큼 뻔하지 않다'(Not as obvious as it looks)고 덧붙이고, 출처는 답을 주지 않는다. 이 항목의 (3)–(5)가 이것이고, (4)의 η″ = G(η′F)∘η 와 ε″ = ε′∘(F′ε)G′ 는 이 항목이 위스커링으로 적은 것이다. 출처 Remark 2.2.8(p.55)은 동치 (F, G, η, ε) 가 꼭 수반은 아니라고, 곧 η 와 ε 가 삼각 항등식을 만족할 까닭이 없다고 적는다. 예시 '서로 비교되는 두 원소의 준순서와 한 점 범주'는 출처 Example 1.3.20(p.35)의 'if we take a category and remove some (but not all) of the objects in each isomorphism class, the slimmed-down version is equivalent to the original' 과 같은 발상을 동형류 하나에서 한 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 항등사상, 빈 범주는 [[category|범주]]의 것이고, 동형사상과 $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 반대 범주 $\mathscr{A}^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 함자, 항등 함자 $1_{\mathscr{A}}$, 함자의 합성, $F^{\mathrm{op}}$은 [[functor|함자]]의 것이고, 범주의 동형, 역함자 $F^{-1}$, "동형인 범주"는 [[isomorphism-of-categories|범주의 동형]]의 것이다. 자연 변환, 성분, $1_F$, 성분마다의 합성 $\beta \circ \alpha$는 [[natural-transformation|자연 변환]]의 것이고, 자연 동형과 그 역 $\alpha^{-1}$은 [[natural-isomorphism|자연 동형]]의 것이며, 위스커링 $\alpha F$, $H\alpha$는 [[whiskering-and-interchange|위스커링과 교환 법칙]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$는 범주이다.

**범주의 동치.** $\mathscr{A}$와 $\mathscr{B}$ 사이의 **동치**(equivalence)는 넷 $(F, G, \eta, \varepsilon)$으로서 $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{A}$가 함자이고 $\eta : 1_{\mathscr{A}} \to G \circ F$와 $\varepsilon : F \circ G \to 1_{\mathscr{B}}$가 자연 동형인 것이다. $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치가 있을 때 "$\mathscr{A}$와 $\mathscr{B}$는 **동치이다**"(equivalent)라고 한다. 이 말에는 기호를 두지 않는다. 함자 $F : \mathscr{A} \to \mathscr{B}$에 대하여 $(F, G, \eta, \varepsilon)$이 동치인 $G$, $\eta$, $\varepsilon$이 있을 때 $F$를 **동치를 주는 함자**라 한다.

동치는 넷을 모두 정해 둔 자료이다. "$\mathscr{A}$와 $\mathscr{B}$는 동치이다"는 그런 자료가 하나라도 있다는 뜻이고, 그 자료를 고르는 방법을 뜻하지 않는다.

다음이 성립한다.

1. (대상마다의 동형) $(F, G, \eta, \varepsilon)$이 $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치이면 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\eta_A$는 $A$에서 $G(F(A))$로의 동형사상이고, 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $\varepsilon_B$는 $F(G(B))$에서 $B$로의 동형사상이다.
2. (범주의 동형) $F : \mathscr{A} \to \mathscr{B}$가 범주의 동형이면 $(F, F^{-1}, 1_{1_{\mathscr{A}}}, 1_{1_{\mathscr{B}}})$는 동치이다. 여기서 $1_{1_{\mathscr{A}}}$는 함자 $1_{\mathscr{A}}$의 항등 자연 변환이고, 그 $A$에서의 성분은 $1_A$이다. 거꾸로 $(F, G, \eta, \varepsilon)$이 동치이고 $\eta$와 $\varepsilon$의 성분이 모두 항등사상이면 $G \circ F = 1_{\mathscr{A}}$, $F \circ G = 1_{\mathscr{B}}$이고, 따라서 $F$는 범주의 동형이며 $F^{-1} = G$이다. 특히 동형인 두 범주는 동치이다.
3. (뒤집기) $(F, G, \eta, \varepsilon)$이 $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치이면 $(G, F, \varepsilon^{-1}, \eta^{-1})$은 $\mathscr{B}$와 $\mathscr{A}$ 사이의 동치이다. 따라서 $G$도 동치를 주는 함자이다.
4. (합성) $(F, G, \eta, \varepsilon)$이 $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치이고 $(F', G', \eta', \varepsilon')$이 $\mathscr{B}$와 $\mathscr{C}$ 사이의 동치라 하자. 
   $$
   \begin{aligned}
   \eta'' &= G(\eta' F) \circ \eta, \\
   \varepsilon'' &= \varepsilon' \circ (F'\varepsilon)G'
   \end{aligned}
   $$
   로 두면 $(F' \circ F, G \circ G', \eta'', \varepsilon'')$은 $\mathscr{A}$와 $\mathscr{C}$ 사이의 동치이다. 성분으로는 $\eta''_A = G(\eta'_{F(A)}) \circ \eta_A$이고 $\varepsilon''_C = \varepsilon'_C \circ F'(\varepsilon_{G'(C)})$이다. 따라서 동치를 주는 두 함자의 합성은 동치를 주는 함자이다.
5. (동치관계) $(1_{\mathscr{A}}, 1_{\mathscr{A}}, 1_{1_{\mathscr{A}}}, 1_{1_{\mathscr{A}}})$은 $\mathscr{A}$와 $\mathscr{A}$ 사이의 동치이다. 따라서 $\mathscr{A}$는 $\mathscr{A}$와 동치이고, $\mathscr{A}$와 $\mathscr{B}$가 동치이면 $\mathscr{B}$와 $\mathscr{A}$가 동치이며, $\mathscr{A}$와 $\mathscr{B}$, $\mathscr{B}$와 $\mathscr{C}$가 동치이면 $\mathscr{A}$와 $\mathscr{C}$가 동치이다.
6. (반대 범주) $(F, G, \eta, \varepsilon)$이 $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치이면, $A$에서의 값이 $(\eta_A)^{-1}$인 함수 $\eta^{-1}$과 $B$에서의 값이 $(\varepsilon_B)^{-1}$인 함수 $\varepsilon^{-1}$에 대하여 $(F^{\mathrm{op}}, G^{\mathrm{op}}, \eta^{-1}, \varepsilon^{-1})$은 $\mathscr{A}^{\mathrm{op}}$와 $\mathscr{B}^{\mathrm{op}}$ 사이의 동치이다. 따라서 $\mathscr{A}$와 $\mathscr{B}$가 동치이면 $\mathscr{A}^{\mathrm{op}}$와 $\mathscr{B}^{\mathrm{op}}$도 동치이다.
7. (빈 범주) 빈 범주와 동치인 범주는 빈 범주뿐이다.
:::

:::english
An **equivalence** between categories $\mathscr{A}$ and $\mathscr{B}$ is a quadruple $(F, G, \eta, \varepsilon)$ of functors $F : \mathscr{A} \to \mathscr{B}$, $G : \mathscr{B} \to \mathscr{A}$ and natural isomorphisms $\eta : 1_{\mathscr{A}} \to G \circ F$, $\varepsilon : F \circ G \to 1_{\mathscr{B}}$. If one exists, $\mathscr{A}$ and $\mathscr{B}$ are **equivalent**; no symbol is used. $F$ is then called a functor giving an equivalence.

1. Each $\eta_A : A \to G(F(A))$ and $\varepsilon_B : F(G(B)) \to B$ is an isomorphism.
2. An isomorphism of categories $F$ gives the equivalence $(F, F^{-1}, 1_{1_{\mathscr{A}}}, 1_{1_{\mathscr{B}}})$; conversely an equivalence whose $\eta$ and $\varepsilon$ have identity components is an isomorphism of categories with $F^{-1} = G$.
3. $(G, F, \varepsilon^{-1}, \eta^{-1})$ is an equivalence between $\mathscr{B}$ and $\mathscr{A}$.
4. Equivalences compose: $(F' \circ F, G \circ G', G(\eta'F) \circ \eta, \varepsilon' \circ (F'\varepsilon)G')$ is an equivalence between $\mathscr{A}$ and $\mathscr{C}$.
5. Being equivalent is reflexive, symmetric and transitive.
6. $(F^{\mathrm{op}}, G^{\mathrm{op}}, \eta^{-1}, \varepsilon^{-1})$ is an equivalence between $\mathscr{A}^{\mathrm{op}}$ and $\mathscr{B}^{\mathrm{op}}$.
7. The only category equivalent to the empty category is the empty category.
:::

## 직관

범주의 동형은 $G \circ F = 1_{\mathscr{A}}$와 $F \circ G = 1_{\mathscr{B}}$라는 함자의 등식을 요구합니다. 그런데 범주 안에서 대상을 비교할 때 "같다"보다 "동형이다"가 쓸모 있듯이, 함자를 비교할 때도 "같다"보다 "자연 동형이다"가 쓸모 있습니다. 동치는 동형의 두 등식을 두 자연 동형 $\eta$, $\varepsilon$으로 바꾼 것입니다. $A$를 $F$로 보낸 뒤 $G$로 되돌리면 $A$ 자신이 아니라 $A$와 동형인 대상 $G(F(A))$로 돌아오고, 그 동형사상 $\eta_A$들이 사상들과 어울리도록 한꺼번에 주어져 있습니다.

그래서 동치는 동형보다 느슨합니다. 아래 예시처럼 대상이 둘인 범주와 대상이 하나인 범주가 동치일 수 있습니다. 동치는 대상의 개수를 지키지 않고, 동형인 대상들을 하나로 보아도 남는 구조, 곧 동형류와 그 사이의 사상들을 지킵니다.

동치가 동치관계라는 것은 (3)과 (4)에서 나옵니다. 출처가 "보기만큼 뻔하지 않다"고 적는 곳은 합성입니다. 두 동치를 이어 붙인 $G \circ G' \circ F' \circ F$에서 $1_{\mathscr{A}}$로 가는 자연 동형을 만들려면, 가운데의 $G' \circ F'$을 $\eta'$으로 지우고 그 결과를 $\eta$로 지워야 합니다. 가운데를 지우는 단계가 $\eta'$의 양쪽에 함자 $G$와 $F$를 붙인 위스커링 $G(\eta'F)$입니다. 이 항목이 위스커링 뒤에 오는 까닭이 이것입니다.

:::remark[(1)–(7)의 증명]
**(1)** [[natural-isomorphism|자연 동형]]의 (1)에 의해 자연 동형의 성분은 모두 동형사상이고, (N1)에 의해 $\eta_A \in \mathscr{A}(A, G(F(A)))$이며 $\varepsilon_B \in \mathscr{B}(F(G(B)), B)$이다.

**(2)** $F$가 범주의 동형이면 $F^{-1} \circ F = 1_{\mathscr{A}}$이고 $F \circ F^{-1} = 1_{\mathscr{B}}$이다. [[natural-isomorphism|자연 동형]]의 (2)에 의해 $1_{1_{\mathscr{A}}}$는 $1_{\mathscr{A}}$에서 $1_{\mathscr{A}} = F^{-1} \circ F$로의 자연 동형이고, $1_{1_{\mathscr{B}}}$는 $F \circ F^{-1} = 1_{\mathscr{B}}$에서 $1_{\mathscr{B}}$로의 자연 동형이다. 그 $A$에서의 성분은 $1_{1_{\mathscr{A}}(A)} = 1_A$이다.

거꾸로 $\eta$의 성분이 모두 항등사상이라 하자. $A \in \operatorname{Ob}\mathscr{A}$이면 $\eta_A = 1_X$인 대상 $X$가 있고, $\eta_A \in \mathscr{A}(A, G(F(A)))$이며 $1_X \in \mathscr{A}(X, X)$이므로 [[category|범주]]의 (1)에 의해 $A = X = G(F(A))$이다. 따라서 $\eta_A = 1_A$이다. $f \in \mathscr{A}(A, A')$이면 자연성 네모 $G(F(f)) \circ 1_A = 1_{A'} \circ f$에서 $G(F(f)) = f$이다. 사상 $f$는 모두 어떤 사상 집합 $\mathscr{A}(A, A')$에 속하므로(같은 항목의 (1)) $(G \circ F)_{\mathrm{Ob}}$와 $(G \circ F)_{\mathrm{Mor}}$은 항등함수이고, $G \circ F = 1_{\mathscr{A}}$이다. $\varepsilon$에서 같은 방법으로 $F \circ G = 1_{\mathscr{B}}$이다. 따라서 $G$는 $F$의 역함자이고, [[isomorphism-of-categories|범주의 동형]]의 (1)에 의해 $F^{-1} = G$이다. 마지막 문장은 첫 문장에서 나온다.

**(3)** [[natural-isomorphism|자연 동형]]의 (1), (2)에 의해 $\varepsilon^{-1}$은 $1_{\mathscr{B}}$에서 $F \circ G$로의, $\eta^{-1}$은 $G \circ F$에서 $1_{\mathscr{A}}$로의 자연 동형이다. 이것이 $\mathscr{B}$와 $\mathscr{A}$ 사이의 동치 $(G, F, \varepsilon^{-1}, \eta^{-1})$의 조건이다.

**(4)** [[functor|함자]]의 (3)에 의해 $F' \circ F : \mathscr{A} \to \mathscr{C}$, $G \circ G' : \mathscr{C} \to \mathscr{A}$는 함자이고 함자의 합성에는 괄호가 필요 없으며 $1_{\mathscr{B}} \circ F = F$, $F' \circ 1_{\mathscr{B}} = F'$이다. [[whiskering-and-interchange|위스커링과 교환 법칙]]의 (1)에 의해 $\eta' F$는 $1_{\mathscr{B}} \circ F = F$에서 $G' \circ F' \circ F$로, $G(\eta' F)$는 $G \circ F$에서 $G \circ G' \circ F' \circ F$로의 자연 변환이다. 따라서 $\eta'' = G(\eta' F) \circ \eta$는 $1_{\mathscr{A}}$에서 $(G \circ G') \circ (F' \circ F)$로의 자연 변환이다. 같은 방법으로 $F'\varepsilon$은 $F' \circ F \circ G$에서 $F' \circ 1_{\mathscr{B}} = F'$으로, $(F'\varepsilon)G'$은 $F' \circ F \circ G \circ G'$에서 $F' \circ G'$으로 가므로, $\varepsilon'' = \varepsilon' \circ (F'\varepsilon)G'$은 $(F' \circ F) \circ (G \circ G')$에서 $1_{\mathscr{C}}$로의 자연 변환이다. 같은 항목의 (7)에 의해 $\eta' F$, $G(\eta' F)$, $F'\varepsilon$, $(F'\varepsilon)G'$은 자연 동형이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 $\eta''$과 $\varepsilon''$도 자연 동형이다. 성분은 위스커링의 정의에 의해 $(G(\eta' F))_A = G((\eta' F)_A) = G(\eta'_{F(A)})$, $((F'\varepsilon)G')_C = (F'\varepsilon)_{G'(C)} = F'(\varepsilon_{G'(C)})$이다.

**(5)** $1_{\mathscr{A}}$은 범주의 동형이고 $(1_{\mathscr{A}})^{-1} = 1_{\mathscr{A}}$이므로([[isomorphism-of-categories|범주의 동형]]의 (4)) 첫 문장은 (2)이다. 나머지는 첫 문장과 (3), (4)이다.

**(6)** $\eta^{-1}$은 $G \circ F$에서 $1_{\mathscr{A}}$로의 자연 동형이므로, [[natural-transformation|자연 변환]]의 (6)과 [[natural-isomorphism|자연 동형]]의 (5)에 의해 같은 함수 $\eta^{-1}$은 $(1_{\mathscr{A}})^{\mathrm{op}}$에서 $(G \circ F)^{\mathrm{op}}$으로의 자연 동형이다. [[functor|함자]]의 (5)에 의해 $(1_{\mathscr{A}})^{\mathrm{op}} = 1_{\mathscr{A}^{\mathrm{op}}}$이고 $(G \circ F)^{\mathrm{op}} = G^{\mathrm{op}} \circ F^{\mathrm{op}}$이다. 같은 방법으로 $\varepsilon^{-1}$은 $1_{\mathscr{B}}$에서 $F \circ G$로의 자연 동형이므로 같은 함수가 $F^{\mathrm{op}} \circ G^{\mathrm{op}}$에서 $1_{\mathscr{B}^{\mathrm{op}}}$으로의 자연 동형이다.

**(7)** 빈 범주는 (5)에 의해 자기 자신과 동치이다. 거꾸로 $\mathscr{A}$와 빈 범주 사이의 동치 $(F, G, \eta, \varepsilon)$이 있으면 $F$는 $\mathscr{A}$에서 빈 범주로의 함자이므로 [[functor|함자]]의 (7)에 의해 $\mathscr{A}$는 빈 범주이다. $\mathscr{A}$와 빈 범주가 동치이면 (3)에 의해 빈 범주와 $\mathscr{A}$도 동치이므로 순서는 상관없다.
:::

## 예시와 반례

:::example[서로 비교되는 두 원소의 준순서와 한 점 범주]
$S = \{0, 1\}$ 위의 준순서 $\preceq = S \times S$(모든 두 원소가 서로 비교되는 준순서)와 $\{\ast\}$ 위의 같음 $=$이 정하는 범주 $\mathscr{C}_{\preceq}$, $\mathscr{C}_{=}$를 잡습니다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]). 순서를 지키는 함수 $h : S \to \{\ast\}$(하나뿐인 함수)와 $g : \{\ast\} \to S$, $g(\ast) = 0$으로 [[examples-of-functors|함자의 예]]의 (6)의 함자 $F = F_h$, $G = F_g$를 만듭니다.

$F \circ G$는 대상 $\ast$를 $\ast$로, 사상 $(\ast, \ast)$를 $(\ast, \ast)$로 보내므로 $1_{\mathscr{C}_{=}}$이고, $\varepsilon = 1_{1_{\mathscr{C}_=}}$로 둡니다. $G \circ F$는 두 대상을 모두 $0$으로 보냅니다. $x \in S$에서 $\eta_x = (x, 0)$으로 두면 $x \preceq 0$이므로 $\eta_x \in \mathscr{C}_{\preceq}(x, 0)$이고, $\mathscr{C}_{\preceq}$의 사상 집합은 원소가 많아야 하나이므로 자연성 네모의 두 쪽은 같은 사상 집합의 원소로서 같습니다. $0 \preceq x$이기도 하므로 준순서와 모노이드가 정하는 범주의 (2)에 의해 $\eta_x$는 동형사상이고, $\eta$는 자연 동형입니다. 따라서 $(F, G, \eta, \varepsilon)$은 동치이고 $\mathscr{C}_{\preceq}$와 $\mathscr{C}_{=}$는 동치입니다.

두 범주는 동형이 아닙니다. 범주의 동형은 대상의 집합 사이의 전단사를 주는데([[isomorphism-of-categories|범주의 동형]]의 (2)), $\{0, 1\}$과 $\{\ast\}$ 사이에는 전단사가 없기 때문입니다.
:::

:::counterexample[두 원소 사슬과 한 점 범주]
위 예시의 준순서를 정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서로 바꿉니다. $F = F_h$는 그대로이고, 함자 $\mathscr{C}_{=} \to \mathscr{C}_{\le}$는 대상 $\ast$를 $0$이나 $1$로 보내는 $F_g$뿐입니다. $g(\ast) = 1$인 $G = F_g$를 잡으면 $F \circ G = 1_{\mathscr{C}_=}$이므로 $\varepsilon = 1_{1_{\mathscr{C}_=}}$로 둘 수 있습니다. 모든 $x$에서 $x \le 1$이므로 $\eta_x = (x, 1)$은 [[functor-category|함자 범주]]의 (5)에 의해 $1_{\mathscr{C}_{\le}}$에서 $G \circ F$로의 자연 변환을 이룹니다. 그러나 $1 \le 0$이 아니므로 $\eta_0 = (0, 1)$은 동형사상이 아니고, 이 넷 $(F, G, \eta, \varepsilon)$은 동치가 아닙니다.

사실 두 범주는 동치가 아닙니다. 동치 $(F', G', \eta', \varepsilon')$이 있다면 $\mathscr{C}_{=}$의 대상은 $\ast$ 하나뿐이므로 $F'(0) = F'(1)$이고, (1)에 의해 $\mathscr{C}_{\le}$에서 $0 \cong G'(F'(0)) = G'(F'(1)) \cong 1$입니다. [[isomorphism-in-a-category|범주의 동형사상]]의 (4)에 의해 $\cong$은 대칭적이고 추이적이므로 $0 \cong 1$인데, 준순서와 모노이드가 정하는 범주의 (2)에 의해 이것은 $1 \le 0$을 뜻하므로 모순입니다. 앞의 예시와 이 반례의 차이는 두 대상이 동형인지 여부입니다.
:::

## 역사와 맥락

교재는 동치를 "같음"의 단계로 설명합니다. 집합의 원소에 알맞은 같음은 등식이고, 범주의 대상에 알맞은 같음은 동형이며, 함자에 알맞은 같음은 자연 동형입니다. 범주의 동형은 함자의 등식을 요구하므로 지나치게 엄격하고, 그 등식을 자연 동형으로 바꾼 것이 동치입니다. 교재는 동치에 $\simeq$를, 동형에 $\cong$을 쓰는 것이 이 책과 대부분의 범주론 연구자의 약속이지만 수학 전체에서 널리 통하는 것은 아니라고 적습니다. 이 사이트는 동치에 기호를 두지 않습니다.

교재는 뒤에서 수반 함자를 다루며, 동치 $(F, G, \eta, \varepsilon)$의 $\eta$와 $\varepsilon$이 수반의 단위와 쌍대단위가 되려면 따로 맞아야 하는 등식(삼각 항등식)이 있다고 말합니다. 이 단원 뒤쪽의 동치의 판정 항목에서 증인으로 만드는 동치는 그 등식을 만족합니다.

## 확인 질문

:::check[범주의 동형 F 가 주는 동치에서 η 와 ε 의 성분은 무엇인가?]
모두 항등사상입니다. (2)의 동치는 $(F, F^{-1}, 1_{1_{\mathscr{A}}}, 1_{1_{\mathscr{B}}})$이고, $\eta$의 $A$에서의 성분은 $1_A$, $\varepsilon$의 $B$에서의 성분은 $1_B$입니다. 거꾸로 성분이 모두 항등사상인 동치는 범주의 동형에서 온 것입니다.
:::

:::check[(F, G, η, ε) 가 동치일 때 (G, F, η, ε) 도 ℬ 와 𝒜 사이의 동치인가?]
일반적으로 그렇게 쓸 수 없습니다. $\mathscr{B}$와 $\mathscr{A}$ 사이의 동치의 셋째 자리는 $1_{\mathscr{B}}$에서 $F \circ G$로 가야 하는데, $\eta$는 $1_{\mathscr{A}}$에서 $G \circ F$로 갑니다. 방향과 함자를 맞추면 (3)의 $(G, F, \varepsilon^{-1}, \eta^{-1})$이 됩니다.
:::

:::check[(4)의 합성에서 η″ 의 A 에서의 성분은 무엇인가?]
$G(\eta'_{F(A)}) \circ \eta_A$입니다. 먼저 $\eta_A : A \to G(F(A))$로 가고, 이어서 $F(A)$에서의 $\eta'$의 성분 $\eta'_{F(A)} : F(A) \to G'(F'(F(A)))$를 $G$로 옮긴 사상을 합성합니다.
:::
