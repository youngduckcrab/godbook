---
title: 보편 원소
title_en: Universal Element
aliases: [함자의 보편 원소, 표현하는 대상의 유일성, universal element, uniqueness of representing objects]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: "집합의 범주로 가는 반변 함자 X 의 보편 원소는 대상 A 와 원소 u ∈ X(A) 의 순서쌍으로, 모든 대상 B 와 x ∈ X(B) 에 X(f)(u) = x 인 사상 f : B → A 가 정확히 하나 있는 것이다. 요네다 보조정리에 의해 함자의 표현과 보편 원소는 (A, α) 와 (A, α_A(1_A)) 로 하나씩 짝지어진다. 두 보편 원소 (A, u), (A′, u′) 사이에는 X(f)(u) = u′ 인 사상 f : A′ → A 가 정확히 하나 있고 그것은 동형사상이다. 따라서 두 표현 (A, α), (A′, α′) 에는 α′ = α∘H_f 인 동형사상 f : A′ → A 가 정확히 하나 있고, 표현하는 대상은 동형을 빼고 하나로 정해진다. 함자에 대해서도 같다."
requires: [set, function, cartesian-product, power-set, injective-surjective-bijective, absolute-value, group, number-groups, power-in-a-group, group-homomorphism, group-isomorphism, category, isomorphism-in-a-category, functor, categories-of-structures, isomorphisms-of-structures, examples-of-functors, natural-transformation, natural-isomorphism, hom-functors, representable-functor, examples-of-representable-functors, yoneda-lemma]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 4.3절 Consequences of the Yoneda lemma, Corollary 4.3.2, pp.99–100 (bct.txt:4544–4570), Corollary 4.3.3, p.100 (bct.txt:4572–4578), Example 4.3.6, pp.101–102 (bct.txt:4636–4646), Example 4.3.9, p.103 (bct.txt:4723–4736), Example 4.3.14, p.105 (bct.txt:4808–4818), 연습문제 4.3.16(c), p.106 (bct.txt:4827–4828)
    checked: original
    note: "출처 Corollary 4.3.2(p.99)는 반변 함자 X : A^op → Set 의 표현이 대상 A 와 조건 (4.6) 'for each B ∈ A and x ∈ X(B), there is a unique map x̄ : B → A such that (X x̄)(u) = x' 를 만족하는 원소 u ∈ X(A) 로 이루어진다고 진술하고, 이런 u 를 'universal element' 라 부른다(p.100). 출처의 증명은 ũ 가 동형인 것이 모든 B 에서 ũ_B 가 전단사인 것이고 그것이 (4.6)이라는 것이다. 이 항목의 (1)의 (i)이 같은 논법이다. 출처는 표현 (A, α) 와 (4.6)을 만족하는 (A, u) 가 'natural bijection' 으로 짝지어진다고 말하고, 이 항목의 (1)의 (iii)은 그 전단사를 진술한다. Corollary 4.3.3(p.100)은 함자 X : A → Set 에 대한 판 (4.7)이고 출처는 'Follows immediately by duality.' 라고만 적는다. 이 항목의 (4)가 그것이고 증명은 요네다 보조정리의 (4)로 한다. 이 항목은 보편 원소를 순서쌍 (A, u) 로 정의한다. Example 4.3.6(pp.101–102)은 군의 망각 함자 U 에서 1 ∈ U(ℤ) 이 보편 원소이고 −1 도 그렇다고 하며, Example 4.3.9(p.103)는 Corollary 4.3.7 과 Lemma 4.3.8(b) 로 H^ℤ → U 인 동형의 개수를 ℤ → ℤ 인 군 동형의 개수와 같다고 세어 'there are exactly two universal elements of U(Z)' 라고 적는다. 예시 '정수의 덧셈군에서 망각 함자의 보편 원소는 1 과 −1 이다'는 같은 사실을 이 항목의 (4)로 보인 것이고, 반례 '(ℤ, +) 와 원소 2 는 군의 망각 함자의 보편 원소가 아니다'도 같은 예(U(Z) 의 보편 원소는 정확히 둘)와 같은 대상을 다룬다. 출처 Example 4.3.14(p.105)는 Corollary 4.3.10 에서 'the functor determines the representing object, if one exists' 라고 적는다. 이 항목의 (3)의 A ≅ A′ 가 그것이고, (2)와 (3)은 두 보편 원소와 두 표현을 잇는 동형사상이 하나뿐이라는 것까지 진술한다. 출처 연습문제 4.3.16(c)(p.106)는 X(A) 에 보편 원소 u 가 있으면 X ≅ H_A 임을 요네다 보조정리 없이 보이게 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상, (C4)는 [[category|범주]]의 것이고, 동형사상, 역사상 $f^{-1}$, $A \cong A'$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 반변 함자, (F2)는 [[functor|함자]]의 것이고, $\mathbf{Set}_{\mathfrak{U}}$와 세쌍은 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 자연 변환과 성분마다의 합성은 [[natural-transformation|자연 변환]]의 것이고, 자연 동형은 [[natural-isomorphism|자연 동형]]의 것이다. 사상 집합 함자 $H_A$, $H^A$와 자연 변환 $H_f$, $H^f$는 [[hom-functors|사상 집합 함자]]의 것이고, $\mathfrak{V}'$, $I$, 함자의 표현은 [[representable-functor|표현가능 함자]]의 것이며, 원소가 정하는 자연 변환 $\tilde{x}$는 [[yoneda-lemma|요네다 보조정리]]의 것이다. 이 항목에서 $\mathscr{A}$는 범주이고 $\mathfrak{V}$는 집합이다.

