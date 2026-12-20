---
title: 요네다 매장
title_en: Yoneda Embedding
aliases: [요네다 함자, 사상 집합 함자가 대상을 정한다, Yoneda embedding]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: "범주 𝒜 의 사상 전체를 품는 집합 𝔘 에 대하여, 대상 A 를 반변 함자 H_A 로, 사상 f 를 자연 변환 H_f 로 보내는 요네다 매장 H_• : 𝒜 → [𝒜^op, Set_𝔘] 는 충실하고 충만한 함자이다. 곧 H_A 에서 H_{A′} 으로의 자연 변환은 모두 사상 f : A → A′ 하나가 정하는 H_f 이다. 따라서 자연 동형 H_A → H_{A′} 은 동형사상 f : A → A′ 하나에서 오고, H_A ≅ H_{A′} 인 것은 정확히 A ≅ A′ 일 때이다. H^• : 𝒜^op → [𝒜, Set_𝔘] 도 같아서, 자연 동형 H^A → H^{A′} 은 동형사상 A′ → A 하나에서 온다. H_• 는 대상에서 단사이므로 𝒜 는 그 상과 동형인 범주이다."
requires: [set, function, injective-surjective-bijective, category, isomorphism-in-a-category, functor, opposite-and-product-category, categories-of-structures, isomorphisms-of-structures, subcategory, faithful-and-full-functor, isomorphism-of-categories, natural-transformation, functor-category, natural-isomorphism, equivalence-criterion, hom-functors, representable-functor, yoneda-lemma, preorder, small-categories-as-structures, monoid]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 4.1절 Definitions and examples, Definition 4.1.15, p.88, Definition 4.1.21, p.90 (bct.txt:4098), 4.3절 Consequences of the Yoneda lemma, Corollary 4.3.7, p.102 (bct.txt:4654–4678), 그 뒤 문단, p.102 (bct.txt:4680–4690), Lemma 4.3.8, p.103 (bct.txt:4711–4721), Corollary 4.3.10, p.104 (bct.txt:4759–4771), Example 4.3.11, pp.104–105 (bct.txt:4772–4787), 연습문제 4.1.27, p.93 (bct.txt:4225), 4.2절 The Yoneda lemma, 연습문제 4.2.3, p.99 (bct.txt:4519–4531). 4.3절 연습문제 4.3.16(a)(b), p.106 (bct.txt:4823–4826)
    checked: original
    note: "출처 Definition 4.1.21(p.90)은 국소적으로 작은 범주 A 의 요네다 매장 H_• : A → [A^op, Set] 를 A 를 H_A 로, f 를 H_f 로 보내는 함자로 정의하고, Definition 4.1.15(p.88)는 H^• : A^op → [A, Set] 를 정의한다. 이 항목은 공역을 [𝒜^op, Set_𝔘](Mor 𝒜 ⊆ 𝔘)로 둔다. 출처 Corollary 4.3.7(p.102)은 H_• 가 충실하고 충만하다고 진술하고, 요네다 보조정리를 X = H_{A′} 에 써서 f 를 H_f 로 보내는 함수와 (˜) 가 같은 함수임을 보인다(Ĥ_f = (H_f)_A(1_A) = f∘1_A = f). 이 항목의 (2)가 같은 논법이다. 출처 Lemma 4.3.8(p.103)은 충실하고 충만한 함자 J 에 대하여 (a) f 가 동형인 것은 J(f) 가 동형일 때, (b) 동형 g : J(A) → J(A′) 마다 J(f) = g 인 동형 f 가 하나뿐, (c) A ≅ A′ 인 것은 J(A) ≅ J(A′) 일 때라고 진술하고 증명은 연습문제 4.3.15 로 남긴다. 이 사이트에서 (a)와 (c)는 2단원 항목 faithful-and-full-functor 의 (3)이고, 이 항목의 (3)은 (b)를 H_• 와 H^• 에 대하여 직접 증명한 것이다. 출처 Corollary 4.3.10(p.104)은 H_A ≅ H_{A′}, A ≅ A′, H^A ≅ H^{A′} 이 서로 동치라고 진술하고, 증명에서 쌍대성(duality)으로 첫째 동치만 보이면 되며 그것은 Corollary 4.3.7 과 Lemma 4.3.8(c)에서 따른다고 적는다. 이 항목의 (4)가 그것이고, H^• 쪽은 요네다 보조정리의 (4)로 따로 증명한다. 출처 연습문제 4.1.27(p.93)은 H_A ≅ H_{A′} 이면 A ≅ A′ 임을 직접 보이게 하고, 연습문제 4.3.16(a)(b)(p.106)는 H_• 가 충실하고 충만함을 요네다 보조정리 없이 보이게 한다. 출처(p.102)는 충실하고 충만한 함자를 'embedding' 이라 부를 만한 까닭을 A 가 B 의 충만 부분범주와 동치가 된다는 것으로 든다. 이 항목의 (5)는 H_• 가 대상에서 단사여서 동치가 아니라 동형까지 된다는 것이다. 출처 Example 4.3.11(pp.104–105)은 군에서 대상마다의 H_A(B) ≅ H_{A′}(B) 는 부분적인 정보만 주고 B 에 대하여 자연스러울 때 A ≅ A′ 이 된다고 설명한다. 확인 질문 'M 이 모노이드이고 𝒜 = 𝒞_M 이면 Nat(H_e, H_e) 는 무엇과 전단사로 짝지어지는가?' 는 출처 연습문제 4.2.3(대상이 하나인 범주의 요네다 보조정리)과 같은 대상을 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상, (C1), (C4)는 [[category|범주]]의 것이고, 동형사상, 역사상, $A \cong A'$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 반변 함자, $F_{A, A'}$은 [[functor|함자]]의 것이고, 반대 범주는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이며, $\mathbf{Set}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 충실과 충만은 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이고, 함자의 상은 [[subcategory|부분범주]]의 (7)의 것이며, 범주의 동형은 [[isomorphism-of-categories|범주의 동형]]의 것이다. 자연 변환, $\operatorname{Nat}(F, G)$, 성분마다의 합성은 [[natural-transformation|자연 변환]]의 것이고, 함자 범주 $[\mathscr{A}, \mathscr{B}]$와 그 사상인 세쌍 $(F, G, \alpha)$는 [[functor-category|함자 범주]]의 것이며, 자연 동형, 그 역 $\alpha^{-1}$, 함자의 $F \cong G$는 [[natural-isomorphism|자연 동형]]의 것이다. 사상 집합 함자 $H_A$, $H^A$와 자연 변환 $H_f$, $H^f$는 [[hom-functors|사상 집합 함자]]의 것이다. 이 항목에서 $\mathscr{A}$는 범주이고 $\mathfrak{U}$는 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$인 집합이다. [[hom-functors|사상 집합 함자]]의 (1)에 의해 $H_A$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$, 곧 $[\mathscr{A}^{\mathrm{op}}, \mathbf{Set}_{\mathfrak{U}}]$의 대상이고, $H^A$는 $[\mathscr{A}, \mathbf{Set}_{\mathfrak{U}}]$의 대상이다.

