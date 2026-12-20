---
title: 자연 변환의 예
title_en: Examples of Natural Transformations
aliases: [작용과 어울리는 함수, 행렬식의 자연성, 값 매기기의 자연성, 치환과 전순서, equivariant map, naturality of the determinant, evaluation map]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 군의 작용이 주는 두 함자 사이의 자연 변환은 작용과 어울리는 함수이고, 덧셈군 ℤ 에서 군 G 로 가는 두 함자 사이에 자연 변환이 있는 것은 두 준동형의 1 에서의 값이 켤레일 때이다. 정역 위의 n × n 행렬식은 행렬의 곱셈 모노이드를 주는 함자에서 곱셈 모노이드를 주는 함자로의 자연 변환이다. 함수 집합 위의 값 매기기는 자연성 네모의 등식을 만족한다. 집합의 치환 전체를 주는 함자에서 전순서 전체를 주는 함자로의 자연 변환은, 원소가 둘인 집합이 대상으로 있으면 없다.
requires: [set, integers-modulo-n, subset, cartesian-product, power-set, function, function-composition, inverse-function, injective-surjective-bijective, number-of-functions, category, functor, natural-transformation, categories-of-structures, subcategory, small-categories-as-structures, examples-of-functors, monoid, group, group-homomorphism, group-isomorphism, group-action, group-action-examples, conjugacy-class, symmetric-group, partial-order, ring-homomorphism, integral-domain, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, invertible-matrix-over-a-domain]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, Example 1.3.4, p.29, Example 1.3.5, pp.29–30, 연습문제 1.3.28, p.39, 연습문제 1.3.30, p.39, 연습문제 1.3.31, pp.39–40. 값 매기기는 Example 1.3.14, p.32 와 그 뒤 문단, p.33
    checked: original
    note: "(1)은 출처 Example 1.3.4(p.29)의 진술이다. 출처는 G-집합 S, T 를 함자 G → Set 으로 보고 자연 변환이 'a function α : S → T such that α(g · s) = g · α(s)', 곧 'G-equivariant map' 이라 하며 이유는 '(Why?)' 로 남긴다. (2)는 출처 연습문제 1.3.30(p.39)이 묻는 것('Natural isomorphism defines an equivalence relation on the set of functors Z → G … What is this equivalence relation, in purely group-theoretic terms?')에 답하는 데 쓰는 사실이고, 출처는 답을 주지 않는다. 예시 '정수의 덧셈군에서 대칭군 S₃ 으로 가는 두 함자'는 출처 연습문제 1.3.30 과 같은 대상(ℤ 에서 군으로 가는 함자)을 G = S₃ 에서 본 것이다. 자연 동형에 관한 결론은 자연 동형 항목의 예시 '덧셈군 ℤ 에서 군으로 가는 두 함자의 자연 동형'에 둔다. (3)은 출처 Example 1.3.5(pp.29–30)를 따른 것이다. 출처는 가환환 R 마다 n × n 행렬의 곱셈 모노이드 M_n(R) 과 곱셈 모노이드 U(R) 을 두고 det_R 이 자연 변환 M_n → U : CRing → Mon 이라 하며 자연성 네모는 '(check!)' 로 남긴다. 예시 '정수 행렬을 법 5 의 잉여류로 옮긴 행렬식'은 그 자연성 네모를 환 준동형 ℤ → ℤ_5 하나에서 계산한 것이다. 이 항목은 det(AB) = det A · det B 를 정역에서 증명한 사이트의 항목을 쓰므로 정역의 범주로 좁혔고, 행렬의 집합이 𝔘 를 벗어나므로 공역을 𝔘′ 에 대한 범주로 잡았다. (4)는 출처 연습문제 1.3.28(p.39)의 두 'canonical function'(A × B^A → B, A → B^(B^A))이다. 출처는 함수를 적으라고만 하고 자연성은 묻지 않는다. (4)의 (ii)의 at_{A,B}(a)(원소 a 에서의 값 매기기)는 출처 Example 1.3.14(p.32)가 V → V** 를 정할 때 쓰는 'evaluation at v' 와 같은 발상이고, 출처 p.33 의 정준(canonical) 문단은 A × B → B × A, A × B → A 를 정준 함수의 예로 든다. (5)는 출처 연습문제 1.3.31(pp.39–40)의 (a), (b)이다. 출처의 범주는 유한집합과 전단사의 범주이고 치환의 집합을 Sym(X), 전순서의 집합을 Ord(X) 로 쓰며, (b)의 힌트는 'consider identity permutations' 이다. 이 항목의 증명도 항등 치환에서의 자연성 네모를 쓴다. 반례 '맞바꿈이 하나뿐인 집합 위의 전순서'는 출처 연습문제 1.3.31(b)와 같은 결론을 원소가 둘인 집합에서 그 힌트대로 보인 것이다. 출처 (c)는 원소 n 개인 집합에서 두 집합의 원소 수를 묻고 'Sym(X) ≅ Ord(X) for all X ∈ B, but not naturally in X ∈ B' 라고 결론짓는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 함자, 자연 변환과 그 자연성 네모 (N2)는 [[category|범주]], [[functor|함자]], [[natural-transformation|자연 변환]]의 것이다. 집합 $\mathfrak{U}$에 대한 범주 $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{CRing}_{\mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 부분범주와 충만 부분범주는 [[subcategory|부분범주]]의 것이며, 모노이드 $M$이 정하는 범주 $\mathscr{C}_M$과 모노이드 준동형 $\varphi$가 주는 함자 $F_\varphi$는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]와 [[examples-of-functors|함자의 예]]의 (5)의 것이다. 군의 작용과 $g \cdot x$는 [[group-action|군의 작용]]의 것이고, 켤레는 [[conjugacy-class|켤레류]]의 것이며, $S_X$는 [[symmetric-group|대칭군]]의 것이고, 전순서는 [[partial-order|부분순서]]의 것이다. $M_{n \times n}(D)$, 성분마다 옮긴 행렬 $\varphi(A)$, 행렬의 곱, $\det$는 [[matrix-over-a-ring|환 위의 행렬]], [[matrix-product-over-a-ring|환 위의 행렬의 곱]], [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 함수 집합 $B^A$는 [[number-of-functions|함수의 개수]]의 것이다. 이 항목에서 $\mathfrak{U}$는 집합이다.

