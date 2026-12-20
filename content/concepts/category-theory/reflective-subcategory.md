---
title: 반사 부분범주
title_en: Reflective Subcategory
aliases: [쌍대반사 부분범주, 오른쪽 수반 함자가 충실하고 충만할 판정, 쌍대단위가 동형사상인 수반, reflective subcategory, coreflective subcategory, reflection]
kind: theorem
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 수반에서 오른쪽 수반 함자가 충실하고 충만한 것은 정확히 쌍대단위의 성분이 모두 동형사상일 때이고, 왼쪽 수반 함자 쪽은 단위로 같은 판정이 성립한다. 충만 부분범주의 포함 함자가 왼쪽 수반 함자를 가지면 반사 부분범주, 오른쪽 수반 함자를 가지면 쌍대반사 부분범주라 한다. 반사 부분범주에서는 모든 사상 A → S 가 단위를 거쳐 하나로 나오고, 단위가 동형사상인 대상은 정확히 부분범주의 대상과 동형인 대상이다. 닫힌집합과 정수가 예이다.
requires: [set, subset, function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, inverse-function, power-set, partial-order, category, isomorphism-in-a-category, functor, functors-preserve-isomorphisms, faithful-and-full-functor, subcategory, preorder, small-categories-as-structures, examples-of-functors, natural-transformation, adjunction, unit-counit-and-triangle-identities, composition-of-adjunctions, comma-category, adjunction-from-universal-arrows, galois-connection, topological-space, closed-set, interior-and-closure, image-and-preimage, floor-function]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 2.1절 Definition and examples, Example 2.1.3(d), pp.45–46 (bct.txt:2168–2188). 2.2절 Adjunctions via units and counits, Example 2.2.7, p.55 (bct.txt:2588–2597), 연습문제 2.2.11, p.57 (bct.txt:2676–2685), 연습문제 2.2.12, p.57 (bct.txt:2686–2690), 연습문제 2.2.13, p.57 (bct.txt:2692–2703)
    checked: original
    note: "(1)의 (iii)은 출처 연습문제 2.2.12(a)(p.57) 'for any adjunction, the right adjoint is full and faithful if and only if the counit is an isomorphism' 이고, 출처는 증명을 적지 않는다. 이 항목은 (1)의 (i)의 식 G(q) = φ(q ∘ ε_B) 로 대상 B 마다 판정하는 꼴로 증명했고, (2)는 그 쌍대(왼쪽 수반 함자와 단위)이다. 연습문제 2.2.12(b)는 이 조건을 만족하는 수반을 'reflection' 이라 부르고 Example 2.1.3(d)와 비교하라고 한다. 반사 부분범주와 쌍대반사 부분범주의 정의는 출처 Example 2.1.3(d)(p.46)의 'Grp is both a reflective and a coreflective subcategory of Mon. This means, by definition, that the inclusion functor Grp ↪ Mon has both a left and a right adjoint' 이다. 그 문장은 부분범주가 충만하다는 것을 적지 않고, 이 항목은 충만 부분범주에만 이 이름을 쓴다(출처의 예 Grp ⊆ Mon, Ab ⊆ Grp 는 충만 부분범주이다). (3)의 (iii)은 출처 연습문제 2.2.11(a)(p.57)의 Fix(GF)(단위가 동형사상인 대상 전체의 충만 부분범주)를 반사 부분범주에서 본 것이다. (6)의 (iv)의 닫힌집합의 예는 출처 Example 2.2.7(p.55)의 폐포 Cl ⊣ i이다. 반례 '전사가 아닌 함수의 역상'의 수반은 출처 연습문제 2.2.13(a)(p.57)의 역상 f* 와 그 왼쪽 수반이고, h 가 전사가 아니면 이 수반이 연습문제 2.2.12(b)의 'reflection' 이 아니라는 것을 보이는 예이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상, 빈 범주는 [[category|범주]]의 것이고, 동형사상, 역사상, $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자와 사상 집합 사이의 함수 $F_{A,A'} : \mathscr{A}(A, A') \to \mathscr{B}(F(A), F(A'))$는 [[functor|함자]]의 것이고, 충실한 함자와 충만한 함자는 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이며, 부분범주, 충만 부분범주, 포함 함자 $I_{\mathscr{S}}$, 대상의 집합이 정하는 충만 부분범주는 [[subcategory|부분범주]]의 것이다. 수반, 전단사 조건과 두 자연성, $\varphi_{A,B}^{-1}$, $F \dashv G$는 [[adjunction|수반 함자]]의 것이고, 단위, 쌍대단위, 삼각 항등식은 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이다. 준순서집합의 범주 $\mathscr{C}_{\preceq}$, 준순서를 제한한 준순서, 순서를 지키는 함수 $f$가 주는 함자 $F_f$, 갈루아 연결은 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]], [[preorder|준순서]], [[examples-of-functors|함자의 예]]의 (6), [[galois-connection|갈루아 연결]]의 것이다.

