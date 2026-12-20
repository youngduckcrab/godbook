---
title: 자연 동형
title_en: Natural Isomorphism
aliases: [자연 동형사상, 자연스럽게 동형, 자연 동형인 함자, natural isomorphism, naturally isomorphic, natural in A]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 함자 범주 [𝒜, ℬ] 의 동형사상을 자연 동형이라 한다. 자연 변환이 자연 동형인 것은 정확히 모든 성분이 동형사상일 때이고, 그 역은 성분마다의 역사상이다. 자연 동형은 역과 합성에 닫혀 있고, 자연 동형인 관계는 함자 위의 동치관계이다. 사상이 항등사상뿐인 범주에서 나가는 두 함자는 성분이 모두 동형사상인 족이 있으면 자연 동형이고, 대상마다 같은 대상을 주는 두 함자도 자연 동형이 아닐 수 있다.
requires: [function, category, isomorphism-in-a-category, opposite-and-product-category, functor, natural-transformation, functor-category, examples-of-natural-transformations, small-categories-as-structures, examples-of-functors, monoid, group, group-homomorphism, conjugacy-class, symmetric-group]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, Definition 1.3.10, p.31, Lemma 1.3.11, pp.31–32, Definition 1.3.12, p.32, Example 1.3.13, p.32, 연습문제 1.3.26, p.38, 연습문제 1.3.30, p.39, 연습문제 1.3.31, pp.39–40
    checked: original
    note: "출처 Definition 1.3.10(p.31)은 함자 범주 [𝒜, ℬ] 의 동형사상을 자연 동형(natural isomorphism)이라 하고, Lemma 1.3.11(p.31)은 (1)의 진술('α is a natural isomorphism if and only if α_A is an isomorphism for all A ∈ 𝒜')이다. 출처는 증명을 연습문제 1.3.26(p.38)으로 남긴다. Definition 1.3.12(p.32)는 F ≅ G 일 때 'F(A) ≅ G(A) naturally in A' 라 말한다고 정한다. 출처 Example 1.3.13(p.32)은 𝒜 가 이산 범주이면 F ≅ G 인 것은 정확히 모든 A 에서 F(A) ≅ G(A) 일 때라 하고, 일반 범주에서는 거짓이라며 연습문제 1.3.31 을 가리킨다. 이 항목의 (3)은 그 진술을 (N1)을 만족하고 성분이 모두 동형사상인 함수 Ob 𝒜 → Mor ℬ 가 있다는 꼴로 적은 것이다. 대상마다 동형사상이 있다는 것에서 그런 함수를 얻으려면 대상마다 하나씩 골라야 하므로, 이 사이트는 그 꼴로 적지 않는다. (2), (4), (5), (6)은 이 항목이 범주의 동형사상 항목과 (1)에서 이끈 것이다. 예시 '덧셈군 ℤ 에서 군으로 가는 두 함자의 자연 동형'은 출처 연습문제 1.3.30(p.39)이 묻는 동치관계에 답한 것이고, 출처는 답을 주지 않는다. 반례 '자명한 준동형과 맞바꿈이 주는 𝒞_ℤ 에서 𝒞_G 로의 두 함자'는 출처 Example 1.3.13 의 'In general, it is emphatically false' 를 연습문제 1.3.31 과 다른 예로 보인 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상은 [[category|범주]]의 것이고, 동형사상, 역사상 $f^{-1}$, 동형 $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자와 $F^{\mathrm{op}}$는 [[functor|함자]]의 것이고, 자연 변환, 성분, 성분마다의 합성 $\beta \circ \alpha$, $1_F$는 [[natural-transformation|자연 변환]]의 것이며, 함자 범주 $[\mathscr{A}, \mathscr{B}]$는 [[functor-category|함자 범주]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$는 범주이고 $F$, $G$, $H$는 $\mathscr{A}$에서 $\mathscr{B}$로의 함자이다.

**자연 동형.** 자연 변환 $\alpha : F \to G$가 **자연 동형**(natural isomorphism)인 것은 정확히 $(F, G, \alpha)$가 $[\mathscr{A}, \mathscr{B}]$의 동형사상일 때이다. $[\mathscr{A}, \mathscr{B}]$에서 $F \cong G$일 때, 곧 $F$에서 $G$로의 자연 동형이 있을 때 "$F$와 $G$는 **자연 동형**이다"라 하고 $F \cong G$로 쓴다. 이것을 "$F(A) \cong G(A)$가 $A$에 대하여 **자연스럽다**"(natural in $A$)고도 말한다.