**요네다 매장.** 대상 $A$를 $H_A$로, 사상 $f \in \mathscr{A}(A, A')$을 $(H_A, H_{A'}, H_f)$로 보내는 두 함수의 순서쌍을 $H_{\bullet}$로 쓰고 **요네다 매장**(Yoneda embedding)이라 한다. 대상 $A$를 $H^A$로, 사상 $f \in \mathscr{A}(A, A')$, 곧 $f \in \mathscr{A}^{\mathrm{op}}(A', A)$를 $(H^{A'}, H^A, H^f)$로 보내는 두 함수의 순서쌍을 $H^{\bullet}$로 쓴다.

다음이 성립한다.

1. (함자) $H_{\bullet}$는 함자 $\mathscr{A} \to [\mathscr{A}^{\mathrm{op}}, \mathbf{Set}_{\mathfrak{U}}]$이고, $H^{\bullet}$는 함자 $\mathscr{A}^{\mathrm{op}} \to [\mathscr{A}, \mathbf{Set}_{\mathfrak{U}}]$이다.
2. (충실하고 충만하다) $A, A' \in \operatorname{Ob}\mathscr{A}$라 하자.
   - (i) $f$를 $H_f$로 보내는 함수 $\mathscr{A}(A, A') \to \operatorname{Nat}(H_A, H_{A'})$은 전단사이고, 그 역함수는 $\theta$를 $\theta_A(1_A)$로 보낸다. 곧 $H_A$에서 $H_{A'}$으로의 자연 변환 $\theta$는 모두 $f = \theta_A(1_A)$로 둔 $H_f$이다.
   - (ii) $f$를 $H^f$로 보내는 함수 $\mathscr{A}(A, A') \to \operatorname{Nat}(H^{A'}, H^A)$은 전단사이고, 그 역함수는 $\theta$를 $\theta_{A'}(1_{A'})$으로 보낸다.
   - (iii) $H_{\bullet}$와 $H^{\bullet}$는 충실하고 충만하다.