**반사 부분범주.** $\mathscr{S}$가 범주 $\mathscr{A}$의 충만 부분범주라 하자. 포함 함자 $I_{\mathscr{S}} : \mathscr{S} \to \mathscr{A}$가 왼쪽 수반 함자를 가질 때 $\mathscr{S}$를 $\mathscr{A}$의 **반사 부분범주**(reflective subcategory)라 하고, 오른쪽 수반 함자를 가질 때 $\mathscr{A}$의 **쌍대반사 부분범주**(coreflective subcategory)라 한다.

다음이 성립한다. (1)과 (2)에서 $\mathscr{A}$, $\mathscr{B}$는 범주이고 $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{A}$는 함자이며, $\varphi$는 $F$와 $G$ 사이의 수반이고 $\eta$, $\varepsilon$은 그 단위와 쌍대단위이다.

1. (오른쪽 수반 함자가 충실하고 충만할 판정)
   - (i) 모든 $B, B' \in \operatorname{Ob}\mathscr{B}$와 $q \in \mathscr{B}(B, B')$에서 $G(q) = \varphi_{G(B),B'}(q \circ \varepsilon_B)$이다.
   - (ii) $B \in \operatorname{Ob}\mathscr{B}$라 하자. 모든 $B' \in \operatorname{Ob}\mathscr{B}$에서 $G_{B,B'}$이 전단사인 것은 정확히 $\varepsilon_B$가 동형사상일 때이다.
   - (iii) $G$가 충실하고 충만한 것은 정확히 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $\varepsilon_B$가 동형사상일 때이다.
