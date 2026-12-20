---
title: 보편 화살로 수반 만들기
title_en: Adjunctions from Universal Arrows
aliases: [보편 화살의 증인, 단위로 정해지는 수반, 왼쪽 수반 함자의 존재 판정, adjunction via initial objects, universal arrows and adjunctions]
kind: theorem
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 수반의 단위의 성분은 보편 화살이고, 거꾸로 자연 변환 η 의 성분이 모두 보편 화살이면 단위가 η 인 수반이 정확히 하나 있다. 함자 G 에 대해 대상마다 보편 화살을 하나씩 정해 주는 두 함수, 곧 보편 화살의 증인이 주어지면 왼쪽 수반 함자와 수반이 하나씩 정해진다. G 가 왼쪽 수반 함자를 갖는 것은 정확히 그런 증인이 있을 때이고, 보편 화살을 모은 집합족에 선택함수가 있으면 대상마다 보편 화살이 있다는 것만으로 충분하다. 쌍대로 쌍대단위와 오른쪽 수반 함자에 대해서도 같다.
requires: [function, cartesian-product, injective-surjective-bijective, category, functor, natural-transformation, adjunction, unit-counit-and-triangle-identities, comma-category, choice-function, family-of-sets, initial-and-terminal-objects, preorder, small-categories-as-structures, examples-of-functors]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 2.3절 Adjunctions via initial objects, Lemma 2.3.5, pp.60–61 (bct.txt:2856–2875), Theorem 2.3.6, pp.61–63 (bct.txt:2879–2973), Corollary 2.3.7, p.63 (bct.txt:2979–2995), 연습문제 2.3.9, p.63 (bct.txt:3006–3007). Example 2.3.3, p.60 (bct.txt:2820–2821). 2.1절 Definition and examples, Example 2.1.9, p.49 (bct.txt:2319–2325). 2.2절 Adjunctions via units and counits, Example 2.2.7, p.54 (bct.txt:2555–2567). 4.3절 Example 4.3.5, p.101 (bct.txt:4620–4634). 6.3절 Interactions between adjoint functors and limits, Proposition 6.3.7, p.160 (bct.txt:7364–7381)
    checked: original
    note: "(1)은 출처 Lemma 2.3.5(pp.60–61)이고, 출처의 증명은 (A ⇒ G) 의 대상 (B, f) 로 가는 사상 q 가 f 의 가로줄과 같다는 것을 보인다. 이 항목의 (1)은 그 q 가 φ⁻¹(f) 라는 것까지 진술한다. (2)는 출처 Theorem 2.3.6(pp.61–63)이다. 출처는 '(a) adjunctions between F and G … (b) natural transformations η : 1 → GF such that η_A : A → GF(A) is initial in (A ⇒ G) for every A' 사이의 일대일 대응으로 진술하고, 증명에서 시작 대상의 성질로 ε 를 만든 뒤 삼각 항등식을 확인해 Theorem 2.2.5 를 쓴다. 이 항목의 (2)의 증명은 ε 를 만들지 않고, φ_{A,B}(g) = G(g) ∘ η_A 가 전단사라는 것이 바로 보편 화살의 정의라는 것과 η 의 자연성으로 전단사 조건과 두 자연성을 확인한다. 출처 Example 4.3.5(p.101)는 표현가능 함자의 말로 같은 사실을 다시 적고 'an alternative proof of Theorem 2.3.6' 을 얻는다고 한다. (3), (4)는 출처 Corollary 2.3.7(p.63)이다. 출처는 'let us choose for each A ∈ A an initial object of (A ⇒ G) and call it (F(A), η_A)' 로 고른 뒤 F(f) 를 G(F(f)) ∘ η_A = η_{A′} ∘ f 인 하나뿐인 사상으로 정하고 'It is easily checked that F is a functor' 라 한다. 이 항목은 그 고르기를 하지 않고 고른 결과인 두 함수 (F₀, η) 를 '보편 화살의 증인'으로 가정에 두어 (3)으로 진술했고, 함자임의 확인을 적었다. 고를 집합족에 선택함수가 있다는 가정에서 출처의 진술을 얻는 것이 (5)이다. (6)은 출처 연습문제 2.3.9(p.63) 'State the dual of Corollary 2.3.7' 의 답을 Theorem 2.3.6 의 쌍대와 함께 진술한 것이다. 예시 '두 배 하는 함자의 왼쪽 수반 함자'와 반례 '정수의 순서에서 값이 0 뿐인 함자'는 출처 Proposition 6.3.7(p.160)의 증명(Corollary 2.3.7 을 써서 순서집합 {B ∈ B | A ≤ G(B)} 의 가장 작은 원소로 왼쪽 수반을 찾는 것)과 같은 발상이고, 예시에서 (3)의 (ii)의 수반을 순서의 말로 옮긴 문장은 출처 Example 2.2.7(p.54)이 순서집합 사이의 수반을 'f(a) ≤ b' 와 'a ≤ g(b)' 가 같다는 조건 (2.6)으로 적은 것의 꼴이다. 예시 '항등 함자의 왼쪽 수반 함자'가 쓰는 쉼표 범주 (A ↓ 1_𝒜) 는 출처 Example 2.3.3(p.60)의 coslice A/A ≅ (A ⇒ 1_A) 와 같은 범주이다. 예시 '시작 대상을 고르는 함자'는 출처 Example 2.1.9(p.49)의 수반을 보편 화살로 다시 본 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, (C1)–(C4)는 [[category|범주]]의 것이고, 함자와 (F1)–(F3)은 [[functor|함자]]의 것이며, 자연 변환은 [[natural-transformation|자연 변환]]의 것이다. 수반, 전단사 조건과 두 자연성, $\varphi_{A,B}^{-1}$, $F \dashv G$, 왼쪽·오른쪽 수반 함자는 [[adjunction|수반 함자]]의 것이고, 단위와 쌍대단위는 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이다. $(A \downarrow G)$와 보편 화살은 [[comma-category|쉼표 범주]]의 것이다. 집합족과 그 선택함수, 선택 공리는 [[family-of-sets|집합족]]과 [[choice-function|선택함수]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$는 범주이다.