**보편 원소.** $X$가 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자라 하자. $A \in \operatorname{Ob}\mathscr{A}$와 $u \in X(A)$의 순서쌍 $(A, u)$가 $X$의 **보편 원소**(universal element)인 것은 정확히 다음이 성립할 때이다.

- 모든 $B \in \operatorname{Ob}\mathscr{A}$와 모든 $x \in X(B)$에서 $X(f)(u) = x$인 $f \in \mathscr{A}(B, A)$가 정확히 하나 있다.

$X$가 함자 $\mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$이면, 모든 $B$와 $x \in X(B)$에서 $X(f)(u) = x$인 $f \in \mathscr{A}(A, B)$가 정확히 하나 있을 때 $(A, u)$를 $X$의 보편 원소라 한다.

다음이 성립한다.

1. (표현과 보편 원소) $X$가 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자라 하자.
   - (i) $A \in \operatorname{Ob}\mathscr{A}$이고 $u \in X(A)$이면, $(A, u)$가 $X$의 보편 원소인 것은 정확히 $\tilde{u} : H_A \to I \circ X$가 자연 동형일 때, 곧 $(A, \tilde{u})$가 $X$의 표현일 때이다.
   - (ii) $(A, \alpha)$가 $X$의 표현이면 $(A, \alpha_A(1_A))$는 $X$의 보편 원소이고, $u = \alpha_A(1_A)$로 두면 $\alpha = \tilde{u}$이다.
   - (iii) $(A, \alpha)$를 $(A, \alpha_A(1_A))$로 보내는 함수는 $X$의 표현 전체의 집합에서 $X$의 보편 원소 전체의 집합으로의 전단사이고, 그 역함수는 $(A, u)$를 $(A, \tilde{u})$로 보낸다.
   - (iv) $X$가 표현가능한 것은 정확히 $X$의 보편 원소가 있을 때이다.