2. (왼쪽 수반 함자가 충실하고 충만할 판정)
   - (i) 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$와 $p \in \mathscr{A}(A, A')$에서 $F(p) = \varphi_{A,F(A')}^{-1}(\eta_{A'} \circ p)$이다.
   - (ii) $A' \in \operatorname{Ob}\mathscr{A}$라 하자. 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $F_{A,A'}$이 전단사인 것은 정확히 $\eta_{A'}$이 동형사상일 때이다.
   - (iii) $F$가 충실하고 충만한 것은 정확히 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\eta_A$가 동형사상일 때이다.
3. (반사 부분범주의 단위) $\mathscr{S}$가 $\mathscr{A}$의 충만 부분범주이고, $F : \mathscr{A} \to \mathscr{S}$가 함자이며, $\varphi$가 $F$와 $I_{\mathscr{S}}$ 사이의 수반이고 $\eta$, $\varepsilon$이 그 단위와 쌍대단위라 하자.
   - (i) 모든 $S \in \operatorname{Ob}\mathscr{S}$에서 $\varepsilon_S$와 $\eta_S$는 동형사상이고 서로의 역사상이다.
   - (ii) $A \in \operatorname{Ob}\mathscr{A}$, $S \in \operatorname{Ob}\mathscr{S}$, $f \in \mathscr{A}(A, S)$이면 $q \circ \eta_A = f$인 $q \in \mathscr{S}(F(A), S)$가 정확히 하나 있다.
   - (iii) $A \in \operatorname{Ob}\mathscr{A}$에서 $\eta_A$가 동형사상인 것은 정확히 $\mathscr{A}$에서 $A \cong S$인 $S \in \operatorname{Ob}\mathscr{S}$가 있을 때이다.
4. (보편 화살로 판정) $\mathscr{S}$가 $\mathscr{A}$의 충만 부분범주라 하자. $\mathscr{S}$가 반사 부분범주인 것은 정확히 함수 $F_0 : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{S}$와 $\eta : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$로서 모든 $A$에서 $\eta_A \in \mathscr{A}(A, F_0(A))$이고, 모든 $S \in \operatorname{Ob}\mathscr{S}$와 $f \in \mathscr{A}(A, S)$에서 $q \circ \eta_A = f$인 $q \in \mathscr{A}(F_0(A), S)$가 정확히 하나 있는 것이 있을 때이다.
5. (쌍대반사 부분범주) $\mathscr{S}$가 $\mathscr{A}$의 충만 부분범주이고, $G : \mathscr{A} \to \mathscr{S}$가 함자이며, $\varphi$가 $I_{\mathscr{S}}$와 $G$ 사이의 수반이고 $\eta$, $\varepsilon$이 그 단위와 쌍대단위라 하자.
   - (i) 모든 $S \in \operatorname{Ob}\mathscr{S}$에서 $\eta_S$와 $\varepsilon_S$는 동형사상이고 서로의 역사상이다.
   - (ii) $S \in \operatorname{Ob}\mathscr{S}$, $A \in \operatorname{Ob}\mathscr{A}$, $f \in \mathscr{A}(S, A)$이면 $\varepsilon_A \circ p = f$인 $p \in \mathscr{S}(S, G(A))$가 정확히 하나 있다.
6. (예) $\mathscr{A}$는 범주이다.
   - (i) $\mathscr{A}$는 $\mathscr{A}$ 자신의 반사 부분범주이자 쌍대반사 부분범주이다.
   - (ii) 빈 범주가 $\mathscr{A}$의 반사 부분범주인 것은 정확히 $\mathscr{A}$가 빈 범주일 때이고, 쌍대반사 부분범주인 것도 정확히 그때이다.
   - (iii) $(P, \preceq)$가 준순서집합이고 $Q \subseteq P$이며 $\preceq_Q$가 $\preceq$를 $Q$로 제한한 준순서라 하자. $Q$가 정하는 $\mathscr{C}_{\preceq}$의 충만 부분범주는 $\mathscr{C}_{\preceq_Q}$와 같은 범주이고, 그 포함 함자는 포함 $\iota : Q \to P$가 주는 함자 $F_\iota$이다. 이 충만 부분범주가 반사 부분범주인 것은 정확히 $(f, \iota)$가 $(P, \preceq)$와 $(Q, \preceq_Q)$ 사이의 갈루아 연결인 함수 $f : P \to Q$가 있을 때이고, 쌍대반사 부분범주인 것은 정확히 $(\iota, g)$가 $(Q, \preceq_Q)$와 $(P, \preceq)$ 사이의 갈루아 연결인 함수 $g : P \to Q$가 있을 때이다.
   - (iv) $(X, \mathcal{T})$가 위상공간이고 $\mathcal{C}$가 닫힌집합 전체의 집합이라 하자. $(\mathscr{P}(X), \subseteq)$의 범주에서 $\mathcal{C}$가 정하는 충만 부분범주는 반사 부분범주이고, $\mathcal{T}$가 정하는 충만 부분범주는 쌍대반사 부분범주이다.
:::

:::english
For an adjunction $\varphi$ between $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{A}$ with unit $\eta$ and counit $\varepsilon$: $G(q) = \varphi(q \circ \varepsilon_B)$, so $G_{B,B'}$ is bijective for all $B'$ exactly when $\varepsilon_B$ is an isomorphism; hence $G$ is full and faithful if and only if every $\varepsilon_B$ is an isomorphism. Dually $F$ is full and faithful if and only if every $\eta_A$ is an isomorphism. A full subcategory $\mathscr{S}$ of $\mathscr{A}$ is **reflective** if its inclusion functor has a left adjoint, and **coreflective** if it has a right adjoint. For a reflective subcategory, the unit and counit are mutually inverse isomorphisms at objects of $\mathscr{S}$, every map $A \to S$ with $S \in \mathscr{S}$ factors uniquely through $\eta_A$, and $\eta_A$ is an isomorphism exactly when $A$ is isomorphic to an object of $\mathscr{S}$. In a preordered set, reflective and coreflective full subcategories correspond to Galois connections with the inclusion; closed sets are reflective and open sets coreflective among all subsets of a space.
:::

## 직관

$\mathscr{S}$가 반사 부분범주이면 $\mathscr{A}$의 대상 $A$마다 "$A$에 가장 가까운 $\mathscr{S}$의 대상" $F(A)$와 사상 $\eta_A : A \to F(A)$가 있어서, $A$에서 $\mathscr{S}$의 대상으로 가는 사상은 모두 $\eta_A$를 거쳐 정확히 한 가지 방법으로 나옵니다((3)의 (ii)). 위상공간에서 집합 $A$를 포함하는 가장 작은 닫힌집합이 폐포 $\overline{A}$인 것이 그 모습입니다. $A$가 처음부터 $\mathscr{S}$에 있으면 더 가까이 갈 것이 없으므로 $\eta_A$는 동형사상이고, 그 역이 쌍대단위입니다((3)의 (i)).

(1)은 이것을 수반 일반으로 넓힌 것입니다. $G$가 $\mathscr{B}(B, B')$의 사상을 그대로 $\mathscr{A}(G(B), G(B'))$로 옮기는지는, 짝을 지어 주는 $\varphi$가 전단사이므로 "$\varepsilon_B$를 앞에 붙이는 일이 전단사인지"와 같은 질문이 됩니다. 앞에 붙여서 전단사가 되는 사상은 동형사상뿐이라는 것이 (1)의 (ii)입니다.

## 증명

:::idea
(1)의 (i)은 $B$에 대한 자연성과 $\varphi(\varepsilon_B) = 1_{G(B)}$에서 나옵니다. 그러면 $G_{B,B'}$은 전단사 $\varphi_{G(B),B'}$과 "$\varepsilon_B$를 앞에 붙이는 함수"의 합성이고, 앞에 붙이는 함수가 모든 $B'$에서 전단사인 것은 $\varepsilon_B$가 동형사상인 것과 같습니다. (2)는 같은 논법을 단위로 합니다. (3)–(5)는 (1), (2)를 포함 함자에 쓰고, [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]로 단위의 보편성을 읽습니다. (6)은 갈루아 연결의 말로 옮깁니다.
:::

:::proof
**(1)** (i) 쌍대단위의 정의에 의해 $\varphi_{G(B),B}(\varepsilon_B) = 1_{G(B)}$이다. $B$에 대한 자연성(대상 $G(B)$, $B$, $B'$에서)에 의해
$$
\begin{aligned}
&\varphi_{G(B),B'}(q \circ \varepsilon_B) \\
&\quad = G(q) \circ \varphi_{G(B),B}(\varepsilon_B) \\
&\quad = G(q)
\end{aligned}
$$
이다.

(ii) $B' \in \operatorname{Ob}\mathscr{B}$마다 $q \in \mathscr{B}(B, B')$에서의 값이 $q \circ \varepsilon_B$인 함수 $c_{B'} : \mathscr{B}(B, B') \to \mathscr{B}(F(G(B)), B')$를 두자. (i)에 의해 $G_{B,B'} = \varphi_{G(B),B'} \circ c_{B'}$이다. $\varphi_{G(B),B'}$은 전단사이므로, [[composition-preserves-injectivity-and-surjectivity|합성이 단사와 전사를 보존한다는 것]]에 의해 $c_{B'}$이 전단사이면 $G_{B,B'}$도 전단사이고, 거꾸로 $G_{B,B'}$이 전단사이면 $c_{B'} = \varphi_{G(B),B'}^{-1} \circ G_{B,B'}$도 전단사이다. 따라서 "모든 $B'$에서 $c_{B'}$이 전단사이다"가 "$\varepsilon_B$가 동형사상이다"와 같다는 것을 보이면 된다.

$\varepsilon_B$가 동형사상이고 그 역사상이 $e$이면, $r \in \mathscr{B}(F(G(B)), B')$에서의 값이 $r \circ e$인 함수는 $c_{B'}$의 역함수이므로 $c_{B'}$은 전단사이다. 거꾸로 모든 $B'$에서 $c_{B'}$이 전단사라 하자. $B' = F(G(B))$에서 $c_{B'}$이 전사이므로 $q \circ \varepsilon_B = 1_{F(G(B))}$인 $q \in \mathscr{B}(B, F(G(B)))$가 있다. 그러면 $\varepsilon_B \circ q \in \mathscr{B}(B, B)$이고
$$
\begin{aligned}
&c_B(\varepsilon_B \circ q) \\
&\quad = \varepsilon_B \circ q \circ \varepsilon_B = \varepsilon_B \\
&\quad = c_B(1_B)
\end{aligned}
$$
이므로, $c_B$가 단사라는 것에서 $\varepsilon_B \circ q = 1_B$이다. 따라서 $q$는 $\varepsilon_B$의 역사상이고 $\varepsilon_B$는 동형사상이다.

(iii) $G$가 충실하고 충만한 것은 정확히 모든 $B$, $B'$에서 $G_{B,B'}$이 전단사일 때이므로 (ii)에서 나온다.

**(2)** (i) 단위의 정의에 의해 $\varphi_{A',F(A')}^{-1}(\eta_{A'}) = 1_{F(A')}$이다. [[adjunction|수반 함자]]의 (2)의 (ii)(대상 $A$, $A'$, $F(A')$과 사상 $p$에서)에 의해
$$
\begin{aligned}
&\varphi_{A,F(A')}^{-1}(\eta_{A'} \circ p) \\
&\quad = \varphi_{A',F(A')}^{-1}(\eta_{A'}) \circ F(p) \\
&\quad = F(p)
\end{aligned}
$$
이다.

(ii) $A \in \operatorname{Ob}\mathscr{A}$마다 $p \in \mathscr{A}(A, A')$에서의 값이 $\eta_{A'} \circ p$인 함수 $d_A : \mathscr{A}(A, A') \to \mathscr{A}(A, G(F(A')))$를 두자. (i)에 의해 $F_{A,A'} = \varphi_{A,F(A')}^{-1} \circ d_A$이므로, (1)의 (ii)와 같은 까닭으로 "모든 $A$에서 $d_A$가 전단사이다"가 "$\eta_{A'}$이 동형사상이다"와 같다는 것을 보이면 된다. $\eta_{A'}$이 동형사상이고 그 역사상이 $e$이면 $r$에서의 값이 $e \circ r$인 함수가 $d_A$의 역함수이다. 거꾸로 모든 $A$에서 $d_A$가 전단사이면, $A = G(F(A'))$에서 $d_A$가 전사이므로 $\eta_{A'} \circ p = 1_{G(F(A'))}$인 $p \in \mathscr{A}(G(F(A')), A')$가 있고,
$$
\begin{aligned}
&d_{A'}(p \circ \eta_{A'}) \\
&\quad = \eta_{A'} \circ p \circ \eta_{A'} = \eta_{A'} \\
&\quad = d_{A'}(1_{A'})
\end{aligned}
$$
이므로 $d_{A'}$이 단사라는 것에서 $p \circ \eta_{A'} = 1_{A'}$이다. 따라서 $\eta_{A'}$은 동형사상이다.

(iii) (ii)에서 나온다.

**(3)** [[subcategory|부분범주]]의 (4)에 의해 $I_{\mathscr{S}}$는 충실하고 충만하며 $I_{\mathscr{S}}(S) = S$, $I_{\mathscr{S}}(q) = q$이다.

(i) (1)의 (iii)에 의해 $\varepsilon_S$는 $\mathscr{S}$의 동형사상이고, 같은 항목의 (5)에 의해 $\mathscr{A}$의 동형사상이며 역사상도 같다. 삼각 항등식([[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (3))의 둘째 식을 $S$에서 쓰면 $I_{\mathscr{S}}(\varepsilon_S) \circ \eta_{I_{\mathscr{S}}(S)} = 1_S$, 곧 $\varepsilon_S \circ \eta_S = 1_S$이다. 양쪽의 왼쪽에 $\varepsilon_S^{-1}$을 합성하면 $\eta_S = \varepsilon_S^{-1}$이다.

(ii) [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (1)에 의해 $(F(A), \eta_A)$는 $A$에서 $I_{\mathscr{S}}$로의 보편 화살이다. [[comma-category|쉼표 범주]]의 보편 화살의 정의에 의해 $f \in \mathscr{A}(A, I_{\mathscr{S}}(S))$마다 $I_{\mathscr{S}}(q) \circ \eta_A = f$인 $q \in \mathscr{S}(F(A), S)$가 정확히 하나 있고, $I_{\mathscr{S}}(q) = q$이다.

(iii) $\eta_A$가 동형사상이면 $\eta_A \in \mathscr{A}(A, F(A))$이고 $F(A) \in \operatorname{Ob}\mathscr{S}$이므로 $A \cong F(A)$이다. 거꾸로 $u \in \mathscr{A}(A, S)$가 동형사상이고 $S \in \operatorname{Ob}\mathscr{S}$라 하자. $\eta$는 $1_{\mathscr{A}}$에서 $I_{\mathscr{S}} \circ F$로의 자연 변환이므로 $\eta_S \circ u = F(u) \circ \eta_A$이다. [[functors-preserve-isomorphisms|함자는 동형사상을 지킨다]]의 (1)에 의해 $F(u)$는 $\mathscr{S}$의 동형사상이고, [[subcategory|부분범주]]의 (5)에 의해 $\mathscr{A}$의 동형사상이다. 따라서
$$
\eta_A = F(u)^{-1} \circ \eta_S \circ u
$$
이고, (i)과 [[isomorphism-in-a-category|범주의 동형사상]]의 (3)에 의해 이것은 동형사상이다.

**(4)** [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (4)에 의해 $I_{\mathscr{S}}$가 왼쪽 수반 함자를 갖는 것은 정확히 $I_{\mathscr{S}}$의 보편 화살의 증인 $(F_0, \eta)$가 있을 때이다. 증인의 조건은 모든 $A$에서 $\eta_A \in \mathscr{A}(A, I_{\mathscr{S}}(F_0(A)))$이고, 모든 $S \in \operatorname{Ob}\mathscr{S}$와 $f \in \mathscr{A}(A, I_{\mathscr{S}}(S))$에서 $I_{\mathscr{S}}(q) \circ \eta_A = f$인 $q \in \mathscr{S}(F_0(A), S)$가 정확히 하나 있다는 것이다. $I_{\mathscr{S}}(S) = S$, $I_{\mathscr{S}}(q) = q$이고, $\mathscr{S}$가 충만 부분범주이므로 $\mathscr{S}(F_0(A), S) = \mathscr{A}(F_0(A), S)$이다. 따라서 이 조건은 (4)의 조건과 같다.

**(5)** (i) (2)의 (iii)을 $F = I_{\mathscr{S}}$에 쓰면 $\eta_S$는 $\mathscr{S}$의 동형사상이고, (3)과 같이 $\mathscr{A}$의 동형사상이다. 삼각 항등식의 첫째 식을 $S$에서 쓰면 $\varepsilon_{I_{\mathscr{S}}(S)} \circ I_{\mathscr{S}}(\eta_S) = 1_S$, 곧 $\varepsilon_S \circ \eta_S = 1_S$이고, 오른쪽에 $\eta_S^{-1}$을 합성하면 $\varepsilon_S = \eta_S^{-1}$이다.

(ii) [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (6)의 (i)에 의해 $(G(A), \varepsilon_A)$는 $I_{\mathscr{S}}$에서 $A$로의 보편 화살이다. 곧 $f \in \mathscr{A}(I_{\mathscr{S}}(S), A)$마다 $\varepsilon_A \circ I_{\mathscr{S}}(p) = f$인 $p \in \mathscr{S}(S, G(A))$가 정확히 하나 있고, $I_{\mathscr{S}}(p) = p$이다.

**(6)** (i) [[subcategory|부분범주]]의 (4)에 의해 $\mathscr{A}$는 자신의 충만 부분범주이고 포함 함자는 $1_{\mathscr{A}}$이다. [[composition-of-adjunctions|수반의 합성]]의 (4)의 (i)에 의해 $\mathscr{A}$의 항등 수반은 $1_{\mathscr{A}}$와 $1_{\mathscr{A}}$ 사이의 수반이므로 $1_{\mathscr{A}} \dashv 1_{\mathscr{A}}$이다.

(ii) [[subcategory|부분범주]]의 (9)의 (i)에 의해 빈 범주 $\mathscr{E}$는 $\mathscr{A}$의 충만 부분범주이다. $\mathscr{A}$가 빈 범주가 아니면 [[functor|함자]]의 (7)에 의해 $\mathscr{A}$에서 $\mathscr{E}$로의 함자가 없으므로 $I_{\mathscr{E}}$는 왼쪽 수반 함자도 오른쪽 수반 함자도 갖지 않는다. $\mathscr{A}$가 빈 범주이면 $\mathscr{E} = \mathscr{A}$이므로 (i)에서 나온다.

(iii) [[subcategory|부분범주]]의 (3)에 의해 $Q$가 정하는 충만 부분범주의 대상의 집합은 $Q$이고, 사상의 집합은 정의역과 공역이 $Q$에 있는 $\mathscr{C}_{\preceq}$의 사상 $(x, y)$, 곧 $x, y \in Q$이고 $x \preceq y$인 순서쌍 전체 $\preceq_Q$이다. 정의역, 공역, 항등사상, 합성은 $\mathscr{C}_{\preceq}$의 것을 제한한 것이고, 이것은 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 정의에서 $\mathscr{C}_{\preceq_Q}$의 것과 같다. 포함 함자는 대상 $x$를 $x = \iota(x)$로, 사상 $(x, y)$를 $(x, y) = (\iota(x), \iota(y))$로 보내므로 $F_\iota$이다.

$F : \mathscr{C}_{\preceq} \to \mathscr{C}_{\preceq_Q}$가 함자이면 [[galois-connection|갈루아 연결]]의 (4)의 (iii)에 의해 $F \dashv F_\iota$인 것은 정확히 $(F_{\mathrm{Ob}}, \iota)$가 갈루아 연결일 때이다. 거꾸로 $(f, \iota)$가 갈루아 연결이면 같은 항목의 (1)에 의해 $f$는 순서를 지키고 (4)의 (i)에 의해 $F_f \dashv F_\iota$이다. 따라서 반사 부분범주인 것은 정확히 그런 $f$가 있을 때이다. 쌍대반사 부분범주도 같은 논법으로 $F_\iota \dashv G$와 $(\iota, G_{\mathrm{Ob}})$를 쓴다.

(iv) [[galois-connection|갈루아 연결]]의 (7)의 (ii)에 의해 $(\mathrm{cl}, i)$와 $(j, \mathrm{int})$가 갈루아 연결이다. 여기서 $i$와 $j$는 포함이고, $\mathcal{C}$와 $\mathcal{T}$에 준 순서는 $\subseteq$를 제한한 것이므로 (iii)에서 나온다.
:::

## 예시와 반례

:::example[정수와 바닥 함수]
$(\mathbb{R}, \le)$의 범주 $\mathscr{C}_{\le}$에서 $\mathbb{Z}$가 정하는 충만 부분범주를 $\mathscr{S}$라 합시다. [[galois-connection|갈루아 연결]]의 예시 '정수의 포함과 바닥 함수'에서 $(\iota, \lfloor \cdot \rfloor)$가 갈루아 연결이므로, (6)의 (iii)에 의해 $\mathscr{S}$는 쌍대반사 부분범주이고 $F_\iota \dashv F_{\lfloor \cdot \rfloor}$입니다. 단위의 성분 $(m, \lfloor m \rfloor) = (m, m)$은 모두 항등사상이므로 (2)의 (iii)에 의해 $F_\iota$는 충실하고 충만합니다. 쌍대단위의 성분 $(\lfloor x \rfloor, x)$가 동형사상인 것은 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (2)에 의해 정확히 $x \le \lfloor x \rfloor$일 때, 곧 [[floor-function|바닥 함수]]의 (3)에 의해 $x$가 정수일 때입니다. (5)의 (i)이 말하는 대로 $\mathscr{S}$의 대상에서는 동형사상이고, $x = \tfrac{1}{2}$에서는 동형사상이 아닙니다. 그래서 (1)의 (iii)에 의해 $F_{\lfloor \cdot \rfloor}$는 충만하지 않습니다. 실제로 $\lfloor \tfrac{1}{2} \rfloor \le \lfloor \tfrac{1}{4} \rfloor$이지만 $\tfrac{1}{2} \le \tfrac{1}{4}$이 아닙니다.
:::

:::counterexample[전사가 아닌 함수의 역상]
$h : K \to L$이 함수이고 $(h^{\rightarrow}, h^{\leftarrow})$가 [[galois-connection|갈루아 연결]]의 (7)의 (i)의 갈루아 연결이라 합시다. 그 항목의 (4)에 의해 $F_{h^{\rightarrow}} \dashv F_{h^{\leftarrow}}$이고, 쌍대단위의 성분은 $(h(h^{-1}(Y)), Y)$입니다. $K = \{1\}$, $L = \{0, 1\}$, $h(1) = 1$이면 $Y = \{0\}$에서 $h(h^{-1}(\{0\})) = h(\emptyset) = \emptyset$이고 $\emptyset \ne \{0\}$이므로, 이 성분은 동형사상이 아닙니다. 따라서 (1)의 (iii)에 의해 오른쪽 수반 함자 $F_{h^{\leftarrow}}$는 충만하지 않습니다. 실제로 $h^{-1}(\{0\}) = \emptyset \subseteq h^{-1}(\emptyset) = \emptyset$이지만 $\{0\} \subseteq \emptyset$이 아닙니다.
:::

## 확인 질문

:::check[예시 '정수와 바닥 함수'의 𝒮 는 반사 부분범주이기도 한가?]
그렇습니다. (6)의 (iii)에 의해 $(f, \iota)$가 갈루아 연결인 $f : \mathbb{R} \to \mathbb{Z}$를 찾으면 됩니다. $f(x) = -\lfloor -x \rfloor$로 두면, 정수 $m$에 대하여 $x \le m$인 것은 정확히 $-m \le -x$일 때이고, [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 그것은 정확히 $-m \le \lfloor -x \rfloor$, 곧 $f(x) \le m$일 때입니다. 따라서 $f(x) \le m$인 것은 정확히 $x \le \iota(m)$일 때이고 $(f, \iota)$는 갈루아 연결입니다. $f(x)$는 $x$ 이상인 정수 가운데 가장 작은 것입니다.
:::

:::check[반사 부분범주 𝒮 의 대상 S 에서 단위 η_S 가 항등사상이 아닐 수 있는가?]
있습니다. (3)의 (i)은 $\eta_S$가 동형사상이라는 것만 말합니다. $P = \{a, b\}$ 위의 준순서 $\preceq = P \times P$를 두고 $\mathscr{A} = \mathscr{C}_{\preceq}$, $Q = P$라 합시다. $f(a) = b$, $f(b) = a$인 함수 $f : P \to P$에 대하여 $f(s) \preceq t$와 $s \preceq t$는 둘 다 늘 성립하므로 $(f, \iota)$는 갈루아 연결이고, (6)의 (iii)의 논법대로 $F_f \dashv F_\iota$입니다. 이 수반의 단위의 성분 $\eta_a = (a, f(a)) = (a, b)$는 $a \ne b$이므로 항등사상이 아니지만, [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (2)에 의해 동형사상입니다.
:::