**보편 화살의 증인.** $G : \mathscr{B} \to \mathscr{A}$가 함자라 하자. 함수 $F_0 : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$와 $\eta : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$의 순서쌍 $(F_0, \eta)$가 $G$의 **보편 화살의 증인**인 것은 정확히 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\eta_A \in \mathscr{A}(A, G(F_0(A)))$이고 $(F_0(A), \eta_A)$가 $A$에서 $G$로의 보편 화살일 때이다.

쌍대로, $F : \mathscr{A} \to \mathscr{B}$가 함자일 때 함수 $G_0 : \operatorname{Ob}\mathscr{B} \to \operatorname{Ob}\mathscr{A}$와 $\varepsilon : \operatorname{Ob}\mathscr{B} \to \operatorname{Mor}\mathscr{B}$의 순서쌍 $(G_0, \varepsilon)$이 $F$의 **쌍대 보편 화살의 증인**인 것은 정확히 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $\varepsilon_B \in \mathscr{B}(F(G_0(B)), B)$이고 $(G_0(B), \varepsilon_B)$가 $F$에서 $B$로의 보편 화살일 때이다.

다음이 성립한다. (1)–(5)에서 $G : \mathscr{B} \to \mathscr{A}$는 함자이다.

1. (단위는 보편 화살) $F : \mathscr{A} \to \mathscr{B}$가 함자이고 $\varphi$가 $F$와 $G$ 사이의 수반이며 $\eta$가 그 단위라 하자. 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $(F(A), \eta_A)$는 $A$에서 $G$로의 보편 화살이고, $f \in \mathscr{A}(A, G(B))$에 대하여 $G(q) \circ \eta_A = f$인 하나뿐인 $q$는 $\varphi_{A,B}^{-1}(f)$이다. 따라서 $(F_{\mathrm{Ob}}, \eta)$는 $G$의 보편 화살의 증인이다.
2. (단위로 정해지는 수반) $F : \mathscr{A} \to \mathscr{B}$가 함자이고 $\eta$가 $1_{\mathscr{A}}$에서 $G \circ F$로의 자연 변환이라 하자. 단위가 $\eta$인 $F$와 $G$ 사이의 수반이 있는 것은 정확히 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $(F(A), \eta_A)$가 $A$에서 $G$로의 보편 화살일 때이다. 이때 그런 수반은 정확히 하나이고, 그것은 $\varphi_{A,B}(g) = G(g) \circ \eta_A$로 정한 $\varphi$이다.
3. (증인에서 왼쪽 수반 함자로) $(F_0, \eta)$가 $G$의 보편 화살의 증인이라 하자.
   - (i) $p \in \mathscr{A}(A, A')$마다 $G(q) \circ \eta_A = \eta_{A'} \circ p$인 $q \in \mathscr{B}(F_0(A), F_0(A'))$이 정확히 하나 있다. 그것을 $p$에서의 값으로 하는 함수를 $F_{\mathrm{Mor}}$로 쓰면 $F = (F_0, F_{\mathrm{Mor}})$는 함자 $\mathscr{A} \to \mathscr{B}$이고 $\eta$는 $1_{\mathscr{A}}$에서 $G \circ F$로의 자연 변환이다. $F_{\mathrm{Mor}}$은 $(F_0, F_{\mathrm{Mor}})$가 함자이고 $\eta$가 $1_{\mathscr{A}}$에서 $G \circ (F_0, F_{\mathrm{Mor}})$로의 자연 변환이 되는 하나뿐인 함수이다.
   - (ii) 단위가 $\eta$인 $F$와 $G$ 사이의 수반이 정확히 하나 있다. 따라서 $F \dashv G$이다.
4. (판정) $G$가 왼쪽 수반 함자를 갖는 것은 정확히 $G$의 보편 화살의 증인이 있을 때이다.
5. (선택함수가 있을 때) $A \in \operatorname{Ob}\mathscr{A}$마다 $A$에서 $G$로의 보편 화살 $(B, u) \in \operatorname{Ob}\mathscr{B} \times \operatorname{Mor}\mathscr{A}$ 전체의 집합을 $W_A$로 두고 $\mathcal{W} = \{W_A : A \in \operatorname{Ob}\mathscr{A}\}$로 두자. 모든 $A$에서 $W_A \ne \emptyset$이고 $\mathcal{W}$의 선택함수 $c$가 있으면, $c(W_A)$의 첫째 성분을 $F_0(A)$로, 둘째 성분을 $\eta_A$로 하는 $(F_0, \eta)$는 $G$의 보편 화살의 증인이고, 따라서 $G$는 왼쪽 수반 함자를 갖는다. 특히 모든 $A$에서 $W_A \ne \emptyset$이고 $\operatorname{Ob}\mathscr{B} \times \operatorname{Mor}\mathscr{A}$에 선택함수가 있으면 그렇다. 따라서 선택 공리가 성립하면, 모든 범주 사이의 모든 함자 $G$에 대하여 "$G$가 왼쪽 수반 함자를 갖는다"와 "모든 대상 $A$에서 $A$에서 $G$로의 보편 화살이 있다"는 같다.
6. (쌍대: 쌍대단위와 오른쪽 수반 함자) $F : \mathscr{A} \to \mathscr{B}$가 함자라 하자.
   - (i) $G : \mathscr{B} \to \mathscr{A}$가 함자이고 $\varphi$가 $F$와 $G$ 사이의 수반이며 $\varepsilon$이 그 쌍대단위이면, 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $(G(B), \varepsilon_B)$는 $F$에서 $B$로의 보편 화살이고, $g \in \mathscr{B}(F(A), B)$에 대하여 $\varepsilon_B \circ F(p) = g$인 하나뿐인 $p$는 $\varphi_{A,B}(g)$이다.
   - (ii) $(G_0, \varepsilon)$이 $F$의 쌍대 보편 화살의 증인이면, $g \in \mathscr{B}(B, B')$마다 $\varepsilon_{B'} \circ F(p) = g \circ \varepsilon_B$인 $p \in \mathscr{A}(G_0(B), G_0(B'))$이 정확히 하나 있다. 그것을 $g$에서의 값으로 하는 함수를 $G_{\mathrm{Mor}}$으로 쓰면 $G = (G_0, G_{\mathrm{Mor}})$는 함자 $\mathscr{B} \to \mathscr{A}$이고 $\varepsilon$은 $F \circ G$에서 $1_{\mathscr{B}}$로의 자연 변환이며, $G_{\mathrm{Mor}}$은 이 두 성질을 갖는 하나뿐인 함수이다. 쌍대단위가 $\varepsilon$인 $F$와 $G$ 사이의 수반은 정확히 하나이고, 그 $\varphi$는 $\varphi_{A,B}^{-1}(f) = \varepsilon_B \circ F(f)$로 정해진다.
   - (iii) $F$가 오른쪽 수반 함자를 갖는 것은 정확히 $F$의 쌍대 보편 화살의 증인이 있을 때이다.
:::

:::english
Let $G : \mathscr{B} \to \mathscr{A}$ be a functor. A **witness of universal arrows** for $G$ is a pair of functions $(F_0, \eta)$, $F_0 : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$, $\eta : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$, such that each $(F_0(A), \eta_A)$ is a universal arrow from $A$ to $G$. Dually for a functor $F$ and universal arrows from $F$ to each $B$.

1. If $\varphi$ is an adjunction between $F$ and $G$ with unit $\eta$, each $(F(A), \eta_A)$ is a universal arrow from $A$ to $G$, the factorization of $f$ being $\varphi^{-1}(f)$.
2. For a natural transformation $\eta : 1_{\mathscr{A}} \to G \circ F$, there is an adjunction with unit $\eta$ if and only if every $(F(A), \eta_A)$ is universal; it is then unique, given by $\varphi(g) = G(g) \circ \eta_A$.
3. A witness $(F_0, \eta)$ extends uniquely to a functor $F$ making $\eta$ natural, and there is exactly one adjunction between $F$ and $G$ with unit $\eta$.
4. $G$ has a left adjoint if and only if it has a witness of universal arrows.
5. If every $A$ has a universal arrow to $G$ and the family of sets of universal arrows has a choice function, then $G$ has a left adjoint; under the axiom of choice, $G$ has a left adjoint if and only if every $A$ has a universal arrow to $G$.
6. Dually, counit components are universal arrows from $F$; a dual witness extends uniquely to a right adjoint with a unique adjunction having the given counit; and $F$ has a right adjoint if and only if a dual witness exists.
:::

## 직관

[[adjunction|수반 함자]]는 두 사상 집합 $\mathscr{B}(F(A), B)$와 $\mathscr{A}(A, G(B))$ 사이의 전단사의 족입니다. 그 전단사가 $g$를 $G(g) \circ \eta_A$로 보낸다는 것([[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2))을 "$A$에서 $G(B)$로의 모든 사상이 $\eta_A$를 거쳐 정확히 한 가지 방법으로 나온다"로 읽으면, 이것이 곧 $(F(A), \eta_A)$가 보편 화살이라는 말입니다. 그래서 (1)과 (2)는 같은 사실의 두 방향입니다. (2)의 증명에서 전단사 조건은 보편 화살의 정의 그 자체이고, 나머지 두 식은 함자의 성질과 $\eta$의 자연성에서 나옵니다.

(3)은 함자 $F$가 처음부터 주어지지 않아도 된다는 것입니다. 대상마다 보편 화살 $(F_0(A), \eta_A)$만 있으면, 사상 $p : A \to A'$은 $\eta_{A'} \circ p$를 $\eta_A$를 거쳐 나타내는 하나뿐인 사상으로 옮기면 되고, 그렇게 정한 $F$가 함자라는 것도 "하나뿐"에서 나옵니다. 출처는 대상마다 보편 화살을 "고른다"고 쓰는데, 이 항목은 고른 결과 $(F_0, \eta)$를 가정에 둡니다. 대상마다 보편 화살이 있다는 것만으로 그런 함수를 얻으려면 고를 집합족의 선택함수가 필요하고, 그것이 (5)입니다.

:::remark[보편 화살이 있는 것과 증인이 있는 것]
(4)의 "증인이 있다"는 "모든 대상 $A$에서 $A$에서 $G$로의 보편 화살이 있다"보다 강할 수 있는 말입니다. 앞의 것은 그 보편 화살들을 한꺼번에 정해 주는 함수가 있다는 것이기 때문입니다. 두 말이 같다는 것은 (5)의 가정 아래에서만 진술했습니다. $\operatorname{Ob}\mathscr{B} \times \operatorname{Mor}\mathscr{A}$가 [[choice-function|선택함수]]의 (4)에 의해 선택함수를 갖는 집합(예를 들어 유한집합)이면 (5)의 가정이 채워집니다.
:::

## 증명

:::idea
(1)은 단위로 쓴 수반의 식 $\varphi_{A,B}(g) = G(g) \circ \eta_A$에서 "$G(q) \circ \eta_A = f$인 $q$"가 정확히 $\varphi_{A,B}(q) = f$인 $q$라는 것입니다. (2)는 거꾸로 그 식으로 $\varphi$를 정의하고 전단사 조건과 두 자연성을 확인합니다. (3)은 $F$의 사상 부분을 보편성의 "하나뿐"으로 정의하고, 함자의 공리도 "하나뿐"으로 보입니다. (6)은 같은 논법을 사상의 방향을 바꿔 합니다.
:::

:::proof
**(1)** $\varphi$가 수반이므로 $\varphi_{A,B}$는 전단사이고, [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2)에 의해 모든 $q \in \mathscr{B}(F(A), B)$에서 $\varphi_{A,B}(q) = G(q) \circ \eta_A$이다. 따라서 $f \in \mathscr{A}(A, G(B))$에 대하여 $G(q) \circ \eta_A = f$인 것은 정확히 $\varphi_{A,B}(q) = f$, 곧 $q = \varphi_{A,B}^{-1}(f)$일 때이다. 그런 $q$가 정확히 하나이므로 $(F(A), \eta_A)$는 보편 화살이다. $\eta_A \in \mathscr{A}(A, G(F(A)))$이므로 $(F_{\mathrm{Ob}}, \eta)$는 증인이다.

**(2)** 수반이 있으면 (1)에 의해 성분이 보편 화살이다. 거꾸로 모든 $(F(A), \eta_A)$가 보편 화살이라 하고, $g \in \mathscr{B}(F(A), B)$에 대하여 $\varphi_{A,B}(g) = G(g) \circ \eta_A$로 두자. (F1)에 의해 $G(g) \in \mathscr{A}(G(F(A)), G(B))$이므로 $\varphi_{A,B}(g) \in \mathscr{A}(A, G(B))$이다.

전단사 조건: $f \in \mathscr{A}(A, G(B))$이면 $(F(A), \eta_A)$가 보편 화살이므로 $\varphi_{A,B}(g) = G(g) \circ \eta_A = f$인 $g \in \mathscr{B}(F(A), B)$가 정확히 하나 있다. 이것은 $\varphi_{A,B}$가 전단사라는 말이다.

$B$에 대한 자연성: $q \in \mathscr{B}(B, B')$이면 (F2)에 의해 $\varphi_{A,B'}(q \circ g) = G(q) \circ G(g) \circ \eta_A = G(q) \circ \varphi_{A,B}(g)$이다.

$A$에 대한 자연성: $p \in \mathscr{A}(A', A)$이면 (F2)와 $\eta$의 자연성 $G(F(p)) \circ \eta_{A'} = \eta_A \circ p$에 의해
$$
\begin{aligned}
&\varphi_{A',B}(g \circ F(p)) \\
&\quad = G(g) \circ G(F(p)) \circ \eta_{A'} \\
&\quad = G(g) \circ \eta_A \circ p \\
&\quad = \varphi_{A,B}(g) \circ p
\end{aligned}
$$
이다. 따라서 $\varphi$는 수반이다. 그 단위의 $A$ 성분은 (F3)에 의해 $\varphi_{A,F(A)}(1_{F(A)}) = G(1_{F(A)}) \circ \eta_A = \eta_A$이다. 단위가 $\eta$인 수반이 이것 하나뿐이라는 것은 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (5)이다.

**(3)** (i) $\eta_{A'} \circ p \in \mathscr{A}(A, G(F_0(A')))$이고 $(F_0(A), \eta_A)$가 보편 화살이므로 $q$는 정확히 하나이다. (F1)은 $F_{\mathrm{Mor}}(p) \in \mathscr{B}(F_0(A), F_0(A'))$이라는 것이다. (F3): $q = 1_{F_0(A)}$이면 (F3)에 의해 $G(q) \circ \eta_A = \eta_A = \eta_A \circ 1_A$이므로, 하나뿐이라는 것에서 $F_{\mathrm{Mor}}(1_A) = 1_{F_0(A)}$이다. (F2): $p \in \mathscr{A}(A, A')$, $p' \in \mathscr{A}(A', A'')$이고 $q = F_{\mathrm{Mor}}(p)$, $q' = F_{\mathrm{Mor}}(p')$이면
$$
\begin{aligned}
G(q' \circ q) \circ \eta_A &= G(q') \circ \eta_{A'} \circ p \\
&= \eta_{A''} \circ p' \circ p
\end{aligned}
$$
이므로, 하나뿐이라는 것에서 $F_{\mathrm{Mor}}(p' \circ p) = q' \circ q$이다. 따라서 $F$는 함자이다. $\eta$의 $p$에서의 자연성 $G(F(p)) \circ \eta_A = \eta_{A'} \circ p$는 $F_{\mathrm{Mor}}(p)$의 정의이다. 거꾸로 $F'_{\mathrm{Mor}}$이 $(F_0, F'_{\mathrm{Mor}})$을 함자로, $\eta$를 자연 변환으로 만들면, 자연성에 의해 $F'_{\mathrm{Mor}}(p)$도 $G(q) \circ \eta_A = \eta_{A'} \circ p$를 만족하므로 $F'_{\mathrm{Mor}}(p) = F_{\mathrm{Mor}}(p)$이다.

(ii) (i)의 $F$와 $\eta$에 (2)를 쓰면 된다. $F_{\mathrm{Ob}} = F_0$이므로 $(F(A), \eta_A) = (F_0(A), \eta_A)$는 보편 화살이다.

**(4)** $F \dashv G$이면 (1)에 의해 증인이 있다. 증인이 있으면 (3)의 (ii)에 의해 $G$는 왼쪽 수반 함자를 갖는다.

**(5)** $W_A$는 $\operatorname{Ob}\mathscr{B} \times \operatorname{Mor}\mathscr{A}$의 부분집합이므로 $\mathcal{W}$는 $\operatorname{Ob}\mathscr{B} \times \operatorname{Mor}\mathscr{A}$의 집합족이고, 가정에 의해 $\emptyset \notin \mathcal{W}$이다. $c(W_A) \in W_A$이므로 $c(W_A) = (F_0(A), \eta_A)$는 $A$에서 $G$로의 보편 화살이고, 보편 화살의 정의에 의해 $\eta_A \in \mathscr{A}(A, G(F_0(A)))$이다. 따라서 $(F_0, \eta)$는 증인이고 (4)에 의해 $G$는 왼쪽 수반 함자를 갖는다. $\operatorname{Ob}\mathscr{B} \times \operatorname{Mor}\mathscr{A}$에 선택함수가 있으면 [[choice-function|선택함수]]의 (2)에 의해 $\mathcal{W}$에도 선택함수가 있다. 선택 공리가 성립하면 모든 집합에 선택함수가 있으므로 앞 문장에 의해 "모든 대상에서 보편 화살이 있다"이면 왼쪽 수반 함자가 있고, 거꾸로 왼쪽 수반 함자가 있으면 (1)에 의해 모든 대상에서 보편 화살이 있다.

**(6)** (i) [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2)에 의해 $\varphi_{A,B}^{-1}(p) = \varepsilon_B \circ F(p)$이므로, $\varepsilon_B \circ F(p) = g$인 것은 정확히 $p = \varphi_{A,B}(g)$일 때이고 그런 $p$는 정확히 하나이다.

(ii) $g \circ \varepsilon_B \in \mathscr{B}(F(G_0(B)), B')$이고 $(G_0(B'), \varepsilon_{B'})$이 $F$에서 $B'$으로의 보편 화살이므로 $p$는 정확히 하나이다. 함자임과 $G_{\mathrm{Mor}}$의 유일성은 (3)의 (i)의 증명에서 합성의 순서만 바꾸면 된다: $p = 1_{G_0(B)}$이면 $\varepsilon_B \circ F(1_{G_0(B)}) = \varepsilon_B = 1_B \circ \varepsilon_B$이고, $p = G_{\mathrm{Mor}}(g)$, $p' = G_{\mathrm{Mor}}(g')$이면 $\varepsilon_{B''} \circ F(p' \circ p) = g' \circ \varepsilon_{B'} \circ F(p) = g' \circ g \circ \varepsilon_B$이다. $\varepsilon$의 자연성은 $G_{\mathrm{Mor}}(g)$의 정의이다.

$f \in \mathscr{A}(A, G(B))$에 대하여 $\psi_{A,B}(f) = \varepsilon_B \circ F(f)$로 두면, $(G(B), \varepsilon_B)$가 보편 화살이므로 $\psi_{A,B} : \mathscr{A}(A, G(B)) \to \mathscr{B}(F(A), B)$는 전단사이다. 그 역함수를 $\varphi_{A,B}$로 두면 $\varphi$는 전단사 조건을 만족한다. $q \in \mathscr{B}(B, B')$이면 (F2)와 $\varepsilon$의 자연성 $\varepsilon_{B'} \circ F(G(q)) = q \circ \varepsilon_B$에 의해 $\psi_{A,B'}(G(q) \circ f) = q \circ \varepsilon_B \circ F(f) = q \circ \psi_{A,B}(f)$이고, $p \in \mathscr{A}(A', A)$이면 (F2)에 의해 $\psi_{A',B}(f \circ p) = \psi_{A,B}(f) \circ F(p)$이다. [[adjunction|수반 함자]]의 (2)에 의해 $\varphi$는 $B$에 대한 자연성과 $A$에 대한 자연성을 만족하므로 수반이다. 그 쌍대단위의 $B$ 성분은 (F3)에 의해 $\varphi_{G(B),B}^{-1}(1_{G(B)}) = \varepsilon_B \circ F(1_{G(B)}) = \varepsilon_B$이다. 쌍대단위가 $\varepsilon$인 수반이 이것 하나뿐이라는 것은 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (5)이다.

(iii) $F \dashv G$이면 (i)에 의해 $(G_{\mathrm{Ob}}, \varepsilon)$이 쌍대 증인이고, 쌍대 증인이 있으면 (ii)에 의해 $F$는 오른쪽 수반 함자를 갖는다.
:::

## 예시와 반례

:::example[두 배 하는 함자의 왼쪽 수반 함자]
[[comma-category|쉼표 범주]]의 예시 '두 배 하는 함자에서의 보편 화살'의 함자 $G : \mathscr{C}_{\le} \to \mathscr{C}_{\le}$($n$을 $2n$으로)를 봅시다. 거기서 정수 $a$에서 $G$로의 보편 화살은 $a \le 2b$인 가장 작은 정수 $b$와 사상 $(a, 2b)$였습니다. 그 $b$를 $F_0(a)$로, $(a, 2F_0(a))$를 $\eta_a$로 두면 $(F_0, \eta)$는 $G$의 보편 화살의 증인이고, $F_0(2k) = k$, $F_0(2k + 1) = k + 1$입니다. (3)의 (i)이 주는 함자 $F$의 사상 부분은 $a \le a'$일 때 $(a, a')$을 $(F_0(a), F_0(a'))$으로 보냅니다. 사상 집합의 원소가 많아야 하나이므로 조건 $G(q) \circ \eta_a = \eta_{a'} \circ (a, a')$은 저절로 맞고, 이 사상이 있다는 것은 $F_0$가 순서를 지킨다는 것입니다. (3)의 (ii)의 수반은 "$F_0(a) \le b$인 것은 정확히 $a \le 2b$일 때"를 사상 집합의 전단사로 적은 것입니다. 예를 들어 $a = 5$이면 $F_0(5) = 3$이고, $3 \le b$와 $5 \le 2b$는 둘 다 $b \ge 3$과 같습니다.
:::

:::example[항등 함자의 왼쪽 수반 함자]
$G = 1_{\mathscr{A}}$이면 [[comma-category|쉼표 범주]]의 예시 '시작 대상 1_A 를 갖는 쉼표 범주'에 의해 $(A, 1_A)$가 보편 화살이므로, $F_0(A) = A$, $\eta_A = 1_A$인 $(F_0, \eta)$가 증인입니다. (3)의 (i)의 $F_{\mathrm{Mor}}(p)$는 $q \circ 1_A = 1_{A'} \circ p$인 $q$, 곧 $p$이므로 $F = 1_{\mathscr{A}}$이고, (3)의 (ii)의 수반은 $\varphi_{A,B}(g) = g \circ 1_A = g$, 곧 모든 성분이 항등함수인 수반입니다.
:::

:::example[시작 대상을 고르는 함자]
$\mathscr{C}$가 범주이고 $\mathscr{D}$가 $\{x\}$ 위의 이산 범주이며 $K : \mathscr{C} \to \mathscr{D}$가 [[adjunction|수반 함자]]의 (5)의 하나뿐인 함자라 합시다. $C \in \operatorname{Ob}\mathscr{C}$이면 $\mathscr{D}(x, K(C)) = \{(x, x)\}$이고, $(C, (x, x))$가 $x$에서 $K$로의 보편 화살이라는 조건은 "모든 $C'$에서 $K(q) \circ (x, x) = (x, x)$인 $q \in \mathscr{C}(C, C')$이 정확히 하나"인데, 등식은 모든 $q$에서 맞으므로 이것은 $C$가 시작 대상이라는 말입니다. 따라서 $K$의 증인은 시작 대상 $C$ 하나를 정하는 것과 같고, (4)는 "$K$가 왼쪽 수반 함자를 갖는 것은 정확히 $\mathscr{C}$에 시작 대상이 있을 때"를 다시 줍니다. 이때 (3)이 주는 왼쪽 수반 함자는 $J_C$입니다.
:::

:::counterexample[정수의 순서에서 값이 0 뿐인 함자]
[[comma-category|쉼표 범주]]의 반례 '값이 0 뿐인 함자'의 함자 $G : \mathscr{C}_{\le} \to \mathscr{C}_{\le}$(모든 정수를 $0$으로)에는 어느 정수 $a$에서도 $a$에서 $G$로의 보편 화살이 없습니다. 증인의 $\eta_a$는 보편 화살의 둘째 성분이어야 하므로 증인이 없고, (4)에 의해 이 $G$는 왼쪽 수반 함자를 갖지 않습니다. 순서의 말로는, "$F(a) \le b$인 것은 정확히 $a \le 0$일 때"가 모든 정수 $b$에서 성립하는 정수 $F(a)$가 없다는 것입니다. $a = 1$이면 오른쪽이 늘 거짓인데 $b = F(1)$에서 왼쪽은 참이기 때문입니다.
:::

## 확인 질문

:::check[예시 '두 배 하는 함자의 왼쪽 수반 함자'에서 F_0(−7) 은 무엇인가?]
$-7 = 2 \cdot (-4) + 1$이므로 $F_0(-7) = -3$입니다. $2 \cdot (-3) = -6$이므로 $-7 \le 2 \cdot (-3)$이고, $b \le -4$이면 $2b \le -8$이므로 $-7 \le 2b$가 아닙니다. 따라서 $-7 \le 2b$인 가장 작은 정수 $b$는 $-3$입니다.
:::

:::check[ℬ 가 빈 범주이면 함자 G : ℬ → 𝒜 는 언제 왼쪽 수반 함자를 갖는가?]
정확히 $\mathscr{A}$도 빈 범주일 때입니다. $\mathscr{A}$에 대상 $A$가 있으면 $(A \downarrow G)$의 대상이 될 $B$가 없어 $A$에서 $G$로의 보편 화살이 없고, (1)에 의해 왼쪽 수반 함자가 없습니다. $\mathscr{A}$가 빈 범주이면 정의역이 공집합인 두 함수가 증인이 되므로 (4)에 의해 왼쪽 수반 함자가 있습니다.
:::