다음이 성립한다.

1. (성분으로 판정) 자연 변환 $\alpha : F \to G$가 자연 동형인 것은 정확히 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\alpha_A$가 $\mathscr{B}$의 동형사상일 때이다. 이때 $A$에서의 값이 $(\alpha_A)^{-1}$인 함수는 $G$에서 $F$로의 자연 변환이다. 이것을 $\alpha^{-1}$로 쓰고 $\alpha$의 **역**이라 한다. 곧 $(\alpha^{-1})_A = (\alpha_A)^{-1}$이고, $[\mathscr{A}, \mathscr{B}]$에서 $(F, G, \alpha)$의 역사상은 $(G, F, \alpha^{-1})$이다.
2. (항등, 역, 합성) $1_F$는 자연 동형이고 $(1_F)^{-1} = 1_F$이다. $\alpha : F \to G$가 자연 동형이면 $\alpha^{-1}$도 자연 동형이고 $(\alpha^{-1})^{-1} = \alpha$이다. $\alpha : F \to G$와 $\beta : G \to H$가 자연 동형이면 $\beta \circ \alpha$도 자연 동형이고 $(\beta \circ \alpha)^{-1} = \alpha^{-1} \circ \beta^{-1}$이다. 따라서 $F \cong F$이고, $F \cong G$이면 $G \cong F$이며, $F \cong G$이고 $G \cong H$이면 $F \cong H$이다.
3. (사상이 항등사상뿐인 정의역) $\mathscr{A}$의 모든 사상이 항등사상이면, $F \cong G$인 것은 정확히 모든 $A$에서 $\alpha_A \in \mathscr{B}(F(A), G(A))$이고 $\alpha_A$가 동형사상인 함수 $\alpha : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$가 있을 때이다. 특히 $\mathscr{A}$가 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii)의 이산 범주이면 그렇다.
4. (대상마다의 동형) $F \cong G$이면 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\mathscr{B}$에서 $F(A) \cong G(A)$이다.
5. (반대 범주) 자연 변환 $\alpha : F \to G$가 자연 동형인 것은 정확히 [[natural-transformation|자연 변환]]의 (6)의 자연 변환 $\alpha : G^{\mathrm{op}} \to F^{\mathrm{op}}$이 자연 동형일 때이다.
6. (사상이 모두 동형사상인 공역) $\mathscr{B}$의 모든 사상이 동형사상이면 $F$에서 $G$로의 자연 변환은 모두 자연 동형이다.
:::

:::english
Categories, isomorphisms, inverses $f^{-1}$ and $\cong$ are those of the entries on categories and isomorphisms in a category; functors, $F^{\mathrm{op}}$, natural transformations, components, the componentwise composite and $1_F$, and the functor category $[\mathscr{A}, \mathscr{B}]$ are those of the corresponding entries. Throughout, $F$, $G$, $H$ are functors from $\mathscr{A}$ to $\mathscr{B}$.

**Natural isomorphism.** A natural transformation $\alpha : F \to G$ is a **natural isomorphism** exactly when $(F, G, \alpha)$ is an isomorphism in $[\mathscr{A}, \mathscr{B}]$. When $F \cong G$ in $[\mathscr{A}, \mathscr{B}]$ we say $F$ and $G$ are **naturally isomorphic** and write $F \cong G$; we also say $F(A) \cong G(A)$ **naturally in** $A$.

1. A natural transformation $\alpha : F \to G$ is a natural isomorphism exactly when every component $\alpha_A$ is an isomorphism in $\mathscr{B}$. Then the function with value $(\alpha_A)^{-1}$ at $A$ is a natural transformation from $G$ to $F$, written $\alpha^{-1}$ and called the **inverse** of $\alpha$; the inverse of $(F, G, \alpha)$ in $[\mathscr{A}, \mathscr{B}]$ is $(G, F, \alpha^{-1})$.
2. $1_F$ is a natural isomorphism with $(1_F)^{-1} = 1_F$. If $\alpha$ is a natural isomorphism, so is $\alpha^{-1}$, and $(\alpha^{-1})^{-1} = \alpha$. If $\alpha : F \to G$ and $\beta : G \to H$ are natural isomorphisms, so is $\beta \circ \alpha$, and $(\beta \circ \alpha)^{-1} = \alpha^{-1} \circ \beta^{-1}$. Hence $\cong$ is reflexive, symmetric and transitive on functors.
3. If every morphism of $\mathscr{A}$ is an identity, then $F \cong G$ exactly when there is a function $\alpha : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$ with $\alpha_A \in \mathscr{B}(F(A), G(A))$ an isomorphism for every $A$; in particular this holds for discrete categories.
4. If $F \cong G$, then $F(A) \cong G(A)$ in $\mathscr{B}$ for every object $A$.
5. A natural transformation $\alpha : F \to G$ is a natural isomorphism exactly when the natural transformation $\alpha : G^{\mathrm{op}} \to F^{\mathrm{op}}$ is.
6. If every morphism of $\mathscr{B}$ is an isomorphism, every natural transformation from $F$ to $G$ is a natural isomorphism.
:::