3. (자연 동형은 동형사상 하나에서 온다) $A, A' \in \operatorname{Ob}\mathscr{A}$라 하자.
   - (i) $\theta : H_A \to H_{A'}$이 자연 동형이면 $\theta = H_f$인 $f \in \mathscr{A}(A, A')$이 정확히 하나 있고, 이 $f$는 동형사상이며 $f = \theta_A(1_A)$이다. 거꾸로 $f \in \mathscr{A}(A, A')$이 동형사상이면 $H_f$는 자연 동형이다. 따라서 $f$를 $H_f$로 보내는 함수는 $\mathscr{A}(A, A')$의 동형사상 전체에서 $H_A$에서 $H_{A'}$으로의 자연 동형 전체로의 전단사이다.
   - (ii) $\theta : H^A \to H^{A'}$이 자연 동형이면 $\theta = H^g$인 $g \in \mathscr{A}(A', A)$가 정확히 하나 있고, 이 $g$는 동형사상이며 $g = \theta_{A'}(1_{A'})$이다. 거꾸로 $g \in \mathscr{A}(A', A)$가 동형사상이면 $H^g : H^A \to H^{A'}$은 자연 동형이다. 따라서 $g$를 $H^g$로 보내는 함수는 $\mathscr{A}(A', A)$의 동형사상 전체에서 $H^A$에서 $H^{A'}$으로의 자연 동형 전체로의 전단사이다.
4. (사상 집합 함자가 대상을 정한다) $A, A' \in \operatorname{Ob}\mathscr{A}$이면 다음 셋은 서로 동치이다: $H_A \cong H_{A'}$이다, $\mathscr{A}$에서 $A \cong A'$이다, $H^A \cong H^{A'}$이다.
5. (상과의 동형) $H_{\bullet}$와 $H^{\bullet}$는 대상에서 단사이다. 따라서 $H_{\bullet}$의 상은 $\{H_A : A \in \operatorname{Ob}\mathscr{A}\}$가 정하는 $[\mathscr{A}^{\mathrm{op}}, \mathbf{Set}_{\mathfrak{U}}]$의 충만 부분범주이고, $H_{\bullet}$의 값을 그 상으로 줄인 함자는 범주의 동형이다. 특히 $\mathscr{A}$와 $H_{\bullet}$의 상은 동형인 범주이다. $H^{\bullet}$에 대해서도 같아서, $\mathscr{A}^{\mathrm{op}}$와 $H^{\bullet}$의 상은 동형인 범주이다.
:::

:::english
Categories, isomorphisms, functors, opposite categories, $\mathbf{Set}_{\mathfrak{U}}$, faithful and full functors, images of functors, isomorphisms of categories, natural transformations and $\operatorname{Nat}(F, G)$, functor categories $[\mathscr{A}, \mathscr{B}]$ with morphisms $(F, G, \alpha)$, natural isomorphisms, and the hom functors $H_A$, $H^A$, $H_f$, $H^f$ are as on this site. Let $\mathscr{A}$ be a category and $\mathfrak{U}$ a set with $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$.