다음이 성립한다.

1. (군의 작용) $G$가 군이고 $e$가 그 항등원이며 $X, Y \subseteq \mathfrak{U}$라 하자. $G$가 $X$와 $Y$에 작용하고, 이 두 작용이 [[examples-of-functors|함자의 예]]의 (7)로 주는 함자를 $F_X, F_Y : \mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$라 하자. 함수 $f : X \to Y$가 **작용과 어울린다**(equivariant)는 것은 정확히 모든 $g \in G$와 $x \in X$에서 $f(g \cdot x) = g \cdot f(x)$일 때이다. 이때 다음이 성립한다.
   - (i) 함수 $\alpha : \{e\} \to \operatorname{Mor}\mathbf{Set}_{\mathfrak{U}}$가 $F_X$에서 $F_Y$로의 자연 변환인 것은 정확히 작용과 어울리는 함수 $f : X \to Y$가 있어 $\alpha_e = (X, Y, f)$일 때이다.
   - (ii) 따라서 $\alpha$에 $\alpha_e = (X, Y, f)$인 $f$를 대응시키는 함수는 $\operatorname{Nat}(F_X, F_Y)$에서 작용과 어울리는 함수 $X \to Y$ 전체의 집합으로의 전단사이다.
2. (덧셈군 $\mathbb{Z}$에서 군으로 가는 함자) $(\mathbb{Z}, +)$를 [[monoid|모노이드]]의 (2)의 (i)의 모노이드로 보고, $\mathscr{C}_{\mathbb{Z}}$의 하나뿐인 대상을 $0$으로 쓴다. $G$가 군이고 $\varphi, \psi : \mathbb{Z} \to G$가 군 준동형이라 하자.
   - (i) 함수 $\alpha : \{0\} \to G$가 $F_\varphi$에서 $F_\psi$로의 자연 변환인 것은 정확히 $a = \alpha_0$이 모든 정수 $n$에서 $\psi(n) a = a \varphi(n)$을 만족할 때이고, 이것은 다시 정확히 $\psi(1) = a \varphi(1) a^{-1}$일 때이다.
   - (ii) 따라서 $F_\varphi$에서 $F_\psi$로의 자연 변환이 있는 것은 정확히 $G$에서 $\psi(1)$이 $\varphi(1)$과 켤레일 때이다.
   - (iii) 함자 $\mathscr{C}_{\mathbb{Z}} \to \mathscr{C}_G$는 모두 군 준동형 $\varphi : \mathbb{Z} \to G$에 대한 $F_\varphi$이고, 그런 $\varphi$는 하나뿐이다.