## 직관

함자 범주의 대상은 함자이므로, 범주에서 정의한 "동형"을 함자에 그대로 쓸 수 있습니다. 자연 동형은 거꾸로 가는 자연 변환이 있어 두 합성이 항등인 자연 변환입니다. (1)은 이것을 성분 하나하나의 말로 옮깁니다. 성분이 모두 동형사상이면 성분마다 역사상을 모은 족이 저절로 자연스럽습니다. 자연성 네모 $G(f) \circ \alpha_A = \alpha_{A'} \circ F(f)$의 양쪽에 왼쪽에서 $\alpha_{A'}^{-1}$을, 오른쪽에서 $\alpha_A^{-1}$을 합성하면 거꾸로 가는 네모가 나오기 때문입니다.

자연 동형은 "대상마다 동형"보다 강합니다. 대상마다 같은 대상을 주는 두 함자도 사상에서 다르게 움직이면 자연 동형이 아닐 수 있습니다(아래 반례). 자연 동형은 대상마다의 동형사상들이 사상들과 함께 어울리도록 한꺼번에 주어지는 것입니다. 정의역에 항등사상밖에 없으면 어울려야 할 사상이 없으므로 둘의 차이는 "대상마다 동형사상이 주어지는가, 아니면 있기만 한가"로 줄어듭니다((3)). 교재는 이산 범주에서 "모든 $A$에서 $F(A) \cong G(A)$이면 $F \cong G$"라고 말하는데, 이것은 대상마다 동형사상을 하나씩 골라 함수로 모으는 일을 품고 있습니다. 이 사이트는 이 고르기를 쓰지 않으므로 (3)을 동형사상의 족이 주어진 꼴로 적습니다.

## 증명

:::idea
범주의 동형사상의 성질([[isomorphism-in-a-category|범주의 동형사상]])을 함자 범주 $[\mathscr{A}, \mathscr{B}]$에 쓰고, 함자 범주의 합성과 항등사상이 성분마다의 것이라는 데서 성분의 말로 옮긴다. (1)의 ⇐ 방향에서 거꾸로 가는 자연 변환은 성분마다의 역사상이고, 그 자연성은 주어진 자연성 네모의 양쪽에 역사상을 합성해 얻는다.
:::