2. (보편 원소는 동형사상 하나로 이어진다) $(A, u)$와 $(A', u')$이 반변 함자 $X$의 보편 원소이면 $X(f)(u) = u'$인 $f \in \mathscr{A}(A', A)$가 정확히 하나 있고, 이 $f$는 동형사상이며 $f^{-1}$은 $X(g)(u') = u$인 하나뿐인 $g \in \mathscr{A}(A, A')$이다. 거꾸로 $(A, u)$가 $X$의 보편 원소이고 $f \in \mathscr{A}(A', A)$가 동형사상이면 $(A', X(f)(u))$도 $X$의 보편 원소이다.
3. (표현하는 대상은 동형을 빼고 하나) $(A, \alpha)$와 $(A', \alpha')$이 반변 함자 $X$의 표현이면 $\alpha' = \alpha \circ H_f$인 $f \in \mathscr{A}(A', A)$가 정확히 하나 있고, 이 $f$는 동형사상이다. 특히 $A \cong A'$이다. 또 $(A, \alpha)$가 $X$의 표현이고 $A' \in \operatorname{Ob}\mathscr{A}$이면, $f$를 $(A', \alpha \circ H_f)$로 보내는 함수는 $\mathscr{A}(A', A)$의 동형사상 전체의 집합에서 표현하는 대상이 $A'$인 $X$의 표현 전체의 집합으로의 전단사이다.
4. (함자 판) $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$가 함자라 하자.
   - (i) $(A, u)$가 $X$의 보편 원소인 것은 정확히 $\tilde{u} : H^A \to I \circ X$가 자연 동형일 때이다. $(A, \alpha)$가 $X$의 표현이면 $(A, \alpha_A(1_A))$는 보편 원소이고 $\alpha$는 $\alpha_A(1_A)$가 정하는 $\tilde{u}$이다. $(A, \alpha)$를 $(A, \alpha_A(1_A))$로 보내는 함수는 표현 전체에서 보편 원소 전체로의 전단사이고, $X$가 표현가능한 것은 정확히 보편 원소가 있을 때이다.
   - (ii) $(A, u)$와 $(A', u')$이 $X$의 보편 원소이면 $X(f)(u) = u'$인 $f \in \mathscr{A}(A, A')$이 정확히 하나 있고, 이 $f$는 동형사상이다. 거꾸로 $(A, u)$가 보편 원소이고 $f \in \mathscr{A}(A, A')$이 동형사상이면 $(A', X(f)(u))$도 보편 원소이다.
   - (iii) $(A, \alpha)$와 $(A', \alpha')$이 $X$의 표현이면 $\alpha' = \alpha \circ H^f$인 $f \in \mathscr{A}(A, A')$이 정확히 하나 있고, 이 $f$는 동형사상이다. 특히 $A \cong A'$이다. 또 $(A, \alpha)$가 표현이면 $f$를 $(A', \alpha \circ H^f)$로 보내는 함수는 $\mathscr{A}(A, A')$의 동형사상 전체에서 표현하는 대상이 $A'$인 표현 전체로의 전단사이다.
:::

:::english
Categories, isomorphisms and $A \cong A'$, functors and contravariant functors, $\mathbf{Set}_{\mathfrak{U}}$, natural transformations and natural isomorphisms, the hom functors $H_A$, $H^A$, $H_f$, $H^f$, $\mathfrak{V}'$, $I$, representations of functors, and the transformation $\tilde{x}$ of the Yoneda lemma are as on this site. Let $\mathscr{A}$ be a category and $\mathfrak{V}$ a set.

**Universal elements.** Let $X$ be a contravariant functor from $\mathscr{A}$ to $\mathbf{Set}_{\mathfrak{V}}$. A pair $(A, u)$ with $A \in \operatorname{Ob}\mathscr{A}$ and $u \in X(A)$ is a **universal element** of $X$ if for every object $B$ and every $x \in X(B)$ there is exactly one $f \in \mathscr{A}(B, A)$ with $X(f)(u) = x$. For a functor $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$, the condition asks for exactly one $f \in \mathscr{A}(A, B)$ with $X(f)(u) = x$.

The following hold.

1. (Representations and universal elements) Let $X$ be contravariant. (i) $(A, u)$ is a universal element exactly when $\tilde{u} : H_A \to I \circ X$ is a natural isomorphism, that is, when $(A, \tilde{u})$ is a representation. (ii) If $(A, \alpha)$ is a representation, then $(A, \alpha_A(1_A))$ is a universal element and $\alpha = \tilde{u}$ for $u = \alpha_A(1_A)$. (iii) Sending $(A, \alpha)$ to $(A, \alpha_A(1_A))$ is a bijection from the set of representations of $X$ onto the set of its universal elements, with inverse sending $(A, u)$ to $(A, \tilde{u})$. (iv) $X$ is representable exactly when it has a universal element.
2. (Universal elements are linked by one isomorphism) If $(A, u)$ and $(A', u')$ are universal elements of $X$, there is exactly one $f \in \mathscr{A}(A', A)$ with $X(f)(u) = u'$; it is an isomorphism, and $f^{-1}$ is the unique $g \in \mathscr{A}(A, A')$ with $X(g)(u') = u$. Conversely, if $(A, u)$ is universal and $f \in \mathscr{A}(A', A)$ is an isomorphism, then $(A', X(f)(u))$ is universal.
3. (The representing object is unique up to isomorphism) If $(A, \alpha)$ and $(A', \alpha')$ are representations of $X$, there is exactly one $f \in \mathscr{A}(A', A)$ with $\alpha' = \alpha \circ H_f$, and it is an isomorphism; in particular $A \cong A'$. For a representation $(A, \alpha)$ and an object $A'$, sending $f$ to $(A', \alpha \circ H_f)$ is a bijection from the isomorphisms in $\mathscr{A}(A', A)$ onto the representations of $X$ with representing object $A'$.
4. (Covariant version) For a functor $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$: (i) $(A, u)$ is universal exactly when $\tilde{u} : H^A \to I \circ X$ is a natural isomorphism; representations and universal elements correspond as in (1). (ii) Two universal elements $(A, u)$, $(A', u')$ are linked by exactly one $f \in \mathscr{A}(A, A')$ with $X(f)(u) = u'$, which is an isomorphism; universal elements can be moved along isomorphisms $f \in \mathscr{A}(A, A')$. (iii) Two representations $(A, \alpha)$, $(A', \alpha')$ satisfy $\alpha' = \alpha \circ H^f$ for exactly one $f \in \mathscr{A}(A, A')$, which is an isomorphism; sending $f$ to $(A', \alpha \circ H^f)$ is a bijection from the isomorphisms in $\mathscr{A}(A, A')$ onto the representations with representing object $A'$.
:::

## 직관

[[yoneda-lemma|요네다 보조정리]]는 $H_A$에서 나가는 자연 변환이 $X(A)$의 원소 하나와 같다고 말합니다. 그렇다면 표현, 곧 $H_A$에서 나가는 자연 동형은 $X(A)$의 어떤 원소와 같을까요? 답이 보편 원소입니다. 원소 $u$가 정하는 $\tilde{u}$의 $B$에서의 성분은 $f$를 $X(f)(u)$로 보내는 함수이므로, 그것이 모든 $B$에서 전단사라는 것이 "모든 $x \in X(B)$를 $u$에서 꼭 한 가지 방법으로 얻는다"는 말입니다.

보편 원소는 대상을 하나로 못 박지는 않지만 동형사상 하나로는 못 박습니다((2)). 두 보편 원소 $(A, u)$, $(A', u')$이 있으면 $u$에서 $u'$을 얻는 사상 $f : A' \to A$가 하나, $u'$에서 $u$를 얻는 사상 $g : A \to A'$이 하나 있습니다. $f \circ g$는 $u$에서 $u$ 자신을 얻는 사상인데 $1_A$도 그런 사상이므로, "정확히 하나"에 의해 $f \circ g = 1_A$입니다. 이 논법은 4단원에서 시작 대상과 끝 대상이 동형사상 하나를 빼고 하나뿐임을 보인 것과 같은 모양입니다. 같은 것을 표현으로 옮긴 것이 (3)입니다. 표현하는 대상은 함자가 정하고, 두 표현을 잇는 동형사상까지 하나로 정해집니다.

## 증명

:::idea
(1)은 $\tilde{u}$의 성분이 $f$를 $X(f)(u)$로 보내는 함수라는 것과, 자연 동형이 성분마다 판정된다는 것으로 보편성과 같은 말이 된다. 나머지는 요네다 보조정리의 전단사로 옮긴다. (2)는 서로 반대로 가는 두 사상을 만들고, $u$에서 $u$를 얻는 사상이 $1_A$뿐이라는 것으로 둘이 서로 역임을 보인다. (3)은 요네다 보조정리의 (2)로 $\alpha \circ H_f$를 $X(f)(u)$로 옮겨 (2)로 줄인다.
:::

:::hint
- (1)의 (i): $\tilde{u}_B$의 셋째 성분은 $f \in \mathscr{A}(B, A)$를 $X(f)(u)$로 보낸다.
- (2): $X(f \circ g)(u) = X(g)(X(f)(u))$이고 $X(1_A)(u) = u$이다.
- (3): $\alpha' = \alpha \circ H_f$인 것은 정확히 두 자연 변환의 $1_{A'}$에서의 값이 같을 때이다.
:::

:::proof
이 증명에서 $X$는 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자이고, $\mathbf{Set}_{\mathfrak{V}'}$의 사상의 셋째 성분인 함수도 같은 이름으로 쓴다.

**(1)의 (i).** [[yoneda-lemma|요네다 보조정리]]의 (1)의 (i)에 의해 $\tilde{u}$는 $H_A$에서 $I \circ X$로의 자연 변환이다. [[natural-isomorphism|자연 동형]]의 (1)에 의해 $\tilde{u}$가 자연 동형인 것은 정확히 모든 $B$에서 $\tilde{u}_B$가 $\mathbf{Set}_{\mathfrak{V}'}$의 동형사상일 때이고, [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 그것은 정확히 셋째 성분인 함수 $\mathscr{A}(B, A) \to X(B)$가 전단사일 때이다. 이 함수는 $f$를 $X(f)(u)$로 보내므로, 그것이 전단사라는 것은 정확히 모든 $x \in X(B)$에서 $X(f)(u) = x$인 $f \in \mathscr{A}(B, A)$가 정확히 하나 있다는 것이다([[injective-surjective-bijective|단사, 전사, 전단사]]). 따라서 $\tilde{u}$가 자연 동형인 것은 정확히 $(A, u)$가 보편 원소일 때이다. 표현의 정의에 의해 앞의 조건은 $(A, \tilde{u})$가 표현이라는 것과 같다.

**(1)의 (ii).** $\alpha : H_A \to I \circ X$는 자연 동형이다. [[yoneda-lemma|요네다 보조정리]]의 (1)의 (ii)에 의해 $u = \alpha_A(1_A)$로 두면 $\alpha = \tilde{u}$이고, $\tilde{u}$가 자연 동형이므로 (i)에 의해 $(A, u)$는 보편 원소이다.

**(1)의 (iii).** [[natural-transformation|자연 변환]]의 (1)에 의해 $X$의 표현은 모두 곱집합 $\operatorname{Ob}\mathscr{A} \times \mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathbf{Set}_{\mathfrak{V}'})$의 원소이므로 표현 전체는 그 곱집합의 부분집합이고, 보편 원소 전체는 $\operatorname{Ob}\mathscr{A} \times \mathfrak{V}$의 부분집합이다. (ii)에 의해 첫째 함수는 표현을 보편 원소로 보내고, (i)에 의해 둘째 함수는 보편 원소를 표현으로 보낸다. $(A, u)$를 둘째 함수, 첫째 함수 순으로 보내면 [[yoneda-lemma|요네다 보조정리]]의 (1)의 (i)에 의해 $(A, \tilde{u}_A(1_A)) = (A, u)$로 돌아오고, $(A, \alpha)$를 첫째 함수, 둘째 함수 순으로 보내면 (ii)에 의해 $(A, \alpha)$로 돌아온다. 따라서 두 함수는 서로 역함수이고 전단사이다.

**(1)의 (iv).** 표현이 있으면 (ii)에 의해 보편 원소가 있고, 보편 원소 $(A, u)$가 있으면 (i)에 의해 $(A, \tilde{u})$가 표현이다.

**(2).** $(A, u)$가 보편 원소이므로 $B = A'$, $x = u' \in X(A')$에 대하여 $X(f)(u) = u'$인 $f \in \mathscr{A}(A', A)$가 정확히 하나 있다. 같은 이유로 $X(g)(u') = u$인 $g \in \mathscr{A}(A, A')$이 정확히 하나 있다. [[functor|함자]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
X(f \circ g)(u) &= X(g)\bigl(X(f)(u)\bigr) \\
&= X(g)(u') = u
\end{aligned}
$$
이고, 같은 (6)의 (iii)에 의해 $X(1_A)(u) = u$이다. $f \circ g$와 $1_A$는 모두 $\mathscr{A}(A, A)$의 원소이고 $u$를 $u$로 보내므로, $(A, u)$의 보편성을 $B = A$, $x = u$에 쓰면 $f \circ g = 1_A$이다. 같은 방법으로 $(A', u')$의 보편성에서 $g \circ f = 1_{A'}$이다. 따라서 $f$는 동형사상이고 $f^{-1} = g$이다.

거꾸로 $(A, u)$가 보편 원소이고 $f \in \mathscr{A}(A', A)$가 동형사상이라 하자. $u' = X(f)(u)$로 두면 [[functor|함자]]의 (6)에 의해 $u' \in X(A')$이고, $h \in \mathscr{A}(B, A')$이면 같은 (6)의 (ii)에 의해 $X(h)(u') = X(f \circ h)(u)$이다. $x \in X(B)$라 하자. 보편성에 의해 $X(k)(u) = x$인 $k \in \mathscr{A}(B, A)$가 있고, $h = f^{-1} \circ k$로 두면 (C3)과 (C4)에 의해 $f \circ h = k$이므로 $X(h)(u') = x$이다. $h, h' \in \mathscr{A}(B, A')$이 $X(h)(u') = x = X(h')(u')$을 만족하면 $X(f \circ h)(u) = X(f \circ h')(u)$이므로 보편성에 의해 $f \circ h = f \circ h'$이고, [[isomorphism-in-a-category|범주의 동형사상]]의 (6)의 (i)에 의해 $h = h'$이다. 따라서 $(A', u')$은 보편 원소이다.

**(3).** $u = \alpha_A(1_A)$, $u' = \alpha'_{A'}(1_{A'})$으로 두면 (1)의 (ii)에 의해 $(A, u)$와 $(A', u')$은 보편 원소이다. $f \in \mathscr{A}(A', A)$이면 [[yoneda-lemma|요네다 보조정리]]의 (2)에 의해 $\alpha \circ H_f \in \operatorname{Nat}(H_{A'}, I \circ X)$이고 $(\alpha \circ H_f)_{A'}(1_{A'}) = X(f)(u)$이다. 같은 항목의 (1)의 (iii)에 의해 $1_{A'}$에서의 값을 취하는 함수는 $\operatorname{Nat}(H_{A'}, I \circ X)$ 위에서 단사이므로, $\alpha' = \alpha \circ H_f$인 것은 정확히 $u' = X(f)(u)$일 때이다. 따라서 (2)에 의해 그런 $f$가 정확히 하나 있고 동형사상이다. 그 $f$가 $A'$에서 $A$로의 동형사상이므로 $A' \cong A$이고, [[isomorphism-in-a-category|범주의 동형사상]]의 (4)에 의해 $A \cong A'$이다.

마지막 문장: $f \in \mathscr{A}(A', A)$가 동형사상이면 $g = f^{-1} \in \mathscr{A}(A, A')$은 동형사상이고 $g^{-1} = f$이므로([[isomorphism-in-a-category|범주의 동형사상]]의 (1)), [[representable-functor|표현가능 함자]]의 (4)에 의해 $(A', \alpha \circ H_f) = (A', \alpha \circ H_{g^{-1}})$은 $X$의 표현이다. 따라서 그 함수는 뜻이 있다. 표현하는 대상이 $A'$인 표현 $(A', \alpha')$마다, 앞 문단에 의해 $\alpha' = \alpha \circ H_f$인 $f \in \mathscr{A}(A', A)$가 정확히 하나 있고 그것이 동형사상이므로, 이 함수는 전사이고 단사이다.

**(4).** 같은 논법에서 [[yoneda-lemma|요네다 보조정리]]의 (1)–(2) 대신 그 (4)를 쓴다. (i): (4)의 (i)에 의해 $\tilde{u} : H^A \to I \circ X$는 자연 변환이고, 그 $B$에서의 성분의 셋째 성분은 $f \in \mathscr{A}(A, B)$를 $X(f)(u)$로 보내는 함수이다. 나머지는 (1)과 같고, 요네다 보조정리의 (1)의 (i), (ii) 대신 그 (4)의 (i), (ii)를 쓴다.

(ii): 보편성에서 $X(f)(u) = u'$인 $f \in \mathscr{A}(A, A')$과 $X(g)(u') = u$인 $g \in \mathscr{A}(A', A)$이 하나씩 있다. (F2)에 의해 $X(g \circ f)(u) = X(g)(X(f)(u)) = u$이고 (F3)에 의해 $X(1_A)(u) = u$이므로 보편성에 의해 $g \circ f = 1_A$이고, 같은 방법으로 $f \circ g = 1_{A'}$이다. 거꾸로 $f \in \mathscr{A}(A, A')$이 동형사상이고 $u' = X(f)(u)$이면, $h \in \mathscr{A}(A', B)$에서 $X(h)(u') = X(h \circ f)(u)$이다. $x \in X(B)$에 대하여 $X(k)(u) = x$인 $k \in \mathscr{A}(A, B)$로 $h = k \circ f^{-1}$을 두면 $X(h)(u') = x$이고, $X(h \circ f)(u) = X(h' \circ f)(u)$이면 보편성에 의해 $h \circ f = h' \circ f$이므로 [[isomorphism-in-a-category|범주의 동형사상]]의 (6)의 (ii)에 의해 $h = h'$이다.

(iii): $u = \alpha_A(1_A)$, $u' = \alpha'_{A'}(1_{A'})$으로 두면 $f \in \mathscr{A}(A, A')$에서 [[yoneda-lemma|요네다 보조정리]]의 (4)의 (iv)에 의해 $(\alpha \circ H^f)_{A'}(1_{A'}) = X(f)(u)$이고, 같은 (4)의 (iii)에 의해 $\alpha' = \alpha \circ H^f$인 것은 정확히 $u' = X(f)(u)$일 때이다. 나머지는 (3)과 같고, $f$가 동형사상일 때 $(A', \alpha \circ H^f)$가 표현이라는 것은 [[representable-functor|표현가능 함자]]의 (4)를 $g = f$에 쓴 것이다.
:::

## 예시와 반례

:::example[정수의 덧셈군에서 망각 함자의 보편 원소는 1 과 −1 이다]
$\mathbb{Z} \subseteq \mathfrak{U}$이고 $U : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$가 [[examples-of-functors|함자의 예]]의 (2)의 망각 함자라 합시다. 군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]])는 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고, 보편 원소 $((\mathbb{Z}, +), u)$는 정확히 $u = 1$이거나 $u = -1$인 것입니다.

$u = 1$: [[examples-of-representable-functors|표현가능 함자의 예]]의 (3)의 표현 $((\mathbb{Z}, +), \alpha)$에서 $\alpha$는 사상 $((\mathbb{Z}, +), (G, \ast), \varphi)$를 $\varphi(1)$로 보내므로, $\alpha_{(\mathbb{Z}, +)}$는 항등사상을 $i_{\mathbb{Z}}(1) = 1$로 보냅니다. (4)의 (i)에 의해 $((\mathbb{Z}, +), 1)$은 보편 원소입니다.

$u = -1$: $\nu(n) = -n$인 함수 $\nu : \mathbb{Z} \to \mathbb{Z}$는 $-(m + n) = (-m) + (-n)$이므로 준동형이고, $\nu \circ \nu = i_{\mathbb{Z}}$이므로 전단사입니다. 곧 [[group-isomorphism|군 동형사상]]이고, [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (3)의 (ii)에 의해 $((\mathbb{Z}, +), (\mathbb{Z}, +), \nu)$는 동형사상입니다. (4)의 (ii)의 둘째 문장에 의해 $((\mathbb{Z}, +), \nu(1)) = ((\mathbb{Z}, +), -1)$도 보편 원소입니다.

다른 것은 없습니다: $((\mathbb{Z}, +), u)$가 보편 원소이면 (4)의 (ii)를 $((\mathbb{Z}, +), 1)$과 $((\mathbb{Z}, +), u)$에 써서, $\varphi(1) = u$인 동형사상 $((\mathbb{Z}, +), (\mathbb{Z}, +), \varphi)$가 있습니다. [[group-homomorphism|군 준동형]]의 (7)의 (iii)과 (6), [[power-in-a-group|군의 거듭제곱]]의 (6)에 의해 모든 정수 $n$에서 $\varphi(n) = n \cdot u = nu$입니다. $\varphi$는 전사이므로 $nu = 1$인 정수 $n$이 있습니다. 그러면 $n \ne 0$, $u \ne 0$이므로 $|n| \ge 1$이고, [[absolute-value|절댓값]]의 (4)에 의해 $|u| \le |n|\,|u| = |nu| = 1$입니다. $u \ne 0$인 정수이므로 $|u| = 1$이고, 같은 항목의 (1)에 의해 $u = 1$이거나 $u = -1$입니다. (1)의 (iii)의 함자 판((4)의 (i))에 의해 $U$의 표현 가운데 표현하는 대상이 $(\mathbb{Z}, +)$인 것도 정확히 둘입니다.
:::

:::counterexample[(ℤ, +) 와 원소 2 는 군의 망각 함자의 보편 원소가 아니다]
위와 같은 $U$에서 $((\mathbb{Z}, +), 2)$는 보편 원소가 아닙니다. $B = (\mathbb{Z}, +)$, $x = 1$로 두면 $\varphi(2) = 1$인 준동형 $\varphi : \mathbb{Z} \to \mathbb{Z}$가 있어야 하는데, 위와 같이 $\varphi(2) = 2\varphi(1)$입니다. 정수 $c$가 $c \le 0$이면 $2c \le 0$이고 $c \ge 1$이면 $2c \ge 2$이므로 $2c = 1$인 정수 $c$는 없습니다. 표현하는 대상이 같아도 그 대상의 모든 원소가 보편 원소를 이루지는 않습니다.
:::

## 확인 질문

:::check[(A, u) 가 반변 함자 X 의 보편 원소이면 X(f)(u) = u 인 f ∈ 𝒜(A, A) 는 무엇인가?]
$1_A$뿐입니다. $X(1_A)(u) = u$이고, 보편성을 $B = A$, $x = u$에 쓰면 그런 $f$는 정확히 하나입니다. (2)의 증명에서 $f \circ g = 1_A$를 얻은 것이 이것입니다.
:::

:::check[보편 원소의 정의에서 '정확히 하나'를 '적어도 하나'로 바꾸면 (2)가 성립하는가?]
성립하지 않습니다. $\{0, 1\} \subseteq \mathfrak{U}$이고 $X$가 $\mathbf{Set}_{\mathfrak{U}}$의 항등 함자라 합시다. 집합 $\{0\}$과 원소 $0$, 집합 $\{0, 1\}$과 원소 $0$은 둘 다 바뀐 조건을 만족합니다. 원소 $x \in B$마다 값이 모두 $x$인 상수함수가 $0$을 $x$로 보내기 때문입니다. 그러나 $\{0\}$과 $\{0, 1\}$ 사이에는 전단사가 없으므로 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 두 대상은 동형이 아닙니다. 원래의 조건에서는 $B = \{0, 1\}$, $x = 0$에서 $0$을 $0$으로 보내는 함수 $\{0, 1\} \to \{0, 1\}$이 항등함수와 값이 모두 $0$인 함수 둘이므로 $(\{0, 1\}, 0)$은 보편 원소가 아닙니다.
:::

:::check[두 보편 원소 (A, u), (A, u′) 의 대상이 같으면 u = u′ 인가?]
그렇다고 할 수 없습니다. 예시의 $((\mathbb{Z}, +), 1)$과 $((\mathbb{Z}, +), -1)$은 대상이 같고 원소가 다른 두 보편 원소입니다. (2)가 주는 동형사상은 이 경우 $\nu$가 정하는 $(\mathbb{Z}, +)$의 자기 자신으로의 동형사상입니다.
:::