3. (행렬식) $n$이 양의 정수라 하자. $\mathbf{CRing}_{\mathfrak{U}}$의 대상 가운데 [[integral-domain|정역]]인 것만 모은 충만 부분범주를 $\mathbf{Dom}_{\mathfrak{U}}$로 쓰고, $\mathfrak{U}' = \mathfrak{U} \cup \mathscr{P}((\mathbb{Z} \times \mathbb{Z}) \times \mathfrak{U})$로 둔다. $\mathbf{Dom}_{\mathfrak{U}}$의 대상 $(D, +, \cdot)$을 $D$로 줄여 쓴다.
   - (i) 모든 $D$에서 $M_{n \times n}(D) \subseteq \mathfrak{U}'$이고, $M_{n \times n}(D)$는 행렬의 곱으로 항등원이 $I_n$인 모노이드이다. 대상 $D$를 이 모노이드로, 사상 $(D, D', \varphi)$를, $A$에서의 값이 $\varphi(A)$인 함수 $M_{n \times n}(D) \to M_{n \times n}(D')$을 셋째 자리로 갖는 세쌍으로 보내는 대응은 함자 $\mathbf{M}_n : \mathbf{Dom}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}'}$이다.
   - (ii) 대상 $D$를 곱셈 모노이드 $(D, \cdot)$로, 사상 $(D, D', \varphi)$를 $((D, \cdot), (D', \cdot), \varphi)$로 보내는 대응은 함자 $\mathbf{U} : \mathbf{Dom}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}'}$이다.
   - (iii) $D$에서의 값이 $(\mathbf{M}_n(D), \mathbf{U}(D), \det_D)$인 함수는 $\mathbf{M}_n$에서 $\mathbf{U}$로의 자연 변환이다. 여기서 $\det_D$는 $A$에서의 값이 $\det A$인 함수 $M_{n \times n}(D) \to D$이다. 자연성 네모는 모든 사상 $(D, D', \varphi)$와 $A \in M_{n \times n}(D)$에서 $\det \varphi(A) = \varphi(\det A)$라는 등식이다.
4. (함수 집합 위의 값 매기기) $A$, $B$, $B'$이 집합이라 하자. $\operatorname{eval}_{A,B} : A \times B^A \to B$를 $\operatorname{eval}_{A,B}(a, u) = u(a)$로, 함수 $h : B \to B'$에 대하여 $h_\ast : B^A \to B'^A$를 $h_\ast(u) = h \circ u$로 정한다. 또 $\operatorname{at}_{A,B} : A \to B^{(B^A)}$를, $a$에서의 값이 "$u$에서의 값이 $u(a)$인 함수 $B^A \to B$"인 함수로 정하고, 함수 $k : A \to A'$에 대하여 $k^\ast : B^{A'} \to B^A$를 $k^\ast(v) = v \circ k$로 정한다.
   - (i) 모든 $(a, u) \in A \times B^A$에서 $h(\operatorname{eval}_{A,B}(a, u)) = \operatorname{eval}_{A,B'}(a, h_\ast(u))$이다.
   - (ii) 모든 $a \in A$에서 $\operatorname{at}_{A',B}(k(a)) = \operatorname{at}_{A,B}(a) \circ k^\ast$이다.
5. (치환과 전순서) $\mathbf{Set}_{\mathfrak{U}}$의 대상을 모두 남기고 사상 가운데 $(X, Y, \sigma)$에서 $\sigma$가 [[injective-surjective-bijective|전단사]]인 것만 남긴 부분범주를 $\mathbf{Bij}_{\mathfrak{U}}$로 쓰고, $\mathfrak{V} = \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$로 둔다. $X \subseteq \mathfrak{U}$에 대하여 $\operatorname{O}(X)$는 $X$ 위의 전순서 전체의 집합이다.
   - (i) 대상 $X$를 $S_X$로, 사상 $(X, Y, \sigma)$를 $(S_X, S_Y, \sigma_\flat)$로 보내는 대응은 함자 $\mathbf{S} : \mathbf{Bij}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{V}}$이다. 여기서 $\sigma_\flat : S_X \to S_Y$는 $\sigma_\flat(\pi) = \sigma \circ \pi \circ \sigma^{-1}$인 함수이다.
   - (ii) 대상 $X$를 $\operatorname{O}(X)$로, 사상 $(X, Y, \sigma)$를 $(\operatorname{O}(X), \operatorname{O}(Y), \sigma_\sharp)$로 보내는 대응은 함자 $\mathbf{O} : \mathbf{Bij}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{V}}$이다. 여기서 $\sigma_\sharp(\le) = \{(\sigma(x), \sigma(y)) : x \le y\}$이다.
   - (iii) $\mathbf{S}$에서 $\mathbf{O}$로의 자연 변환이 있는 것은 정확히 $\mathfrak{U}$의 원소가 많아야 하나일 때이다. $\mathbf{Bij}_{\mathfrak{U}}$의 대상 가운데 유한집합만 모은 충만 부분범주에서 $\mathbf{S}$, $\mathbf{O}$를 같은 식으로 정해도 같다.
:::

:::english
Categories, functors, natural transformations and the naturality square (N2) are those of the corresponding entries; $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{CRing}_{\mathfrak{U}}$ and triples $(S, T, f)$ are those of the entry on categories of structures; $\mathscr{C}_M$ and $F_\varphi$ are those of small categories as structures and examples of functors (5). Throughout, $\mathfrak{U}$ is a set.

1. (Group actions) Let $G$ act on $X, Y \subseteq \mathfrak{U}$ and let $F_X, F_Y : \mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$ be the functors of examples of functors (7). A function $f : X \to Y$ is **equivariant** exactly when $f(g \cdot x) = g \cdot f(x)$ for all $g$, $x$. (i) A function $\alpha : \{e\} \to \operatorname{Mor}\mathbf{Set}_{\mathfrak{U}}$ is a natural transformation from $F_X$ to $F_Y$ exactly when $\alpha_e = (X, Y, f)$ for an equivariant $f : X \to Y$. (ii) Hence sending $\alpha$ to $f$ is a bijection from $\operatorname{Nat}(F_X, F_Y)$ to the set of equivariant functions $X \to Y$.
2. (Functors from the additive group $\mathbb{Z}$ to a group) Let $\varphi, \psi : \mathbb{Z} \to G$ be group homomorphisms and write $0$ for the object of $\mathscr{C}_{\mathbb{Z}}$. (i) A function $\alpha : \{0\} \to G$ is a natural transformation from $F_\varphi$ to $F_\psi$ exactly when $a = \alpha_0$ satisfies $\psi(n) a = a \varphi(n)$ for all integers $n$, which holds exactly when $\psi(1) = a \varphi(1) a^{-1}$. (ii) Hence there is a natural transformation from $F_\varphi$ to $F_\psi$ exactly when $\psi(1)$ is conjugate to $\varphi(1)$ in $G$. (iii) Every functor $\mathscr{C}_{\mathbb{Z}} \to \mathscr{C}_G$ is $F_\varphi$ for exactly one group homomorphism $\varphi : \mathbb{Z} \to G$.
3. (Determinant) Let $n$ be a positive integer, let $\mathbf{Dom}_{\mathfrak{U}}$ be the full subcategory of $\mathbf{CRing}_{\mathfrak{U}}$ on the integral domains, and put $\mathfrak{U}' = \mathfrak{U} \cup \mathscr{P}((\mathbb{Z} \times \mathbb{Z}) \times \mathfrak{U})$. (i) $M_{n \times n}(D) \subseteq \mathfrak{U}'$ is a monoid under matrix multiplication with identity $I_n$, and sending $D$ to this monoid and $(D, D', \varphi)$ to the triple whose third entry is the function with value $\varphi(A)$ at $A$ is a functor $\mathbf{M}_n : \mathbf{Dom}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}'}$. (ii) Sending $D$ to its multiplicative monoid $(D, \cdot)$ and $(D, D', \varphi)$ to $((D, \cdot), (D', \cdot), \varphi)$ is a functor $\mathbf{U} : \mathbf{Dom}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}'}$. (iii) The function with value $(\mathbf{M}_n(D), \mathbf{U}(D), \det_D)$ at $D$ is a natural transformation from $\mathbf{M}_n$ to $\mathbf{U}$, where $\det_D(A) = \det A$; its naturality squares are the equations $\det \varphi(A) = \varphi(\det A)$.
4. (Evaluation on function sets) For sets $A$, $B$, $B'$ let $\operatorname{eval}_{A,B}(a, u) = u(a)$, $h_\ast(u) = h \circ u$ for $h : B \to B'$, let $\operatorname{at}_{A,B}(a)$ be the function $B^A \to B$ with value $u(a)$ at $u$, and $k^\ast(v) = v \circ k$ for $k : A \to A'$. (i) $h(\operatorname{eval}_{A,B}(a, u)) = \operatorname{eval}_{A,B'}(a, h_\ast(u))$. (ii) $\operatorname{at}_{A',B}(k(a)) = \operatorname{at}_{A,B}(a) \circ k^\ast$.
5. (Permutations and total orders) Let $\mathbf{Bij}_{\mathfrak{U}}$ be the subcategory of $\mathbf{Set}_{\mathfrak{U}}$ with all objects and the bijections as morphisms, put $\mathfrak{V} = \mathscr{P}(\mathfrak{U} \times \mathfrak{U})$, and let $\operatorname{O}(X)$ be the set of total orders on $X$. (i) Sending $X$ to $S_X$ and $(X, Y, \sigma)$ to $(S_X, S_Y, \sigma_\flat)$ with $\sigma_\flat(\pi) = \sigma \circ \pi \circ \sigma^{-1}$ is a functor $\mathbf{S} : \mathbf{Bij}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{V}}$. (ii) Sending $X$ to $\operatorname{O}(X)$ and $(X, Y, \sigma)$ to $(\operatorname{O}(X), \operatorname{O}(Y), \sigma_\sharp)$ with $\sigma_\sharp(\le) = \{(\sigma(x), \sigma(y)) : x \le y\}$ is a functor $\mathbf{O} : \mathbf{Bij}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{V}}$. (iii) There is a natural transformation from $\mathbf{S}$ to $\mathbf{O}$ exactly when $\mathfrak{U}$ has at most one element. The same holds on the full subcategory of finite sets.
:::