:::hint
- (1)의 ⇒: $(G, F, \beta)$가 역사상이면 $\beta \circ \alpha = 1_F$와 $\alpha \circ \beta = 1_G$를 대상 $A$에서 읽는다.
- (1)의 ⇐: $\beta_A = (\alpha_A)^{-1}$의 자연성 네모 $F(f) \circ \beta_A = \beta_{A'} \circ G(f)$를 $\alpha$의 네모에서 끌어낸다.
- (2)는 [[isomorphism-in-a-category|범주의 동형사상]]의 (2)–(4)를 $[\mathscr{A}, \mathscr{B}]$에 쓴 것이고, 역의 꼴은 (1)로 확인한다.
- (3)의 ⇐는 [[natural-transformation|자연 변환]]의 (5)와 (1)이다.
:::

:::proof
**(1)** 먼저 $\alpha$가 자연 동형이라 하자. $[\mathscr{A}, \mathscr{B}]$에서 $(F, G, \alpha)$의 역사상은 $G$에서 $F$로의 사상이므로 [[functor-category|함자 범주]]의 (1)에 의해 어떤 $\beta \in \operatorname{Nat}(G, F)$에 대하여 $(G, F, \beta)$이다. 함자 범주의 합성과 항등사상의 정의에 의해 $(F, F, \beta \circ \alpha) = (F, F, 1_F)$이고 $(G, G, \alpha \circ \beta) = (G, G, 1_G)$이므로 $\beta \circ \alpha = 1_F$이고 $\alpha \circ \beta = 1_G$이다. 이것을 $A$에서 읽으면 $\beta_A \circ \alpha_A = 1_{F(A)}$이고 $\alpha_A \circ \beta_A = 1_{G(A)}$이므로 $\alpha_A$는 동형사상이고 $\beta_A = (\alpha_A)^{-1}$이다.

거꾸로 모든 $\alpha_A$가 동형사상이라 하고, $A$에서의 값이 $\beta_A = (\alpha_A)^{-1}$인 함수 $\beta$를 생각하자. $\beta_A \in \mathscr{B}(G(A), F(A))$이므로 $\beta$는 $G$에서 $F$로의 (N1)을 만족한다. $f \in \mathscr{A}(A, A')$이면 $\alpha$의 자연성 네모 $G(f) \circ \alpha_A = \alpha_{A'} \circ F(f)$의 두 쪽에 왼쪽에서 $\beta_{A'}$을, 오른쪽에서 $\beta_A$를 합성하고 결합법칙을 쓰면
$$
\begin{aligned}
&\beta_{A'} \circ G(f) \circ \alpha_A \circ \beta_A \\
&\quad = \beta_{A'} \circ G(f) \circ 1_{G(A)} \\
&\quad = \beta_{A'} \circ G(f), \\
&\beta_{A'} \circ \alpha_{A'} \circ F(f) \circ \beta_A \\
&\quad = 1_{F(A')} \circ F(f) \circ \beta_A \\
&\quad = F(f) \circ \beta_A
\end{aligned}
$$
이므로 $F(f) \circ \beta_A = \beta_{A'} \circ G(f)$이다. 이것이 $\beta$의 $G$에서 $F$로의 (N2)이다. 또 $(\beta \circ \alpha)_A = \beta_A \circ \alpha_A = 1_{F(A)} = (1_F)_A$이고 $(\alpha \circ \beta)_A = 1_{G(A)} = (1_G)_A$이므로 $\beta \circ \alpha = 1_F$, $\alpha \circ \beta = 1_G$이다. 따라서 $(G, F, \beta)$는 $[\mathscr{A}, \mathscr{B}]$에서 $(F, G, \alpha)$의 역사상이고 $\alpha$는 자연 동형이다. [[isomorphism-in-a-category|범주의 동형사상]]의 (1)에 의해 역사상은 하나뿐이므로, 앞 문단과 합쳐 역사상은 언제나 $(G, F, \beta)$이고 $\beta = \alpha^{-1}$이다.

**(2)** [[isomorphism-in-a-category|범주의 동형사상]]의 (2)에 의해 $[\mathscr{A}, \mathscr{B}]$의 항등사상 $(F, F, 1_F)$는 동형사상이고 그 역사상은 자기 자신이므로, (1)에 의해 $(1_F)^{-1} = 1_F$이다. 같은 항목의 (1)에 의해 동형사상 $(F, G, \alpha)$의 역사상 $(G, F, \alpha^{-1})$은 동형사상이고 그 역사상은 $(F, G, \alpha)$이므로 $(\alpha^{-1})^{-1} = \alpha$이다. 같은 항목의 (3)에 의해 $(G, H, \beta) \circ (F, G, \alpha) = (F, H, \beta \circ \alpha)$는 동형사상이고 그 역사상은
$$
\begin{aligned}
&(G, F, \alpha^{-1}) \circ (H, G, \beta^{-1}) \\
&\quad = (H, F, \alpha^{-1} \circ \beta^{-1})
\end{aligned}
$$
이므로 $(\beta \circ \alpha)^{-1} = \alpha^{-1} \circ \beta^{-1}$이다. 마지막 문장은 같은 항목의 (4)를 $[\mathscr{A}, \mathscr{B}]$에 쓴 것이다.

**(3)** $F \cong G$이면 자연 동형 $\alpha : F \to G$가 있고, (1)에 의해 그 성분은 모두 동형사상이며 (N1)을 만족한다. 거꾸로 그런 함수 $\alpha$가 있으면 [[natural-transformation|자연 변환]]의 (5)에 의해 $\alpha$는 $F$에서 $G$로의 자연 변환이고, (1)에 의해 자연 동형이다. 이산 범주의 사상은 모두 항등사상이다.

**(4)** 자연 동형 $\alpha : F \to G$가 있으면 (1)에 의해 $\alpha_A$는 $F(A)$에서 $G(A)$로의 동형사상이다.

**(5)** (1)과 [[natural-transformation|자연 변환]]의 (6)에 의해, 두 쪽은 각각 "모든 $A$에서 $\alpha_A$가 $\mathscr{B}$의 동형사상"과 "모든 $A$에서 $\alpha_A$가 $\mathscr{B}^{\mathrm{op}}$의 동형사상"이다. [[opposite-and-product-category|반대 범주와 곱 범주]]의 (3)에 의해 둘은 같다.

**(6)** 자연 변환의 성분은 $\mathscr{B}$의 사상이므로 모두 동형사상이고, (1)에 의해 자연 동형이다.
:::

## 예시와 반례

:::example[덧셈군 ℤ 에서 군으로 가는 두 함자의 자연 동형]
$G$가 군이고 $\varphi, \psi : \mathbb{Z} \to G$가 군 준동형이라 합시다. [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (6)에 의해 $\mathscr{C}_G$의 사상은 모두 동형사상이므로, (6)에 의해 $F_\varphi$에서 $F_\psi$로의 자연 변환은 모두 자연 동형입니다. 따라서 [[examples-of-natural-transformations|자연 변환의 예]]의 (2)에 의해 $F_\varphi \cong F_\psi$인 것은 정확히 $\psi(1)$이 $\varphi(1)$과 켤레일 때입니다. 같은 항목의 (2)의 (iii)에 의해 함자 $\mathscr{C}_{\mathbb{Z}} \to \mathscr{C}_G$는 $1$에서의 값 $\varphi(1) \in G$로 정해지고 [[group-homomorphism|군 준동형]]의 (7)에 의해 모든 원소가 그런 값이 되므로, 이 함자들 위의 자연 동형의 관계는 $G$의 원소 위의 켤레 관계와 같은 것입니다.
:::

:::counterexample[자명한 준동형과 맞바꿈이 주는 𝒞_ℤ 에서 𝒞_G 로의 두 함자]
$G = S_{\{1, 2, 3\}}$이고 $e$가 그 항등원이라 합시다. $\varphi(n) = e$인 자명한 준동형과, $\psi(1)$이 $1$과 $2$를 맞바꾸는 치환 $t$인 준동형 $\psi$를 잡습니다. 두 함자 $F_\varphi$, $F_\psi$는 하나뿐인 대상 $0$을 같은 대상 $e$로 보내므로 $\mathscr{C}_G$에서 $F_\varphi(0) \cong F_\psi(0)$입니다. 그러나 $t$와 켤레인 원소는 $ata^{-1}$ 꼴인데 $e$와 켤레인 원소는 $aea^{-1} = e$뿐이고 $t \ne e$이므로, 위 예시에 의해 $F_\varphi$와 $F_\psi$는 자연 동형이 아닙니다. (4)의 거꾸로는 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[자연 동형 α 의 역 α⁻¹ 의 A 에서의 성분은 무엇인가?]
$(\alpha_A)^{-1}$입니다((1)). 역은 성분마다 역사상을 취한 것이고, 그것이 다시 자연 변환이라는 것이 (1)의 내용입니다.
:::

:::check[ℬ 가 준순서집합이 정하는 범주 𝒞_≼ 이면, (3)의 조건에서 동형사상은 무엇인가?]
[[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (2)에 의해 $\mathscr{C}_{\preceq}$에서 $(x, y)$가 동형사상인 것은 $x \preceq y$이고 $y \preceq x$일 때이고, 그때 역사상은 $(y, x)$입니다. 따라서 정의역의 사상이 항등사상뿐이면, $F \cong G$인 것은 모든 대상 $A$에서 $F(A) \preceq G(A)$이고 $G(A) \preceq F(A)$일 때입니다. 이 경우에는 사상 집합의 원소가 많아야 하나이므로 성분을 고를 일이 없습니다.
:::

:::check[F ≅ G 이고 G ≅ H 이면 F ≅ H 인가?]
그렇습니다. (2)에 의해 자연 동형 $\alpha : F \to G$와 $\beta : G \to H$의 합성 $\beta \circ \alpha$가 자연 동형이고, 그 성분은 $\beta_A \circ \alpha_A$입니다.
:::