**The Yoneda embedding.** $H_{\bullet}$ sends an object $A$ to $H_A$ and $f \in \mathscr{A}(A, A')$ to $(H_A, H_{A'}, H_f)$; it is called the **Yoneda embedding**. $H^{\bullet}$ sends $A$ to $H^A$ and $f \in \mathscr{A}(A, A')$, that is $f \in \mathscr{A}^{\mathrm{op}}(A', A)$, to $(H^{A'}, H^A, H^f)$.

The following hold.

1. (Functors) $H_{\bullet}$ is a functor $\mathscr{A} \to [\mathscr{A}^{\mathrm{op}}, \mathbf{Set}_{\mathfrak{U}}]$ and $H^{\bullet}$ is a functor $\mathscr{A}^{\mathrm{op}} \to [\mathscr{A}, \mathbf{Set}_{\mathfrak{U}}]$.
2. (Full and faithful) (i) Sending $f$ to $H_f$ is a bijection $\mathscr{A}(A, A') \to \operatorname{Nat}(H_A, H_{A'})$ whose inverse sends $\theta$ to $\theta_A(1_A)$. (ii) Sending $f$ to $H^f$ is a bijection $\mathscr{A}(A, A') \to \operatorname{Nat}(H^{A'}, H^A)$ whose inverse sends $\theta$ to $\theta_{A'}(1_{A'})$. (iii) $H_{\bullet}$ and $H^{\bullet}$ are full and faithful.
3. (Natural isomorphisms come from one isomorphism) (i) If $\theta : H_A \to H_{A'}$ is a natural isomorphism, then $\theta = H_f$ for exactly one $f \in \mathscr{A}(A, A')$, which is an isomorphism, namely $f = \theta_A(1_A)$; conversely $H_f$ is a natural isomorphism for every isomorphism $f$. (ii) If $\theta : H^A \to H^{A'}$ is a natural isomorphism, then $\theta = H^g$ for exactly one $g \in \mathscr{A}(A', A)$, which is an isomorphism, namely $g = \theta_{A'}(1_{A'})$; conversely $H^g$ is a natural isomorphism for every isomorphism $g \in \mathscr{A}(A', A)$.
4. (Hom functors determine objects) $H_A \cong H_{A'}$ if and only if $A \cong A'$ if and only if $H^A \cong H^{A'}$.
5. (Isomorphism onto the image) $H_{\bullet}$ and $H^{\bullet}$ are injective on objects, so $\mathscr{A}$ is isomorphic to the image of $H_{\bullet}$, the full subcategory determined by the $H_A$, and $\mathscr{A}^{\mathrm{op}}$ is isomorphic to the image of $H^{\bullet}$.
:::

## 직관

[[yoneda-lemma|요네다 보조정리]]를 $X = H_{A'}$에 쓰면, $H_A$에서 $H_{A'}$으로의 자연 변환은 $H_{A'}(A) = \mathscr{A}(A, A')$의 원소, 곧 사상 $A \to A'$ 하나와 같습니다. 그 사상 $f$가 정하는 자연 변환은 $B$에서 $g$를 $f \circ g$로 보내는 것이므로 바로 $H_f$입니다. 그래서 "$H_A$들 사이의 자연 변환"을 보는 것은 "$\mathscr{A}$의 사상"을 보는 것과 같고, $\mathscr{A}$는 함자 범주 안에 빠짐없이, 겹침 없이 들어앉습니다. "매장"이라는 이름이 여기서 옵니다.

(3)과 (4)는 이것을 동형에 쓴 것입니다. 대상 $A$를 "모든 $B$에서 $A$로 들어오는 사상들의 모임과, 그것들이 합성으로 서로 옮겨지는 방식"으로 보면, 그 정보만으로 $A$가 동형을 빼고 정해집니다. (4)가 가정하는 것은 대상 $B$마다 $\mathscr{A}(B, A)$와 $\mathscr{A}(B, A')$ 사이에 전단사가 있다는 것만이 아니라, 그 전단사들이 $B$에 대하여 자연스럽다는 것, 곧 자연 동형이 있다는 것입니다. 그리고 (3)에 의해 그런 자연 동형은 동형사상 하나가 만든 것뿐입니다. 보편 성질로 정해지는 대상이 "동형을 빼고 하나뿐"이라는 것을 보일 때 (3)이 쓰기 좋은 꼴입니다. 동형이 있다는 것뿐 아니라, 주어진 자연 동형을 만드는 동형사상이 하나뿐이라는 것까지 말해 주기 때문입니다.

## 증명

:::idea
(1)은 [[hom-functors|사상 집합 함자]]의 (4)가 함자 조건을 이미 말한다. (2)는 요네다 보조정리를 $X = H_{A'}$(또는 $X = H^A$)에 쓰고, 원소 $f$가 정하는 자연 변환이 $H_f$(또는 $H^f$)와 같음을 성분에서 확인한다. (3)은 $\theta$와 그 역을 (2)로 사상 두 개로 바꾸고, 두 합성이 항등사상이 정하는 자연 변환과 같으므로 (2)의 단사에서 서로 역임을 얻는다. (5)는 $H_A(A)$에 $1_A$가 있다는 것으로 대상에서의 단사를 보인다.
:::

:::hint
- (2)의 (i): $u \in \mathscr{A}(A, A')$이 정하는 $\tilde{u}$의 $B$에서의 성분은 $g$를 $H_{A'}(g)(u) = u \circ g$로 보낸다.
- (3): $\theta = H_f$, $\theta^{-1} = H_g$이면 $H_{f \circ g} = H_f \circ H_g = 1_{H_{A'}} = H_{1_{A'}}$이다.
- (5): $H_A = H_{A'}$이면 $1_A \in H_A(A) = H_{A'}(A) = \mathscr{A}(A, A')$이다.
:::

:::proof
**(1).** [[functor|함자]]의 (1)의 뒷부분에 의해 (F1)은 값이 맞는 자리에 있는지로 확인된다. $f \in \mathscr{A}(A, A')$이면 [[hom-functors|사상 집합 함자]]의 (4)의 (i)에 의해 $H_f \in \operatorname{Nat}(H_A, H_{A'})$이므로, [[functor-category|함자 범주]]의 (1)에 의해 $(H_A, H_{A'}, H_f)$는 $[\mathscr{A}^{\mathrm{op}}, \mathbf{Set}_{\mathfrak{U}}]$의 $H_A$에서 $H_{A'}$으로의 사상이다. 같은 (4)의 (ii)에 의해 $g \in \mathscr{A}(A', A'')$이면 $H_{g \circ f} = H_g \circ H_f$이고 $H_{1_A} = 1_{H_A}$이다. 함자 범주의 합성은 성분마다의 합성이고 항등사상은 $(H_A, H_A, 1_{H_A})$이므로([[functor-category|함자 범주]]의 정의), (F2)와 (F3)이 성립한다. 따라서 $H_{\bullet}$는 함자이다.

$H^{\bullet}$: $f \in \mathscr{A}^{\mathrm{op}}(A', A) = \mathscr{A}(A, A')$이면 같은 (4)의 (i)에 의해 $(H^{A'}, H^A, H^f)$는 $[\mathscr{A}, \mathbf{Set}_{\mathfrak{U}}]$의 $H^{A'}$에서 $H^A$로의 사상이다. $\mathscr{A}^{\mathrm{op}}$에서 $f \in \mathscr{A}^{\mathrm{op}}(A', A)$와 $g \in \mathscr{A}^{\mathrm{op}}(A'', A')$, 곧 $g \in \mathscr{A}(A', A'')$의 합성은 $f \circ^{\mathrm{op}} g = g \circ f$이고([[opposite-and-product-category|반대 범주와 곱 범주]]), 같은 (4)의 (ii)에 의해 $H^{g \circ f} = H^f \circ H^g$이다. 이것이 $H^{\bullet}(f \circ^{\mathrm{op}} g) = H^{\bullet}(f) \circ H^{\bullet}(g)$이다. $H^{1_A} = 1_{H^A}$이므로 (F3)도 성립한다.

**(2)의 (i).** $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$이므로 [[yoneda-lemma|요네다 보조정리]]의 (5)를 $\mathfrak{V} = \mathfrak{U}$와 반변 함자 $X = H_{A'}$에 쓰면, $\theta$를 $\theta_A(1_A)$로 보내는 함수 $\Phi : \operatorname{Nat}(H_A, H_{A'}) \to H_{A'}(A) = \mathscr{A}(A, A')$은 전단사이고, 그 역함수는 $u$를 $\tilde{u}$로 보낸다. $u \in \mathscr{A}(A, A')$이면 모든 $B$에서 $\tilde{u}_B$와 $(H_u)_B$는 정의역이 $\mathscr{A}(B, A)$, 공역이 $\mathscr{A}(B, A')$이고, $g \in \mathscr{A}(B, A)$에서의 값은
$$
\begin{aligned}
\tilde{u}_B(g) &= H_{A'}(g)(u) = u \circ g \\
&= (H_u)_B(g)
\end{aligned}
$$
로 같다. 따라서 $\tilde{u} = H_u$이고, $f$를 $H_f$로 보내는 함수는 $\Phi$의 역함수이므로 전단사이다.

**(2)의 (ii).** [[yoneda-lemma|요네다 보조정리]]의 (4)의 (iii)과 (5)를 함자 $X = H^A : \mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$와 대상 $A'$에 쓰면, $\theta$를 $\theta_{A'}(1_{A'})$으로 보내는 함수 $\operatorname{Nat}(H^{A'}, H^A) \to H^A(A') = \mathscr{A}(A, A')$은 전단사이고 그 역함수는 $u$를 $\tilde{u}$로 보낸다. $u \in \mathscr{A}(A, A')$이면 $g \in \mathscr{A}(A', B)$에서 $\tilde{u}_B(g) = H^A(g)(u) = g \circ u = (H^u)_B(g)$이고 정의역과 공역도 같으므로 $\tilde{u} = H^u$이다. 따라서 (i)과 같이 결론이 따른다.

**(2)의 (iii).** $H_{\bullet}$의 함수 $(H_{\bullet})_{A, A'} : \mathscr{A}(A, A') \to [\mathscr{A}^{\mathrm{op}}, \mathbf{Set}_{\mathfrak{U}}](H_A, H_{A'})$은 (i)의 전단사($f$를 $H_f$로 보낸다) 다음에 [[functor-category|함자 범주]]의 (1)의 전단사($\alpha$를 $(H_A, H_{A'}, \alpha)$로 보낸다)를 합성한 것이므로 전단사이다. 따라서 $H_{\bullet}$는 충실하고 충만하다. $H^{\bullet}$의 함수 $\mathscr{A}^{\mathrm{op}}(A', A) \to [\mathscr{A}, \mathbf{Set}_{\mathfrak{U}}](H^{A'}, H^A)$도 (ii)의 전단사와 같은 항목의 전단사를 합성한 것이다.

**(3)의 (i).** (2)의 (i)에 의해 $\theta = H_f$인 $f \in \mathscr{A}(A, A')$이 정확히 하나 있고 $f = \theta_A(1_A)$이다. $\theta$가 자연 동형이므로 [[natural-isomorphism|자연 동형]]의 (1)과 (2)에 의해 역 $\theta^{-1} : H_{A'} \to H_A$는 자연 동형이고, 성분마다 $\theta_B \circ (\theta^{-1})_B = 1_{H_{A'}(B)}$, $(\theta^{-1})_B \circ \theta_B = 1_{H_A(B)}$이므로 $\theta \circ \theta^{-1} = 1_{H_{A'}}$, $\theta^{-1} \circ \theta = 1_{H_A}$이다. (2)의 (i)을 $A'$과 $A$에 쓰면 $\theta^{-1} = H_g$인 $g \in \mathscr{A}(A', A)$가 있다. [[hom-functors|사상 집합 함자]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
H_{f \circ g} &= H_f \circ H_g = \theta \circ \theta^{-1} \\
&= 1_{H_{A'}} = H_{1_{A'}}
\end{aligned}
$$
이고, (2)의 (i)의 함수 $\mathscr{A}(A', A') \to \operatorname{Nat}(H_{A'}, H_{A'})$이 단사이므로 $f \circ g = 1_{A'}$이다. 같은 방법으로 $H_{g \circ f} = \theta^{-1} \circ \theta = H_{1_A}$에서 $g \circ f = 1_A$이다. 따라서 $f$는 동형사상이다. 거꾸로 $f$가 동형사상이면 같은 항목의 (4)의 (iii)에 의해 $H_f$는 자연 동형이다. 마지막 문장은 앞의 두 문장과 (2)의 (i)의 단사에서 따른다.

**(3)의 (ii).** (2)의 (ii)를 $A'$과 $A$의 자리를 바꿔 쓰면 $\theta = H^g$인 $g \in \mathscr{A}(A', A)$가 정확히 하나 있고 $g = \theta_{A'}(1_{A'})$이다. $\theta^{-1} : H^{A'} \to H^A$도 자연 변환이므로 (2)의 (ii)에 의해 $\theta^{-1} = H^h$인 $h \in \mathscr{A}(A, A')$이 있다. [[hom-functors|사상 집합 함자]]의 (4)의 (ii)에 의해 $H^{g \circ h} = H^h \circ H^g = \theta^{-1} \circ \theta = 1_{H^A} = H^{1_A}$이고, (2)의 (ii)의 단사에 의해 $g \circ h = 1_A$이다. 같은 방법으로 $H^{h \circ g} = H^g \circ H^h = \theta \circ \theta^{-1} = H^{1_{A'}}$에서 $h \circ g = 1_{A'}$이다. 따라서 $g$는 동형사상이다. 거꾸로 $g \in \mathscr{A}(A', A)$가 동형사상이면 같은 항목의 (4)의 (iii)에 의해 $H^g : H^A \to H^{A'}$은 자연 동형이다. 마지막 문장은 (i)과 같다.

**(4).** $H_A \cong H_{A'}$이면 자연 동형 $\theta : H_A \to H_{A'}$이 있고 (3)의 (i)에 의해 동형사상 $f \in \mathscr{A}(A, A')$이 있으므로 $A \cong A'$이다. $H^A \cong H^{A'}$이면 (3)의 (ii)에 의해 동형사상 $g \in \mathscr{A}(A', A)$가 있으므로 $A' \cong A$이고, [[isomorphism-in-a-category|범주의 동형사상]]의 (4)에 의해 $A \cong A'$이다. 거꾸로 $A \cong A'$이면 [[representable-functor|표현가능 함자]]의 (4)에 의해 $H_A \cong H_{A'}$이고 $H^A \cong H^{A'}$이다.

**(5).** $H_A = H_{A'}$이라 하자. 두 함자의 대상 $A$에서의 값이 같으므로 $\mathscr{A}(A, A) = H_A(A) = H_{A'}(A) = \mathscr{A}(A, A')$이고, (C1)에 의해 $1_A \in \mathscr{A}(A, A)$이므로 $1_A \in \mathscr{A}(A, A')$이다. 그러면 $\operatorname{cod} 1_A = A'$인데 (C1)에 의해 $\operatorname{cod} 1_A = A$이므로 $A = A'$이다. 같은 방법으로 $H^A = H^{A'}$이면 $1_A \in H^A(A) = H^{A'}(A) = \mathscr{A}(A', A)$이므로 $\operatorname{dom} 1_A = A'$이고 $A = A'$이다. 따라서 $H_{\bullet}$와 $H^{\bullet}$는 대상에서 단사이다. (2)의 (iii)에 의해 둘 다 충실하고 충만하므로, [[subcategory|부분범주]]의 (7)에 의해 $H_{\bullet}$의 상은 $\{H_A : A \in \operatorname{Ob}\mathscr{A}\}$가 정하는 충만 부분범주이고, [[equivalence-criterion|동치의 판정]]의 (5)의 (iii)에 의해 $H_{\bullet}$의 값을 그 상으로 줄인 함자는 범주의 동형이다. $H^{\bullet}$도 같다.
:::

## 예시와 반례

:::example[원소가 둘인 순서집합에서 H_0 과 H_1 사이의 자연 변환]
정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서 $\preceq$가 정하는 범주 $\mathscr{C}_{\preceq}$([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]])의 사상은 $(0, 0)$, $(0, 1)$, $(1, 1)$입니다. $\mathfrak{U}$를 이 세 사상의 집합으로 둡니다. (2)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{Nat}(H_0, H_1) = \{H_{(0, 1)}\}, \\
&\operatorname{Nat}(H_1, H_0) = \emptyset
\end{aligned}
$$
이고, $\operatorname{Nat}(H_0, H_0)$과 $\operatorname{Nat}(H_1, H_1)$은 각각 항등 자연 변환 하나뿐입니다. $\mathscr{C}_{\preceq}(1, 0) = \emptyset$이기 때문입니다. 특히 $1 \preceq 0$이 아니므로 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (2)에 의해 $(0, 1)$은 동형사상이 아니고, (3)의 (i)에 의해 $H_{(0, 1)}$은 자연 동형이 아니며, (4)에 의해 $H_0$과 $H_1$은 자연 동형이 아닙니다. 실제로 $H_0(1) = \mathscr{C}_{\preceq}(1, 0) = \emptyset$이고 $H_1(1) = \{(1, 1)\}$이어서 $1$에서의 성분이 전단사일 수 없습니다.
:::

:::counterexample[모든 반변 함자가 어떤 H_A 와 자연 동형인 것은 아니다]
(5)는 $\mathscr{A}$가 함자 범주 $[\mathscr{A}^{\mathrm{op}}, \mathbf{Set}_{\mathfrak{U}}]$ 안의 충만 부분범주와 동형이라고 말할 뿐, 그 부분범주가 함자 범주 전체이거나 함자 범주의 대상이 모두 그 안의 대상과 동형이라고 말하지 않습니다. 위의 $\mathscr{C}_{\preceq}$에서 $\{0, 1\} \subseteq \mathfrak{U}$로 두고, 반변 함자 $X$를 $X(0) = \{0\}$, $X(1) = \{0, 1\}$, $X((0, 1)) = (\{0, 1\}, \{0\}, c)$($c$는 값이 $0$인 상수함수)로 둡니다. $H_0 \cong X$이면 [[natural-isomorphism|자연 동형]]의 (4)에 의해 $H_0(1) = \emptyset$과 $X(1) = \{0, 1\}$이 $\mathbf{Set}_{\mathfrak{U}}$에서 동형이어야 하고, $H_1 \cong X$이면 $H_1(1) = \{(1, 1)\}$과 $\{0, 1\}$이 동형이어야 합니다. [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 그것은 전단사가 있다는 뜻인데, 공집합에서 $\{0, 1\}$로 가는 함수는 전사가 아니고 원소 하나인 $\{(1, 1)\}$에서 가는 함수의 상은 원소가 하나여서 역시 전사가 아닙니다. 따라서 $X$는 어느 $H_A$와도 자연 동형이 아닙니다. 곧 $X$는 표현가능하지 않습니다.
:::

## 확인 질문

:::check[θ : H_A → H_{A′} 이 자연 변환이고 g ∈ 𝒜(B, A) 이면 θ_B(g) 는 무엇인가?]
(2)의 (i)에 의해 $\theta = H_f$이고 $f = \theta_A(1_A)$이므로 $\theta_B(g) = f \circ g = \theta_A(1_A) \circ g$입니다. 자연 변환 $\theta$는 $1_A$의 상 하나로 정해집니다.
:::

:::check[M 이 모노이드이고 𝒜 = 𝒞_M 이면 Nat(H_e, H_e) 는 무엇과 전단사로 짝지어지는가?]
$\mathscr{C}_M$의 대상은 $e$ 하나이고 $\mathscr{C}_M(e, e) = M$이므로([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]), (2)의 (i)에 의해 $a$를 $H_a$로 보내는 함수 $M \to \operatorname{Nat}(H_e, H_e)$이 전단사입니다. 이 단원의 다음 항목이 이것을 모노이드의 말로 옮깁니다.
:::

:::check[(3)의 (ii)에서 자연 동형 H^A → H^{A′} 을 주는 사상 g 는 왜 A′ 에서 A 로 가는가?]
$g \in \mathscr{A}(A', A)$이면 $H^g$는 $p \in \mathscr{A}(A, B)$를 $p \circ g \in \mathscr{A}(A', B)$로 보내므로 $H^A$에서 $H^{A'}$으로 갑니다([[hom-functors|사상 집합 함자]]). $H^{\bullet}$는 $\mathscr{A}^{\mathrm{op}}$에서 나가는 함자여서 사상의 방향을 뒤집습니다.
:::