## 직관

자연 변환의 조건 (N2)는 범주마다 익숙한 조건으로 바뀝니다. 대상이 하나인 범주 $\mathscr{C}_G$에서 나가는 함자는 군의 작용이고((1)), 그 사이의 자연 변환은 "작용한 뒤 옮긴 것"과 "옮긴 뒤 작용한 것"이 같은 함수입니다. 덧셈군 $\mathbb{Z}$에서 나가는 함자는 $1$을 어디로 보내는지로 정해지고((2)), 자연 변환은 그 원소를 켤레로 옮기는 원소입니다.

(3)은 교재가 "자연스럽다"는 말을 설명하려고 드는 예이고, (4)는 교재가 "정준(canonical)"이라 부르는 함수의 예입니다. 행렬식은 모든 정역에서 같은 식으로 정의되므로, 환 준동형으로 성분을 먼저 옮긴 뒤 행렬식을 구해도, 행렬식을 구한 뒤 옮겨도 같습니다. 값 매기기도 $B$를 어떻게 바꾸든 같은 식 "$u$에 $a$를 넣는다"로 정의되므로 (i)의 등식을 만족합니다.

(5)는 거꾸로, 두 함자가 주는 집합 사이에 대상마다 전단사가 있어도 그것들을 사상과 어울리게 잇는 방법이 없을 수 있다는 예입니다. 집합 $X$의 치환 가운데에는 항등 치환이라는 특별한 것이 있지만, 원소가 둘인 $X$의 두 전순서 가운데 어느 것도 다른 것보다 특별하지 않습니다. 원소가 둘인 집합의 두 원소를 맞바꾸는 전단사는 항등 치환을 그대로 두지만 모든 전순서를 다른 전순서로 옮깁니다. 자연 변환은 항등 치환을 이 맞바꿈이 움직이지 않는 전순서로 보내야 하는데, 그런 전순서는 없습니다.

