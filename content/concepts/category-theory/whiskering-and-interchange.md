---
title: 위스커링과 교환 법칙
title_en: Whiskering and the Interchange Law
aliases: [위스커링, 자연 변환에 함자를 붙이기, 수평 합성, 교환 법칙, whiskering, horizontal composition, interchange law, Godement product]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 자연 변환 α 의 오른쪽에 함자 F 를 붙인 αF 는 성분이 α_{F(A)} 이고, 왼쪽에 함자 H 를 붙인 Hα 는 성분이 H(α_B) 이며, 둘 다 다시 자연 변환이다. 이 두 위스커링은 자연 변환의 합성, 항등, 함자의 합성과 어울린다. 두 자연 변환 α, β 에 대하여 H′α∘βG 와 βG′∘Hα 는 같고(수평 합성), 수직 합성과 수평 합성은 교환 법칙을 만족한다. 그래서 함자의 합성은 두 함자 범주의 곱에서 함자 범주로 가는 함자가 되고, 자연 동형인 함자들의 합성은 자연 동형이다.
requires: [function, function-composition, category, opposite-and-product-category, functor, natural-transformation, functor-category, isomorphism-in-a-category, natural-isomorphism, small-categories-as-structures, preorder, examples-of-functors, examples-of-natural-transformations, monoid, group, group-homomorphism]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, Remarks 1.3.24, pp.36–38 (bct.txt:1748–1878)
    checked: original
    note: "출처 Remarks 1.3.24(pp.36–38)는 1장을 돌아보며 자연 변환의 합성을 '수직 합성'(vertical composition)이라 부르고(p.37), 자연 변환 α : F → G (𝒜 → 𝒜′), α′ : F′ → G′ (𝒜′ → 𝒜″) 의 '수평 합성'(horizontal composition)을 α′ ∗ α 로 쓰며 그 A 에서의 성분을 자연성 네모의 대각선 α′_{G(A)}∘F′(α_A) = G′(α_A)∘α′_{F(A)} 로 정한다('it makes no difference which, since they are equal'). 이 항목의 (4)가 이 등식이고, 수평 합성을 기호 ∗ 없이 βG′∘Hα 로 쓴다. 출처는 α 나 α′ 가 항등인 경우를 따로 (α′F)_A = α′_{F(A)}, (F′α)_A = F′(α_A) 로 적는다(p.37). 이 항목의 αF, Hα 의 정의가 이것이다. 출처는 이 둘에 이름을 붙이지 않는다. '위스커링'(whiskering)은 이 항목이 붙인 이름이다. 출처는 교환 법칙 (β′∘α′) ∗ (β∘α) = (β′ ∗ β)∘(α′ ∗ α) 와 1_{F′} ∗ 1_F = 1_{F′∘F} 를 적고, 이것으로 대상에서 (F′, F) 를 F′∘F 로, 사상에서 (α′, α) 를 α′ ∗ α 로 보내는 함자 [𝒜′, 𝒜″] × [𝒜, 𝒜′] → [𝒜, 𝒜″] 를 만들며, 그 따름으로 F′ ≅ G′ 이고 F ≅ G 이면 F′∘F ≅ G′∘G 라고 적는다(p.38). 이 항목의 (5), (6), (7)이 이것이다. 출처는 이 등식들과 함자임을 증명하지 않고 진술만 한다. (1)–(3)과 (7)의 위스커링에 관한 부분은 이 항목이 증명을 붙인 것이다. 출처는 끝으로 이것이 범주, 함자, 자연 변환의 2-범주를 다루는 것이라고 적는다(p.38)."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상은 [[category|범주]]의 것이고, 곱 범주는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 함자, 항등 함자 $1_{\mathscr{A}}$, 함자의 합성은 [[functor|함자]]의 것이고, 자연 변환, 성분, $\operatorname{Nat}(F, G)$, 성분마다의 합성 $\beta \circ \alpha$, $1_F$는 [[natural-transformation|자연 변환]]의 것이며, 함자 범주 $[\mathscr{A}, \mathscr{B}]$는 [[functor-category|함자 범주]]의 것이고, 자연 동형, 역 $\alpha^{-1}$, 함자의 $\cong$은 [[natural-isomorphism|자연 동형]]의 것이다. 함수의 합성은 [[function-composition]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$, $\mathscr{D}$는 범주이고 $F : \mathscr{A} \to \mathscr{B}$, $G, G', G'' : \mathscr{B} \to \mathscr{C}$, $H, H', H'' : \mathscr{C} \to \mathscr{D}$는 함자이며, $\alpha : G \to G'$, $\alpha' : G' \to G''$, $\beta : H \to H'$, $\beta' : H' \to H''$은 자연 변환이다.

**위스커링.** $A$에서의 값이 $\alpha_{F(A)}$인 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{C}$를 $\alpha F$로 쓰고, $\alpha$의 오른쪽에 $F$를 붙인 것이라 한다. 곧 $(\alpha F)_A = \alpha_{F(A)}$이고, $\alpha F$는 함수의 합성 $\alpha \circ F_{\mathrm{Ob}}$이다. $B$에서의 값이 $H(\alpha_B)$인 함수 $\operatorname{Ob}\mathscr{B} \to \operatorname{Mor}\mathscr{D}$를 $H\alpha$로 쓰고, $\alpha$의 왼쪽에 $H$를 붙인 것이라 한다. 곧 $(H\alpha)_B = H(\alpha_B)$이고, $H\alpha$는 함수의 합성 $H_{\mathrm{Mor}} \circ \alpha$이다. 이 둘을 **위스커링**(whiskering)이라 부른다. 기호 $\alpha F$, $H\alpha$에는 $\circ$를 쓰지 않는다. $\beta \circ \alpha$는 늘 성분마다의 합성을 뜻한다.

다음이 성립한다.

1. (위스커링은 자연 변환) $\alpha F$는 $G \circ F$에서 $G' \circ F$로의 자연 변환이고, $H\alpha$는 $H \circ G$에서 $H \circ G'$로의 자연 변환이다.
2. (성분마다의 합성과 항등) 다음 네 등식이 성립한다.
   $$
   \begin{gathered}
   (\alpha' \circ \alpha)F = \alpha' F \circ \alpha F, \\
   1_G F = 1_{G \circ F}, \\
   H(\alpha' \circ \alpha) = H\alpha' \circ H\alpha, \\
   H 1_G = 1_{H \circ G}
   \end{gathered}
   $$
3. (함자의 합성과 항등 함자) $\mathscr{X}$와 $\mathscr{E}$가 범주이고 $E : \mathscr{X} \to \mathscr{A}$와 $K : \mathscr{D} \to \mathscr{E}$가 함자이면
   $$
   \begin{gathered}
   (\alpha F)E = \alpha(F \circ E), \\
   K(H\alpha) = (K \circ H)\alpha, \\
   (H\alpha)F = H(\alpha F), \\
   \alpha 1_{\mathscr{B}} = \alpha = 1_{\mathscr{C}}\alpha
   \end{gathered}
   $$
   이다. 각 등식의 두 쪽은 [[functor|함자]]의 (3)에 의해 같은 두 함자 사이의 자연 변환이다. 예를 들어 첫 등식의 두 쪽은 모두 $G \circ F \circ E$에서 $G' \circ F \circ E$로의 자연 변환이다.
4. (수평 합성) $H'\alpha \circ \beta G = \beta G' \circ H\alpha$이다. 곧 모든 $B \in \operatorname{Ob}\mathscr{B}$에서
   $$
   H'(\alpha_B) \circ \beta_{G(B)} = \beta_{G'(B)} \circ H(\alpha_B)
   $$
   이다. 이 자연 변환은 $H \circ G$에서 $H' \circ G'$로 가며, 이것을 $\beta$와 $\alpha$의 **수평 합성**(horizontal composite)이라 한다. 수평 합성에는 기호를 두지 않고 $\beta G' \circ H\alpha$로 쓴다. $\beta = 1_H$이면 수평 합성은 $H\alpha$이고, $\alpha = 1_G$이면 $\beta G$이다.
5. (교환 법칙) 수평 합성과 성분마다의 합성은 다음 두 등식을 만족한다.
   $$
   \begin{aligned}
   &(\beta' \circ \beta)G'' \circ H(\alpha' \circ \alpha) \\
   &\quad = (\beta' G'' \circ H'\alpha') \circ (\beta G' \circ H\alpha), \\
   &1_H G \circ H 1_G = 1_{H \circ G}
   \end{aligned}
   $$
   첫 등식의 왼쪽은 $\beta' \circ \beta$와 $\alpha' \circ \alpha$의 수평 합성이고, 오른쪽은 두 수평 합성의 성분마다의 합성이다.
6. (합성 함자) 대상 $(H, G)$에서의 값이 $H \circ G$이고, 사상 $((H, H', \beta), (G, G', \alpha))$에서의 값이 $(H \circ G, H' \circ G', \beta G' \circ H\alpha)$인 두 함수의 순서쌍은 곱 범주 $[\mathscr{C}, \mathscr{D}] \times [\mathscr{B}, \mathscr{C}]$에서 $[\mathscr{B}, \mathscr{D}]$로의 함자이다. 이것을 이 항목에서 $\operatorname{comp}$로 쓴다. 그 값은 $\operatorname{comp}((H, H, 1_H), (G, G', \alpha)) = (H \circ G, H \circ G', H\alpha)$이고 $\operatorname{comp}((H, H', \beta), (G, G, 1_G)) = (H \circ G, H' \circ G, \beta G)$이다.
7. (자연 동형) $\alpha$가 자연 동형이면 $\alpha F$와 $H\alpha$도 자연 동형이고 $(\alpha F)^{-1} = \alpha^{-1}F$, $(H\alpha)^{-1} = H\alpha^{-1}$이다. $\alpha$와 $\beta$가 둘 다 자연 동형이면 수평 합성 $\beta G' \circ H\alpha$도 자연 동형이다. 따라서 $G \cong G'$이면 $G \circ F \cong G' \circ F$이고 $H \circ G \cong H \circ G'$이며, $H \cong H'$이고 $G \cong G'$이면 $H \circ G \cong H' \circ G'$이다.
:::

:::english
Let $F : \mathscr{A} \to \mathscr{B}$, $G, G', G'' : \mathscr{B} \to \mathscr{C}$, $H, H', H'' : \mathscr{C} \to \mathscr{D}$ be functors and $\alpha : G \to G'$, $\alpha' : G' \to G''$, $\beta : H \to H'$, $\beta' : H' \to H''$ natural transformations. The **whiskerings** $\alpha F$ and $H\alpha$ are the functions with components $(\alpha F)_A = \alpha_{F(A)}$ and $(H\alpha)_B = H(\alpha_B)$.

1. $\alpha F : G \circ F \to G' \circ F$ and $H\alpha : H \circ G \to H \circ G'$ are natural transformations.
2. $(\alpha' \circ \alpha)F = \alpha'F \circ \alpha F$, $1_G F = 1_{G \circ F}$, $H(\alpha' \circ \alpha) = H\alpha' \circ H\alpha$ and $H1_G = 1_{H \circ G}$.
3. $(\alpha F)E = \alpha(F \circ E)$, $K(H\alpha) = (K \circ H)\alpha$, $(H\alpha)F = H(\alpha F)$ and $\alpha 1_{\mathscr{B}} = \alpha = 1_{\mathscr{C}}\alpha$.
4. $H'\alpha \circ \beta G = \beta G' \circ H\alpha$; this natural transformation $H \circ G \to H' \circ G'$ is the **horizontal composite** of $\beta$ and $\alpha$. No symbol is used for it.
5. (Interchange law) $(\beta' \circ \beta)G'' \circ H(\alpha' \circ \alpha) = (\beta'G'' \circ H'\alpha') \circ (\beta G' \circ H\alpha)$ and $1_H G \circ H1_G = 1_{H \circ G}$.
6. Composition of functors, with horizontal composition on morphisms, is a functor $[\mathscr{C}, \mathscr{D}] \times [\mathscr{B}, \mathscr{C}] \to [\mathscr{B}, \mathscr{D}]$.
7. Whiskerings and horizontal composites of natural isomorphisms are natural isomorphisms, with $(\alpha F)^{-1} = \alpha^{-1}F$ and $(H\alpha)^{-1} = H\alpha^{-1}$. Hence if $H \cong H'$ and $G \cong G'$ then $H \circ G \cong H' \circ G'$.
:::

## 직관

함자 $G, G' : \mathscr{B} \to \mathscr{C}$ 사이에 자연 변환 $\alpha$가 있으면, 그 앞에 함자 $F : \mathscr{A} \to \mathscr{B}$를 붙이거나 그 뒤에 함자 $H : \mathscr{C} \to \mathscr{D}$를 붙여도 자연 변환이 남습니다. 앞에 붙이면 $\alpha$의 성분 가운데 $F$의 상에 있는 대상의 것만 골라 쓰고, 뒤에 붙이면 성분 하나하나를 $H$로 옮깁니다. 그림으로 그리면 두 함자 사이의 이중 화살표 옆에 함자 화살표가 수염처럼 하나 붙은 모양이라 영어로 whiskering 이라 부릅니다.

두 함자 쌍 $G, G'$과 $H, H'$ 사이에 자연 변환 $\alpha$와 $\beta$가 함께 있으면, $H \circ G$에서 $H' \circ G'$로 가는 길이 둘 있습니다. 먼저 $\beta$로 $H$를 $H'$으로 바꾼 뒤 $\alpha$로 $G$를 $G'$으로 바꾸는 길과, 그 반대 순서의 길입니다. (4)는 두 길이 같은 자연 변환을 준다는 것이고, 그 까닭은 $\beta$의 자연성 네모를 사상 $\alpha_B$에서 읽은 것이 바로 그 등식이기 때문입니다. 그래서 순서를 정하지 않고 "수평 합성"이라 부를 수 있습니다.

(5)의 교환 법칙은 자연 변환을 위아래로 먼저 합성한 뒤 옆으로 합성하든, 옆으로 먼저 합성한 뒤 위아래로 합성하든 같다는 것입니다. 이것이 (6)에서 함자의 합성이 대상뿐 아니라 사상까지 다루는 함자가 되는 까닭입니다. 증명에서 이 등식은 (4)를 가운데의 두 성분에 한 번 쓰는 것으로 줄어듭니다.

## 증명

:::idea
모든 등식은 두 함수 $\operatorname{Ob} \to \operatorname{Mor}$가 같다는 것이므로 대상마다 성분을 비교한다. (1)은 $\alpha$의 자연성 네모를 사상 $F(f)$에서 읽거나 $H$로 옮긴 것이고, (2)와 (3)은 함자가 합성과 항등사상을 지킨다는 것과 함자의 합성이 값을 차례로 매긴다는 것이다. (4)는 $\beta$의 자연성 네모를 사상 $\alpha_B$에서 읽은 것이고, (5)는 (4)를 $\alpha'$과 $\beta$에 쓴 것이다. (6)은 (4), (5)를 함자의 세 조건으로 옮긴 것이고, (7)은 (2)로 역을 직접 적는다.
:::

:::hint
- (1)에서 $f \in \mathscr{A}(A, A')$이면 $F(f) \in \mathscr{B}(F(A), F(A'))$이고([[functor|함자]]의 (1)), 이 사상에서 $\alpha$의 자연성 네모를 쓴다.
- $H\alpha$의 자연성은 $G'(g) \circ \alpha_B = \alpha_{B'} \circ G(g)$의 두 쪽을 $H$로 옮긴 뒤 (F2)를 쓴다.
- (5)의 왼쪽과 오른쪽을 $B$에서 펼치면 사상 넷의 합성이 되고, 가운데 두 사상에 (4)를 쓴다.
- (7)은 $\alpha^{-1}F \circ \alpha F = (\alpha^{-1} \circ \alpha)F = 1_G F = 1_{G \circ F}$에서 시작한다.
:::

:::proof
아래에서 두 자연 변환이 같다는 것은 두 함수가 같다는 것이므로, 정의역의 모든 대상에서 값이 같음을 보이면 된다. [[functor|함자]]의 (3)에 의해 $(G \circ F)(A) = G(F(A))$, $(G \circ F)(f) = G(F(f))$이고 함자의 합성은 결합법칙과 항등법칙을 만족하므로, 아래에서 괄호 없이 $H \circ G \circ F$처럼 쓴다. 사상 넷 이상의 합성도 [[category|범주]]의 (4)에 의해 괄호 없이 쓴다.

**(1)** $A \in \operatorname{Ob}\mathscr{A}$이면 $\alpha$의 (N1)에 의해 $(\alpha F)_A = \alpha_{F(A)} \in \mathscr{C}(G(F(A)), G'(F(A)))$이므로 $\alpha F$는 $G \circ F$에서 $G' \circ F$로의 (N1)을 만족한다. $f \in \mathscr{A}(A, A')$이면 [[functor|함자]]의 (1)에 의해 $F(f) \in \mathscr{B}(F(A), F(A'))$이고, $\alpha$의 사상 $F(f)$에서의 자연성 네모는
$$
\begin{aligned}
&G'(F(f)) \circ \alpha_{F(A)} \\
&\quad = \alpha_{F(A')} \circ G(F(f))
\end{aligned}
$$
이다. 이것이 $(G' \circ F)(f) \circ (\alpha F)_A = (\alpha F)_{A'} \circ (G \circ F)(f)$이므로 $\alpha F$는 (N2)를 만족한다.

$B \in \operatorname{Ob}\mathscr{B}$이면 $\alpha_B \in \mathscr{C}(G(B), G'(B))$이므로 [[functor|함자]]의 (1)에 의해 $(H\alpha)_B = H(\alpha_B) \in \mathscr{D}(H(G(B)), H(G'(B)))$이다. $g \in \mathscr{B}(B, B')$이면 $(G'(g), \alpha_B)$와 $(\alpha_{B'}, G(g))$는 합성할 수 있는 쌍이고 $\alpha$의 자연성 네모에 의해 $G'(g) \circ \alpha_B = \alpha_{B'} \circ G(g)$이므로, (F2)에 의해
$$
\begin{aligned}
&H(G'(g)) \circ H(\alpha_B) \\
&\quad = H(G'(g) \circ \alpha_B) \\
&\quad = H(\alpha_{B'} \circ G(g)) \\
&\quad = H(\alpha_{B'}) \circ H(G(g))
\end{aligned}
$$
이다. 이것이 $H\alpha$의 $H \circ G$에서 $H \circ G'$로의 (N2)이다.

**(2)** (1)과 [[natural-transformation|자연 변환]]의 (2), (3)에 의해 네 등식의 두 쪽은 모두 자연 변환이고, 각 등식의 두 쪽은 같은 두 함자 사이에 있다. $A \in \operatorname{Ob}\mathscr{A}$이면
$$
\begin{aligned}
((\alpha' \circ \alpha)F)_A &= \alpha'_{F(A)} \circ \alpha_{F(A)} \\
&= (\alpha' F \circ \alpha F)_A
\end{aligned}
$$
이고 $(1_G F)_A = (1_G)_{F(A)} = 1_{G(F(A))} = (1_{G \circ F})_A$이다. $B \in \operatorname{Ob}\mathscr{B}$이면 (F2)와 (F3)에 의해
$$
\begin{aligned}
(H(\alpha' \circ \alpha))_B &= H(\alpha'_B \circ \alpha_B) \\
&= H(\alpha'_B) \circ H(\alpha_B)
\end{aligned}
$$
이고 $(H 1_G)_B = H(1_{G(B)}) = 1_{H(G(B))} = (1_{H \circ G})_B$이다.

**(3)** $X \in \operatorname{Ob}\mathscr{X}$이면 $((\alpha F)E)_X = (\alpha F)_{E(X)} = \alpha_{F(E(X))} = (\alpha(F \circ E))_X$이다. $B \in \operatorname{Ob}\mathscr{B}$이면 $(K(H\alpha))_B = K(H(\alpha_B)) = ((K \circ H)\alpha)_B$이다. $A \in \operatorname{Ob}\mathscr{A}$이면 $((H\alpha)F)_A = (H\alpha)_{F(A)} = H(\alpha_{F(A)}) = H((\alpha F)_A) = (H(\alpha F))_A$이다. 끝으로 $(\alpha 1_{\mathscr{B}})_B = \alpha_{1_{\mathscr{B}}(B)} = \alpha_B$이고 $(1_{\mathscr{C}}\alpha)_B = 1_{\mathscr{C}}(\alpha_B) = \alpha_B$이다. 각 등식의 두 쪽이 같은 두 함자 사이의 자연 변환이라는 것은 (1)과 [[functor|함자]]의 (3)에서 나온다.

**(4)** $B \in \operatorname{Ob}\mathscr{B}$이면 $\alpha_B \in \mathscr{C}(G(B), G'(B))$이고, 이 사상에서 $\beta$의 자연성 네모는 $H'(\alpha_B) \circ \beta_{G(B)} = \beta_{G'(B)} \circ H(\alpha_B)$이다. 왼쪽은 $(H'\alpha)_B \circ (\beta G)_B = (H'\alpha \circ \beta G)_B$이고 오른쪽은 $(\beta G' \circ H\alpha)_B$이다. (1)에 의해 $\beta G : H \circ G \to H' \circ G$, $H'\alpha : H' \circ G \to H' \circ G'$, $H\alpha : H \circ G \to H \circ G'$, $\beta G' : H \circ G' \to H' \circ G'$은 자연 변환이므로, [[natural-transformation|자연 변환]]의 (3)에 의해 두 쪽은 $H \circ G$에서 $H' \circ G'$로의 자연 변환이다. $\beta = 1_H$이면 (2)에 의해 $1_H G' = 1_{H \circ G'}$이므로 수평 합성은 $1_{H \circ G'} \circ H\alpha = H\alpha$이고([[natural-transformation|자연 변환]]의 (4)), $\alpha = 1_G$이면 $H 1_G = 1_{H \circ G}$이므로 수평 합성은 $\beta G$이다.

**(5)** $B \in \operatorname{Ob}\mathscr{B}$에서 첫 등식의 왼쪽의 성분은
$$
\begin{aligned}
&(\beta' \circ \beta)_{G''(B)} \circ H(\alpha'_B \circ \alpha_B) \\
&\quad = \beta'_{G''(B)} \circ \beta_{G''(B)} \\
&\qquad \circ H(\alpha'_B) \circ H(\alpha_B)
\end{aligned}
$$
이고(마지막에 (F2)를 썼다), 오른쪽의 성분은
$$
\begin{aligned}
&\beta'_{G''(B)} \circ H'(\alpha'_B) \\
&\qquad \circ \beta_{G'(B)} \circ H(\alpha_B)
\end{aligned}
$$
이다. (4)를 $\alpha' : G' \to G''$과 $\beta$에 쓰면 $\beta_{G''(B)} \circ H(\alpha'_B) = H'(\alpha'_B) \circ \beta_{G'(B)}$이므로 두 성분은 같다. 둘째 등식은 (2)에 의해 $1_H G \circ H 1_G = 1_{H \circ G} \circ 1_{H \circ G} = 1_{H \circ G}$이다.

**(6)** 곱 범주 $[\mathscr{C}, \mathscr{D}] \times [\mathscr{B}, \mathscr{C}]$의 대상은 함자의 쌍 $(H, G)$이고 [[functor|함자]]의 (3)에 의해 $H \circ G$는 $[\mathscr{B}, \mathscr{D}]$의 대상이다. 사상은 $(H, H', \beta)$와 $(G, G', \alpha)$의 쌍이고 (4)에 의해 $\beta G' \circ H\alpha \in \operatorname{Nat}(H \circ G, H' \circ G')$이므로 그 값은 $[\mathscr{B}, \mathscr{D}]$의 사상이다. 이 값의 정의역은 $H \circ G$, 공역은 $H' \circ G'$이므로 (F1)이 성립한다. 합성할 수 있는 쌍은 $((H', H'', \beta'), (G', G'', \alpha'))$와 $((H, H', \beta), (G, G', \alpha))$ 꼴이고, 곱 범주와 함자 범주의 합성에 의해 그 합성은 $((H, H'', \beta' \circ \beta), (G, G'', \alpha' \circ \alpha))$이다. 이것의 값의 셋째 자리는 (5)의 첫 등식의 왼쪽이고, 두 값의 합성의 셋째 자리는 그 오른쪽이므로 (F2)가 성립한다. 대상 $(H, G)$의 항등사상은 $((H, H, 1_H), (G, G, 1_G))$이고 그 값의 셋째 자리는 (5)의 둘째 등식에 의해 $1_{H \circ G}$이므로 (F3)이 성립한다. 마지막 두 값은 (4)의 마지막 문장이다.

**(7)** $\alpha$가 자연 동형이면 [[natural-isomorphism|자연 동형]]의 (1)에 의해 역 $\alpha^{-1} : G' \to G$가 있고 $\alpha^{-1} \circ \alpha = 1_G$, $\alpha \circ \alpha^{-1} = 1_{G'}$이다. (2)에 의해
$$
\begin{aligned}
\alpha^{-1}F \circ \alpha F &= (\alpha^{-1} \circ \alpha)F \\
&= 1_G F = 1_{G \circ F}
\end{aligned}
$$
이고 같은 방법으로 $\alpha F \circ \alpha^{-1}F = 1_{G' \circ F}$, $H\alpha^{-1} \circ H\alpha = 1_{H \circ G}$, $H\alpha \circ H\alpha^{-1} = 1_{H \circ G'}$이다. 따라서 $[\mathscr{A}, \mathscr{C}]$에서 $(G' \circ F, G \circ F, \alpha^{-1}F)$는 $(G \circ F, G' \circ F, \alpha F)$의 역사상이고, $\alpha F$는 자연 동형이며 $(\alpha F)^{-1} = \alpha^{-1}F$이다([[isomorphism-in-a-category|범주의 동형사상]]의 (1)의 역사상의 유일성). $H\alpha$도 같다. $\alpha$와 $\beta$가 둘 다 자연 동형이면 앞의 것에 의해 $\beta G'$과 $H\alpha$가 자연 동형이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 그 합성도 자연 동형이다. 마지막 문장은 이것을 자연 동형 $\alpha : G \to G'$, $\beta : H \to H'$에 쓴 것이다. $G \circ F \cong G' \circ F$에는 $\alpha F$를, $H \circ G \cong H \circ G'$에는 $H\alpha$를 쓴다.
:::

## 예시와 반례

:::example[켤레로 주는 자연 변환에 준동형을 붙이기]
$G$, $K$가 군이고 $\varphi, \psi : \mathbb{Z} \to G$와 $\chi : G \to K$가 군 준동형이라 합시다. [[monoid|모노이드]]의 (1)에 의해 군은 모노이드이고 군 준동형은 모노이드 준동형이므로 [[examples-of-functors|함자의 예]]의 (5)의 함자 $F_\varphi, F_\psi : \mathscr{C}_{\mathbb{Z}} \to \mathscr{C}_G$와 $F_\chi : \mathscr{C}_G \to \mathscr{C}_K$가 있습니다. 두 함수의 합성을 차례로 보면 $F_\chi \circ F_\varphi$는 대상 $0$을 $K$의 항등원으로 보내고 사상에서는 $\chi \circ \varphi$이므로 $F_\chi \circ F_\varphi = F_{\chi \circ \varphi}$입니다.

$a \in G$이고 $\psi(1) = a\varphi(1)a^{-1}$이면, [[examples-of-natural-transformations|자연 변환의 예]]의 (2)에 의해 성분이 $\alpha_0 = a$인 함수 $\alpha$는 $F_\varphi$에서 $F_\psi$로의 자연 변환입니다. $F_\chi$를 왼쪽에 붙인 $F_\chi \alpha$는 성분이 $F_\chi(a) = \chi(a)$인 $F_{\chi \circ \varphi}$에서 $F_{\chi \circ \psi}$로의 자연 변환입니다. 같은 항목의 (2)로 이것을 다시 읽으면 $\chi(\psi(1)) = \chi(a)\,\chi(\varphi(1))\,\chi(a)^{-1}$이고, 이것은 $\psi(1) = a\varphi(1)a^{-1}$의 두 쪽에 $\chi$를 쓴 것과 같습니다.
:::

:::counterexample[두 원소 사슬에서 한 점 범주로 가는 함자를 붙인 자연 변환]
$\{0, 1\}$ 위의 부분순서 $\le$와 $\{\ast\}$ 위의 같음 $=$가 정하는 범주 $\mathscr{C}_{\le}$, $\mathscr{C}_{=}$를 잡습니다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)). 순서를 지키는 함수 $g, g' : \{\ast\} \to \{0, 1\}$을 $g(\ast) = 0$, $g'(\ast) = 1$로, $h : \{0, 1\} \to \{\ast\}$를 하나뿐인 함수로 정하고 [[examples-of-functors|함자의 예]]의 (6)의 함자 $F_g, F_{g'}, F_h$를 만듭니다. $g(\ast) \le g'(\ast)$이므로 [[functor-category|함자 범주]]의 (5)에 의해 $\alpha_\ast = (0, 1)$인 $\alpha : F_g \to F_{g'}$이 하나 있습니다. $1 \le 0$이 아니므로 준순서와 모노이드가 정하는 범주의 (2)에 의해 $(0, 1)$은 동형사상이 아니고, 따라서 $\alpha$는 자연 동형이 아닙니다. 그런데 $F_h\alpha$의 성분은 $F_h((0, 1)) = (\ast, \ast) = 1_\ast$이므로 $F_h\alpha = 1_{F_h \circ F_g}$이고 자연 동형입니다. 이 예에서는 (7)의 첫 문장의 거꾸로가 성립하지 않고, 왼쪽에 붙인 함자가 서로 다른 두 자연 변환 $\alpha$와 $1_{F_g}$을 같은 성분의 자연 변환으로 만듭니다. 여기서 $F_h \circ F_g = F_h \circ F_{g'}$입니다.
:::

## 역사와 맥락

교재는 이 내용을 1장을 돌아보는 자리에서 다룹니다. 범주, 함자, 자연 변환에 더해 함자의 합성, 자연 변환의 수직 합성과 수평 합성이 있고, 그림에 대상(0차원), 화살표(1차원)뿐 아니라 화살표 사이의 영역을 쓸고 지나가는 이중 화살표(2차원)가 나타난다고 말합니다. 교재는 이것을 범주, 함자, 자연 변환이 이루는 2-범주의 해부라고 부르고, 이 책은 그 사다리를 한두 칸만 오른다고 덧붙입니다. 이 강의도 2-범주를 정의하지 않고 (5), (6)의 등식만 씁니다.

## 확인 질문

:::check[αF 의 A 에서의 성분은 α 의 어느 성분인가?]
$\alpha_{F(A)}$입니다. $\alpha F$는 함수 $\alpha$에 $F_{\mathrm{Ob}}$를 먼저 합성한 함수이므로, $\alpha$의 성분 가운데 $F$의 대상 부분의 값에서의 것만 씁니다.
:::

:::check[η : 1_𝒜 → G∘F 와 ε : F∘G → 1_ℬ 가 자연 변환이면 εF∘Fη 는 어느 두 함자 사이의 자연 변환인가?]
$F : \mathscr{A} \to \mathscr{B}$, $G : \mathscr{B} \to \mathscr{A}$라 합시다. (1)에 의해 $F\eta$는 $F \circ 1_{\mathscr{A}} = F$에서 $F \circ G \circ F$로, $\varepsilon F$는 $F \circ G \circ F$에서 $1_{\mathscr{B}} \circ F = F$로 가므로, 그 합성은 $F$에서 $F$로의 자연 변환이고 $A$에서의 성분은 $\varepsilon_{F(A)} \circ F(\eta_A)$입니다.
:::

:::check[H′α∘βG 의 B 에서의 성분은 무엇이고, 왜 βG′∘Hα 와 같은가?]
$H'(\alpha_B) \circ \beta_{G(B)}$입니다. 이것이 $\beta_{G'(B)} \circ H(\alpha_B)$와 같다는 것은 $\beta$의 자연성 네모를 사상 $\alpha_B : G(B) \to G'(B)$에서 읽은 것입니다((4)).
:::