:::remark[(1), (2)의 증명]
(1) $\mathscr{C}_G$의 대상은 $e$ 하나이고 사상은 $G$의 원소이다. [[examples-of-functors|함자의 예]]의 (7)에 의해 $F_X(e) = X$, $F_X(g) = (X, X, \theta(g))$이고 $\theta(g)(x) = g \cdot x$이며, $Y$ 위의 작용이 정하는 준동형을 $\theta'$이라 하면 $F_Y$도 같다. (N1)은 $\alpha_e \in \mathbf{Set}_{\mathfrak{U}}(X, Y)$, 곧 [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 어떤 함수 $f : X \to Y$에 대하여 $\alpha_e = (X, Y, f)$라는 것이다. 이때 $g \in G$에서의 자연성 네모는
$$
\begin{aligned}
&(Y, Y, \theta'(g)) \circ (X, Y, f) \\
&\quad = (X, Y, f) \circ (X, X, \theta(g)),
\end{aligned}
$$
곧 $(X, Y, \theta'(g) \circ f) = (X, Y, f \circ \theta(g))$이고, 이것은 모든 $x$에서 $g \cdot f(x) = f(g \cdot x)$라는 것이다. 따라서 (i)이 성립한다. 세쌍의 셋째 자리는 세쌍으로 정해지므로 (ii)의 대응은 함수이고, (i)에 의해 그 값은 작용과 어울리는 함수이다. 같은 값을 갖는 두 자연 변환은 $e$에서의 값이 같으므로 같고, 작용과 어울리는 $f$마다 $\alpha_e = (X, Y, f)$로 정한 $\alpha$는 (i)에 의해 자연 변환이다.

(2) [[monoid|모노이드]]의 (1)에 의해 군 준동형 $\varphi$는 모노이드 준동형이므로 $F_\varphi$는 함자 $\mathscr{C}_{\mathbb{Z}} \to \mathscr{C}_G$이다. $\mathscr{C}_G(e, e) = G$이므로 (N1)은 저절로 성립하고, 사상 $n \in \mathbb{Z}$에서의 자연성 네모는 $\mathscr{C}_G$의 합성이 $G$의 곱이므로 $\psi(n) a = a \varphi(n)$이다. 이것이 모든 $n$에서 성립하면 $n = 1$에서 $\psi(1) a = a \varphi(1)$, 곧 $\psi(1) = a \varphi(1) a^{-1}$이다. 거꾸로 $\psi(1) = a \varphi(1) a^{-1}$이라 하자. [[group-action-examples|군의 작용의 예]]의 (4)의 $c_a(x) = a x a^{-1}$은 (4)의 (iii)에 의해 [[group-isomorphism|동형사상]]이므로 준동형이고, [[group-homomorphism|군 준동형]]의 (4)에 의해 $c_a \circ \varphi$는 준동형이다. 그 $1$에서의 값은 $a \varphi(1) a^{-1} = \psi(1)$이므로, [[group-homomorphism|군 준동형]]의 (7)의 (iii)에 의해 모든 $n$에서 $c_a(\varphi(n)) = \psi(1)^n = \psi(n)$이다. 곧 $a \varphi(n) a^{-1} = \psi(n)$이고, 오른쪽에서 $a$를 곱하면 $a \varphi(n) = \psi(n) a$이다. 이로써 (i)이 성립한다. (ii)는 (i)과 [[conjugacy-class|켤레류]]의 켤레의 정의("$b = gag^{-1}$인 $g$가 있다")에서 나온다. (iii)은 [[examples-of-functors|함자의 예]]의 (5)에서 함자 $F$마다 $F = F_\varphi$인 모노이드 준동형 $\varphi$가 정확히 하나 있다는 것과 [[monoid|모노이드]]의 (1)이다.
:::

:::remark[(3)–(5)의 증명]
(3) (i) $D \subseteq \mathfrak{U}$이고 [[matrix-over-a-ring|환 위의 행렬]]에 의해 $D$ 위의 $n \times n$ 행렬은 $\{1, \dots, n\} \times \{1, \dots, n\}$에서 $D$로의 함수, 곧 $(\mathbb{Z} \times \mathbb{Z}) \times \mathfrak{U}$의 부분집합이므로 $M_{n \times n}(D) \subseteq \mathfrak{U}'$이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱]]의 (3)과 (4)에 의해 곱은 결합법칙을 만족하고 $I_n A = A = A I_n$이므로 모노이드이다. $\varphi$가 사상이면 $\varphi(1) = 1$인 환 준동형이므로, 같은 항목의 (6)에 의해 $\varphi(AB) = \varphi(A)\varphi(B)$이고 [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 (iii)에 의해 $\varphi(I_n) = I_n$이다. 따라서 $A$에서의 값이 $\varphi(A)$인 함수는 모노이드 준동형이고 그 세쌍은 $\mathbf{Mon}_{\mathfrak{U}'}$의 사상이다. (F1)은 세쌍의 꼴에서, (F2)와 (F3)은 [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 (i)의 $(\psi \circ \varphi)(A) = \psi(\varphi(A))$와 $i_D(A) = A$에서 나온다.

(ii) [[monoid|모노이드]]의 (2)의 (iv)에 의해 $(D, \cdot)$는 모노이드이고 $D \subseteq \mathfrak{U}'$이다. $\varphi(1) = 1$인 환 준동형은 곱과 $1$을 지키므로 곱셈 모노이드 사이의 모노이드 준동형이다. 대상과 사상에서 바탕 집합과 함수를 바꾸지 않으므로 (F1)–(F3)은 [[categories-of-structures|집합·군·위상공간의 범주]]의 합성과 항등사상의 꼴에서 바로 나온다.

(iii) [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (4)에 의해 $\det(AB) = \det A \cdot \det B$이고, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 $\det I_n = 1$이므로 $\det_D$는 모노이드 준동형이고, (N1)이 성립한다. 사상 $(D, D', \varphi)$에서의 자연성 네모 $\mathbf{U}(\varphi) \circ (\mathbf{M}_n(D), \mathbf{U}(D), \det_D) = (\mathbf{M}_n(D'), \mathbf{U}(D'), \det_{D'}) \circ \mathbf{M}_n(\varphi)$는 두 세쌍의 셋째 자리가 같다는 것, 곧 모든 $A$에서 $\varphi(\det A) = \det \varphi(A)$라는 것이고, 이것은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)이다.

(4) (i) 왼쪽은 $h(u(a))$이고 오른쪽은 $(h \circ u)(a) = h(u(a))$이다. (ii) 두 쪽은 모두 $B^{A'}$에서 $B$로의 함수이다. $v \in B^{A'}$에서 왼쪽의 값은 $v(k(a))$이고, 오른쪽의 값은 $\operatorname{at}_{A,B}(a)(v \circ k) = (v \circ k)(a) = v(k(a))$이다.

(5) (i) $S_X \subseteq \mathscr{P}(X \times X) \subseteq \mathfrak{V}$이다. $\sigma$가 전단사이고 $\pi \in S_X$이면 $\sigma_\flat(\pi) = \sigma \circ \pi \circ \sigma^{-1}$은 전단사의 합성이므로 $S_Y$의 원소이다. $(i_X)_\flat(\pi) = \pi$이고, $\tau : Y \to Z$도 전단사이면 $(\tau \circ \sigma)^{-1} = \sigma^{-1} \circ \tau^{-1}$이므로 $(\tau \circ \sigma)_\flat(\pi) = \tau \circ (\sigma \circ \pi \circ \sigma^{-1}) \circ \tau^{-1} = \tau_\flat(\sigma_\flat(\pi))$이다. 따라서 $\mathbf{S}$는 항등사상과 합성을 지킨다.

(ii) 전순서는 $X \times X$의 부분집합이므로 $\operatorname{O}(X) \subseteq \mathscr{P}(X \times X) \subseteq \mathfrak{V}$이다. $\le$가 $X$ 위의 전순서이고 $\le' = \sigma_\sharp(\le)$라 하자. $y, y' \in Y$이면 $\sigma$가 전단사이므로 $y = \sigma(x)$, $y' = \sigma(x')$인 $x, x'$이 하나씩 있고, $\sigma$가 단사이므로 $y \le' y'$인 것은 정확히 $x \le x'$일 때이다. 따라서 $\le'$의 반사성, 반대칭성, 추이성, 두 원소의 비교 가능성은 $\le$의 것에서 나오고, $\le'$은 $Y$ 위의 전순서이다. $(i_X)_\sharp(\le) = \le$이고 $(\tau \circ \sigma)_\sharp(\le) = \tau_\sharp(\sigma_\sharp(\le))$이다.

(iii) 먼저 $\mathfrak{U}$에 서로 다른 두 원소 $p$, $q$가 있다고 하고, $\alpha$가 $\mathbf{S}$에서 $\mathbf{O}$로의 자연 변환이라 하여 모순을 끌어내자. $X = \{p, q\}$로 두고, $\tau : X \to X$를 $\tau(p) = q$, $\tau(q) = p$인 전단사라 하자. (N1)에 의해 $\alpha_X = (S_X, \operatorname{O}(X), r)$인 함수 $r : S_X \to \operatorname{O}(X)$가 있다. $\le \;= r(i_X)$로 두자. 사상 $(X, X, \tau)$에서의 자연성 네모는 모든 $\pi \in S_X$에서 $\tau_\sharp(r(\pi)) = r(\tau_\flat(\pi))$라는 것이고, $\tau^{-1} = \tau$이므로 $\tau \circ i_X \circ \tau^{-1} = i_X$이다. 따라서
$$
\begin{aligned}
\le \;&= r(i_X) = r(\tau_\flat(i_X)) \\
&= \tau_\sharp(r(i_X)) = \tau_\sharp(\le)
\end{aligned}
$$
를 얻는다. $\le$는 전순서이므로 $p \le q$이거나 $q \le p$이다. $p \le q$이면 $(\tau(p), \tau(q)) = (q, p) \in \tau_\sharp(\le) = \;\le$이므로 $q \le p$이고, 반대칭성에 의해 $p = q$가 되어 모순이다. $q \le p$이어도 같다. 거꾸로 $\mathfrak{U}$의 원소가 많아야 하나이면 $\mathfrak{U}$의 부분집합은 $\emptyset$과, $\mathfrak{U} = \{u\}$일 때 $\{u\}$뿐이다. 이 집합 $X$마다 $X$에서 $X$로의 함수는 하나뿐이므로 $\mathbf{Bij}_{\mathfrak{U}}$의 사상은 항등사상뿐이고, $S_X$는 원소가 하나이다([[symmetric-group|대칭군]]의 (2)). 또 $X \times X$의 부분집합 가운데 $X$ 위의 전순서는 $X \times X$ 자신뿐이므로 $\operatorname{O}(X) = \{X \times X\}$이다. 따라서 함수 $S_X \to \operatorname{O}(X)$가 하나 있고, 그것을 셋째 자리로 갖는 세쌍을 $X$에서의 값으로 하는 함수는 (N1)을 만족하므로 [[natural-transformation|자연 변환]]의 (5)에 의해 자연 변환이다. 유한집합의 충만 부분범주에서도 위의 $X = \{p, q\}$는 유한집합이고 원소가 많아야 하나인 경우의 대상도 같으므로 같은 증명이 통한다.
:::

## 예시와 반례

:::example[정수의 덧셈군에서 대칭군 S₃ 으로 가는 두 함자]
$G = S_{\{1, 2, 3\}}$이고, $\varphi(1)$은 $1$과 $2$를 맞바꾸는 치환, $\psi(1)$은 $2$와 $3$을 맞바꾸는 치환이 되는 준동형 $\varphi, \psi : \mathbb{Z} \to G$를 생각합니다([[group-homomorphism|군 준동형]]의 (7)의 (ii)). $a$를 $a(1) = 2$, $a(2) = 3$, $a(3) = 1$인 치환으로 두면 $a \varphi(1) a^{-1}$은 $a(1) = 2$와 $a(2) = 3$을 맞바꾸고 $a(3) = 1$을 고정하므로 $\psi(1)$입니다. 따라서 (2)에 의해 $\alpha_0 = a$인 $\alpha$는 $F_\varphi$에서 $F_\psi$로의 자연 변환입니다. 반면 $\varphi'(1)$이 $e$인 준동형 $\varphi'$과 $\psi$ 사이에는, $a e a^{-1} = e \ne \psi(1)$이 모든 $a$에서 성립하므로 $F_{\varphi'}$에서 $F_\psi$로의 자연 변환이 없습니다.
:::

:::example[정수 행렬을 법 5 의 잉여류로 옮긴 행렬식]
[[integral-domain|정역]]의 (2)와 (3)의 (ii)에 의해 $\mathbb{Z}$와 $\mathbb{Z}_5$는 정역이고, [[ring-homomorphism|환 준동형]]의 (7)의 (i)에 의해 정수 $k$를 잉여류 $[k]$로 보내는 함수는 환 준동형이며 $1$을 $[1]$로 보냅니다. 두 환의 원소가 $\mathfrak{U}$에 들도록 $\mathfrak{U}$를 잡으면 이 준동형은 $\mathbf{Dom}_{\mathfrak{U}}$의 사상입니다. $A$를 첫째 행이 $(3, 4)$, 둘째 행이 $(2, 7)$인 정수 행렬이라 하면 $\det A = 21 - 8 = 13$이고 $[13] = [3]$입니다. 한편 성분마다 옮긴 행렬은 첫째 행이 $([3], [4])$, 둘째 행이 $([2], [2])$이고 그 행렬식은 $[6] - [8] = [-2] = [3]$입니다. 두 값이 같다는 것이 (3)의 (iii)의 자연성 네모입니다.
:::

:::counterexample[맞바꿈이 하나뿐인 집합 위의 전순서]
$X = \{p, q\}$에서 $p \ne q$이면 $X$ 위의 전순서는 $\{(p, p), (q, q), (p, q)\}$와 $\{(p, p), (q, q), (q, p)\}$ 둘이고, 두 원소를 맞바꾸는 전단사 $\tau$의 $\tau_\sharp$는 이 둘을 서로 바꿉니다. $S_X$도 원소가 둘이므로 $S_X$에서 $\operatorname{O}(X)$로의 전단사는 있습니다. 그러나 (5)의 (iii)의 증명대로, $\tau$를 쓴 자연성 네모가 항등 치환의 상을 $\tau_\sharp$의 고정점이 되게 강제하는데 고정점이 없으므로, $X$가 대상인 범주에서는 이 함수들을 성분으로 하는 자연 변환이 없습니다.
:::

## 확인 질문

:::check[군 G 가 공집합에 작용할 때, (1)에서 X = ∅ 이면 Nat(F_X, F_Y) 의 원소는 몇 개인가?]
하나입니다. 공집합에서 $Y$로의 함수는 빈 함수 하나뿐이고, 작용과 어울린다는 조건은 $x \in \emptyset$에 대한 것이므로 저절로 성립합니다. (1)의 (ii)에 의해 $\operatorname{Nat}(F_\emptyset, F_Y)$는 원소가 하나입니다.
:::

:::check[G 가 아벨군이면 (2)에서 F_φ 에서 F_ψ 로의 자연 변환이 있는 것은 언제인가?]
정확히 $\varphi = \psi$일 때입니다. 아벨군에서는 $a \varphi(1) a^{-1} = \varphi(1)$이므로 (2)의 (i)의 조건은 $\psi(1) = \varphi(1)$이고, [[group-homomorphism|군 준동형]]의 (7)의 (iii)에 의해 이것은 $\psi = \varphi$와 같습니다. 이때는 $G$의 모든 원소 $a$가 성분이 됩니다.
:::

:::check[(5)의 (iii)에서 𝔘 가 공집합이면 S 에서 O 로의 자연 변환은 무엇인가?]
$\mathbf{Bij}_{\emptyset}$의 대상은 $\emptyset$ 하나이고 사상은 그 항등사상뿐입니다. $S_\emptyset = \{\emptyset\}$이고 $\operatorname{O}(\emptyset) = \{\emptyset\}$이므로, 자연 변환은 $\emptyset$에서의 값이 $(\{\emptyset\}, \{\emptyset\}, \{(\emptyset, \emptyset)\})$인 함수 하나뿐입니다.
:::
