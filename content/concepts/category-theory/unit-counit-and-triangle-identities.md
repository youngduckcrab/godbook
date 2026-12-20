---
title: 단위·쌍대단위와 삼각 항등식
title_en: Unit, Counit and the Triangle Identities
aliases: [단위, 쌍대단위, 수반의 단위, 수반의 쌍대단위, 삼각 항등식, unit of an adjunction, counit of an adjunction, triangle identities]
kind: theorem
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 수반은 항등사상의 짝 두 개, 곧 A에서 GF(A)로 가는 단위와 FG(B)에서 B로 가는 쌍대단위를 준다. 둘은 자연 변환이고 삼각 항등식을 만족하며, 수반의 짝짓기는 단위나 쌍대단위만으로 다시 쓸 수 있다. 거꾸로 삼각 항등식을 만족하는 자연 변환의 쌍은 정확히 하나의 수반에서 온다. 범주의 동치를 주는 함자는 왼쪽 수반 함자이지만, 동치의 두 자연 동형이 그 수반의 단위와 쌍대단위라는 보장은 없다.
requires: [function, injective-surjective-bijective, inverse-function, cartesian-product, monoid, category, functor, small-categories-as-structures, natural-transformation, whiskering-and-interchange, equivalence-of-categories, equivalence-criterion, initial-and-terminal-objects, adjunction]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 2.2절 Adjunctions via units and counits, 첫머리, pp.50–51 (bct.txt:2390–2423), Example 2.2.1, pp.51–52 (bct.txt:2425–2442), Lemma 2.2.2 와 증명, p.52 (bct.txt:2444–2455, 2474–2480), Remark 2.2.3, p.52 (bct.txt:2457–2473), Lemma 2.2.4, pp.52–53 (bct.txt:2486–2500), Theorem 2.2.5, pp.53–54 (bct.txt:2502–2546), Corollary 2.2.6, p.54 (bct.txt:2548–2554), Remark 2.2.8, p.55 (bct.txt:2598–2603). 2.3절 Adjunctions via initial objects, 연습문제 2.3.8, p.63 (bct.txt:3003–3004), 연습문제 2.3.10, p.63 (bct.txt:3009–3010). 2.1절 Definition and examples, Example 2.1.9, p.49 (bct.txt:2319–2325)
    checked: original
    note: "단위와 쌍대단위의 정의는 출처 2.2절 첫머리(p.51)의 것이다. 출처는 η_A 를 1_{F(A)} 의 가로줄로, ε_B 를 1_{G(B)} 의 가로줄로 두고 'These define natural transformations η : 1_A → G ∘ F, ε : F ∘ G → 1_B, called the unit and counit of the adjunction' 이라 적으며, 자연성의 확인은 적지 않는다. 이 항목의 (1)의 증명이 그것을 B 에 대한 자연성과 A 에 대한 자연성으로 확인한다. (3)은 출처 Lemma 2.2.2(p.52)이고, 출처는 Remark 2.2.3 에서 이 두 등식을 'triangle identities' 라 부르며 성분의 꼴 (2.4)로 다시 적는다. 출처의 증명은 첫째 등식을 식 (2.3)으로 보이고 둘째는 'by duality' 라 한다. (2)는 출처 Lemma 2.2.4(pp.52–53)이고, 출처는 첫째 식을 식 (2.2)로 보이고 둘째는 'by duality' 라 한다. 이 항목은 둘째 식들을 adjunction 의 (2)로 직접 보였다. (4)와 (5)는 출처 Theorem 2.2.5(pp.53–54)이다. 출처의 증명은 g 를 G(g) ∘ η_A 로, f 를 ε_B ∘ F(f) 로 보내는 두 함수가 서로 역임을 그림으로 보이고, 자연성 식은 'It is straightforward to check' 라 하며, 단위가 η 라는 것만 계산하고 쌍대단위는 'dually' 라 한다. 이 항목의 (4)의 증명은 같은 길이고 생략된 확인을 적었다. (6)은 출처 Corollary 2.2.6(p.54)이다. (7)은 출처 연습문제 2.3.10(p.63) 'Let (F, G, η, ε) be an equivalence of categories, as in Definition 1.3.15. Prove that F is left adjoint to G (heeding the warning in Remark 2.2.8)' 이다. 출처 Remark 2.2.8(p.55)은 동치 (F, G, η, ε) 가 수반이라는 보장은 없고, F 가 G 의 왼쪽 수반이기는 하지만 η 와 ε 가 단위와 쌍대단위라는 보장은 없다(삼각 항등식을 만족할 까닭이 없다)고 적는다. 이 항목의 (7)은 equivalence-criterion 의 (1), (2)로 쌍대단위가 ε 인 수반을 만든 것이고, 반례 '성분이 1 인 두 자연 동형으로 만든 동치'가 Remark 2.2.8 의 경고의 구체적인 예이다. 예시 '덧셈 모노이드 ℤ 의 범주에서 단위와 쌍대단위'와 반례 '성분이 1 인 두 자연 동형으로 만든 동치'는 출처 연습문제 2.3.8(p.63)이 묻는 'adjunctions between groups (regarded as one-object categories)'의 경우(군 (ℤ, +))이다. 출처 Example 2.2.1(pp.51–52)은 벡터공간과 집합 사이의 수반의 단위와 쌍대단위를 예로 든다. 예시 '시작 대상에서 나가는 사상들이 이루는 쌍대단위'는 출처 Example 2.1.9(p.49)의 수반(범주에서 1 로의 함자의 왼쪽 수반이 시작 대상)의 단위와 쌍대단위를 계산한 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상은 [[category|범주]]의 것이고, 함자, (F2), (F3), 항등 함자 $1_{\mathscr{A}}$, 함자의 합성은 [[functor|함자]]의 것이다. 자연 변환, 성분, (N1), (N2), $\operatorname{Nat}(F, G)$, 성분마다의 합성 $\beta \circ \alpha$, $1_F$는 [[natural-transformation|자연 변환]]의 것이고, 위스커링 $\alpha F$, $H\alpha$는 [[whiskering-and-interchange|위스커링과 교환 법칙]]의 것이다. 범주의 동치는 [[equivalence-of-categories|범주의 동치]]의 것이고, 본질적 전사의 증인은 [[equivalence-criterion|범주의 동치의 판정]]의 것이다. 수반, 전단사 조건과 두 자연성, $\varphi_{A,B}^{-1}$, $F \dashv G$는 [[adjunction|수반 함자]]의 것이다. 함수와 곱집합은 [[function]], [[cartesian-product|곱집합]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$는 범주이고 $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{A}$는 함자이다.

**단위와 쌍대단위.** $\varphi$가 $F$와 $G$ 사이의 수반이라 하자. $A$에서의 값이 $\varphi_{A,F(A)}(1_{F(A)})$인 함수 $\eta : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$를 $\varphi$의 **단위**(unit)라 하고, $B$에서의 값이 $\varphi_{G(B),B}^{-1}(1_{G(B)})$인 함수 $\varepsilon : \operatorname{Ob}\mathscr{B} \to \operatorname{Mor}\mathscr{B}$를 $\varphi$의 **쌍대단위**(counit)라 한다. 곧
$$
\begin{aligned}
\eta_A &= \varphi_{A,F(A)}(1_{F(A)}), \\
\varepsilon_B &= \varphi_{G(B),B}^{-1}(1_{G(B)})
\end{aligned}
$$
이다.

**삼각 항등식.** $\eta : 1_{\mathscr{A}} \to G \circ F$와 $\varepsilon : F \circ G \to 1_{\mathscr{B}}$가 자연 변환일 때, 쌍 $(\eta, \varepsilon)$이 **삼각 항등식**(triangle identities)을 만족한다는 것은 정확히
$$
\begin{aligned}
\varepsilon F \circ F\eta &= 1_F, \\
G\varepsilon \circ \eta G &= 1_G
\end{aligned}
$$
라는 뜻이다. 성분으로 쓰면 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\varepsilon_{F(A)} \circ F(\eta_A) = 1_{F(A)}$이고 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $G(\varepsilon_B) \circ \eta_{G(B)} = 1_{G(B)}$이다.

다음이 성립한다.

1. (자연 변환) $\varphi$가 $F$와 $G$ 사이의 수반이면 그 단위 $\eta$는 $1_{\mathscr{A}}$에서 $G \circ F$로의 자연 변환이고, 쌍대단위 $\varepsilon$은 $F \circ G$에서 $1_{\mathscr{B}}$로의 자연 변환이다.
2. (단위와 쌍대단위로 쓰기) $\varphi$가 $F$와 $G$ 사이의 수반이고 $\eta$, $\varepsilon$이 그 단위와 쌍대단위이면, 모든 $g \in \mathscr{B}(F(A), B)$와 $f \in \mathscr{A}(A, G(B))$에서
   $$
   \begin{aligned}
   \varphi_{A,B}(g) &= G(g) \circ \eta_A, \\
   \varphi_{A,B}^{-1}(f) &= \varepsilon_B \circ F(f)
   \end{aligned}
   $$
   이다.
3. (삼각 항등식) $\varphi$가 $F$와 $G$ 사이의 수반이면 그 단위와 쌍대단위의 쌍은 삼각 항등식을 만족한다.
4. (삼각 항등식에서 수반으로) $\eta : 1_{\mathscr{A}} \to G \circ F$와 $\varepsilon : F \circ G \to 1_{\mathscr{B}}$가 자연 변환이고 $(\eta, \varepsilon)$이 삼각 항등식을 만족한다고 하자. $\varphi_{A,B}(g) = G(g) \circ \eta_A$로 정한 함수 $\varphi$는 $F$와 $G$ 사이의 수반이고, $\varphi_{A,B}^{-1}(f) = \varepsilon_B \circ F(f)$이며, $\varphi$의 단위는 $\eta$, 쌍대단위는 $\varepsilon$이다.
5. (대응) $F$와 $G$ 사이의 수반에 그 단위와 쌍대단위의 쌍을 대응시키는 함수는, $F$와 $G$ 사이의 수반 전체의 집합에서 삼각 항등식을 만족하는 $(\eta, \varepsilon) \in \operatorname{Nat}(1_{\mathscr{A}}, G \circ F) \times \operatorname{Nat}(F \circ G, 1_{\mathscr{B}})$ 전체의 집합으로의 전단사이고, 그 역함수는 (4)의 $\varphi$를 준다. 특히 $F$와 $G$ 사이의 두 수반은 단위가 같으면 같고, 쌍대단위가 같아도 같다.
6. (판정) $F \dashv G$인 것은 정확히 자연 변환 $\eta : 1_{\mathscr{A}} \to G \circ F$와 $\varepsilon : F \circ G \to 1_{\mathscr{B}}$로서 $(\eta, \varepsilon)$이 삼각 항등식을 만족하는 것이 있을 때이다.
7. (동치를 주는 함자) $(F, G, \eta, \varepsilon)$이 $\mathscr{A}$와 $\mathscr{B}$ 사이의 동치라 하자.
   - (i) [[equivalence-criterion|범주의 동치의 판정]]의 (1)의 (i)에 의해 $(G_{\mathrm{Ob}}, \varepsilon)$은 $F$의 본질적 전사의 증인이다. 그 항목의 (2)의 (ii)에서 이 증인으로 정해지는 자연 동형을 $\eta'$으로 쓰면, $\varphi_{A,B}(g) = G(g) \circ \eta'_A$로 정한 $\varphi$는 단위가 $\eta'$이고 쌍대단위가 $\varepsilon$인 $F$와 $G$ 사이의 수반이다. 쌍대단위가 $\varepsilon$인 $F$와 $G$ 사이의 수반은 이것 하나뿐이다. 따라서 $F \dashv G$이다.
   - (ii) $\eta$가 (i)의 수반의 단위인 것은 정확히 $(\eta, \varepsilon)$이 삼각 항등식을 만족할 때이다.
   - (iii) $G \dashv F$이기도 하다.
:::

:::english
Let $\varphi$ be an adjunction between $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{A}$. Its **unit** is $\eta_A = \varphi_{A,F(A)}(1_{F(A)})$ and its **counit** is $\varepsilon_B = \varphi_{G(B),B}^{-1}(1_{G(B)})$. A pair of natural transformations $\eta : 1_{\mathscr{A}} \to GF$, $\varepsilon : FG \to 1_{\mathscr{B}}$ satisfies the **triangle identities** if $\varepsilon F \circ F\eta = 1_F$ and $G\varepsilon \circ \eta G = 1_G$.

1. The unit and counit are natural transformations.
2. $\varphi_{A,B}(g) = G(g) \circ \eta_A$ and $\varphi_{A,B}^{-1}(f) = \varepsilon_B \circ F(f)$.
3. The unit and counit satisfy the triangle identities.
4. Conversely, if $(\eta, \varepsilon)$ are natural and satisfy the triangle identities, then $\varphi_{A,B}(g) = G(g) \circ \eta_A$ is an adjunction with unit $\eta$ and counit $\varepsilon$.
5. Sending an adjunction to its unit and counit is a bijection onto the pairs satisfying the triangle identities; an adjunction is determined by its unit, and also by its counit.
6. $F \dashv G$ if and only if such a pair exists.
7. If $(F, G, \eta, \varepsilon)$ is an equivalence, there is exactly one adjunction between $F$ and $G$ with counit $\varepsilon$; its unit is the natural isomorphism built from the witness $(G_{\mathrm{Ob}}, \varepsilon)$. Hence $F \dashv G$ and also $G \dashv F$; and $\eta$ is the unit of that adjunction exactly when $(\eta, \varepsilon)$ satisfies the triangle identities.
:::

## 직관

수반 $\varphi$는 $F(A)$에서 $B$로의 사상과 $A$에서 $G(B)$로의 사상을 짝짓습니다. $B = F(A)$로 두면 왼쪽에는 늘 $1_{F(A)}$가 있고, 그 짝이 단위의 성분 $\eta_A : A \to G(F(A))$입니다. 마찬가지로 $A = G(B)$로 두면 오른쪽의 $1_{G(B)}$의 짝이 쌍대단위의 성분 $\varepsilon_B : F(G(B)) \to B$입니다. 단위와 쌍대단위는 항등사상의 짝일 뿐인데, (2)가 말하듯 이것만 알면 모든 짝을 계산할 수 있습니다. $g : F(A) \to B$의 짝은 $\eta_A$ 뒤에 $G(g)$를 붙인 것입니다. $B$에 대한 자연성이 "뒤에 붙이는 것과 어울린다"는 것이고, $g = g \circ 1_{F(A)}$이기 때문입니다.

삼각 항등식은 "짝의 짝은 자기 자신"을 단위와 쌍대단위로 적은 것입니다. $\eta_A$의 짝은 $1_{F(A)}$인데, (2)의 둘째 식으로 계산하면 그 짝은 $\varepsilon_{F(A)} \circ F(\eta_A)$입니다. 둘이 같다는 것이 첫째 삼각 항등식입니다. (4)는 거꾸로, 삼각 항등식만 맞으면 $g$를 $G(g) \circ \eta_A$로 보내는 함수와 $f$를 $\varepsilon_B \circ F(f)$로 보내는 함수가 서로 역함수가 되어 수반이 생긴다는 것입니다. 그래서 수반을 함수의 족 $\varphi$ 대신 자연 변환의 쌍 $(\eta, \varepsilon)$으로 다룰 수 있습니다.

범주의 동치 $(F, G, \eta, \varepsilon)$도 $\eta : 1_{\mathscr{A}} \to G \circ F$와 $\varepsilon : F \circ G \to 1_{\mathscr{B}}$를 갖지만, 동치의 정의는 삼각 항등식을 요구하지 않습니다. 그래서 동치의 $\eta$와 $\varepsilon$이 수반의 단위와 쌍대단위라는 보장은 없습니다(아래 반례). 그래도 (7)이 말하듯 $\varepsilon$은 그대로 두고 $\eta$만 고쳐 쓰면 수반이 됩니다. 고친 $\eta'$은 증인 $(G_{\mathrm{Ob}}, \varepsilon)$에서 하나로 정해지므로 고르는 곳이 없습니다.

## 증명

:::idea
(1)–(3)은 수반의 두 자연성과 그 역방향의 꼴([[adjunction|수반 함자]]의 (2))에 항등사상을 넣는 계산이다. (4)는 두 함수가 서로 역임을 단위와 쌍대단위의 자연성과 삼각 항등식으로 보이고, 자연성은 함자의 합성 법칙과 단위의 자연성에서 나온다. (5)는 (2)와 (4)를 모은 것이다. (7)은 동치의 판정에서 증인으로 만든 동치가 삼각 항등식을 만족한다는 것에 (4)를 쓴다.
:::

:::hint
- (1)에서 $\eta$의 자연성: $G(F(p)) \circ \eta_A$와 $\eta_{A'} \circ p$를 각각 $B$에 대한 자연성과 $A$에 대한 자연성으로 바꾸면 둘 다 $\varphi_{A,F(A')}(F(p))$이다.
- (4)의 역함수 확인: $\varepsilon_B \circ F(G(g)) \circ F(\eta_A)$에서 $\varepsilon$의 자연성으로 $\varepsilon_B \circ F(G(g)) = g \circ \varepsilon_{F(A)}$이다.
- (7)의 유일성: 쌍대단위가 같은 두 수반은 (5)에 의해 같다.
:::

:::proof
(1) $\eta_A = \varphi_{A,F(A)}(1_{F(A)})$는 $\mathscr{A}(A, G(F(A)))$의 원소이므로 (N1)이 성립한다. $p \in \mathscr{A}(A, A')$이라 하자. $B$에 대한 자연성에 $g = 1_{F(A)}$, $q = F(p) \in \mathscr{B}(F(A), F(A'))$을 넣으면
$$
\begin{aligned}
&G(F(p)) \circ \eta_A \\
&\quad = \varphi_{A,F(A')}(F(p) \circ 1_{F(A)}) \\
&\quad = \varphi_{A,F(A')}(F(p))
\end{aligned}
$$
이다. $A$에 대한 자연성을 $A'$에서 $A$로가 아니라 $A$에서 $A'$으로 가는 $p$에 쓰면, 곧 $A$에 대한 자연성의 $A$, $A'$의 자리에 $A'$, $A$를 넣고 $g = 1_{F(A')}$로 두면
$$
\begin{aligned}
\eta_{A'} \circ p &= \varphi_{A',F(A')}(1_{F(A')}) \circ p \\
&= \varphi_{A,F(A')}(1_{F(A')} \circ F(p)) \\
&= \varphi_{A,F(A')}(F(p))
\end{aligned}
$$
이다. 따라서 $G(F(p)) \circ \eta_A = \eta_{A'} \circ p$이고, $(G \circ F)(p) = G(F(p))$이며 $1_{\mathscr{A}}(p) = p$이므로([[functor|함자]]의 (3)) 이것이 (N2)이다.

$\varepsilon_B = \varphi_{G(B),B}^{-1}(1_{G(B)})$는 $\mathscr{B}(F(G(B)), B)$의 원소이다. $q \in \mathscr{B}(B, B')$이라 하자. [[adjunction|수반 함자]]의 (2)의 (i)에 $f = 1_{G(B)}$를 넣으면 $\varphi_{G(B),B'}^{-1}(G(q)) = q \circ \varepsilon_B$이고, 같은 항목의 (2)의 (ii)에 $p = G(q) \in \mathscr{A}(G(B), G(B'))$와 $f = 1_{G(B')}$를 넣으면 $\varphi_{G(B),B'}^{-1}(G(q)) = \varepsilon_{B'} \circ F(G(q))$이다. 따라서 $q \circ \varepsilon_B = \varepsilon_{B'} \circ F(G(q))$이고 이것이 $\varepsilon$의 (N2)이다.

(2) $B$에 대한 자연성에 $1_{F(A)} \in \mathscr{B}(F(A), F(A))$와 $q = g$를 넣으면 $\varphi_{A,B}(g) = \varphi_{A,B}(g \circ 1_{F(A)}) = G(g) \circ \eta_A$이다. [[adjunction|수반 함자]]의 (2)의 (ii)의 $A'$, $A$, $p$, $f$ 자리에 $A$, $G(B)$, $f$, $1_{G(B)}$를 넣으면 $\varphi_{A,B}^{-1}(f) = \varphi_{A,B}^{-1}(1_{G(B)} \circ f) = \varepsilon_B \circ F(f)$이다.

(3) (2)의 둘째 식을 $f = \eta_A \in \mathscr{A}(A, G(F(A)))$에 쓰면
$$
\begin{aligned}
\varepsilon_{F(A)} \circ F(\eta_A) &= \varphi_{A,F(A)}^{-1}(\eta_A) \\
&= 1_{F(A)}
\end{aligned}
$$
이고, (2)의 첫째 식을 $g = \varepsilon_B \in \mathscr{B}(F(G(B)), B)$에 쓰면 $G(\varepsilon_B) \circ \eta_{G(B)} = \varphi_{G(B),B}(\varepsilon_B) = 1_{G(B)}$이다. [[whiskering-and-interchange|위스커링과 교환 법칙]]의 정의에 의해 $(\varepsilon F \circ F\eta)_A = \varepsilon_{F(A)} \circ F(\eta_A)$이고 $(G\varepsilon \circ \eta G)_B = G(\varepsilon_B) \circ \eta_{G(B)}$이므로, 이것이 삼각 항등식이다.

(4) $g \in \mathscr{B}(F(A), B)$이면 $G(g) \in \mathscr{A}(G(F(A)), G(B))$이고 $\eta_A \in \mathscr{A}(A, G(F(A)))$이므로 $\varphi_{A,B}(g) \in \mathscr{A}(A, G(B))$이다. $f \in \mathscr{A}(A, G(B))$마다 $\theta_{A,B}(f) = \varepsilon_B \circ F(f) \in \mathscr{B}(F(A), B)$로 둔다. $\varepsilon$의 $g$에서의 자연성 네모 $g \circ \varepsilon_{F(A)} = \varepsilon_B \circ F(G(g))$와 첫째 삼각 항등식에 의해
$$
\begin{aligned}
&\theta_{A,B}(\varphi_{A,B}(g)) \\
&\quad = \varepsilon_B \circ F(G(g)) \circ F(\eta_A) \\
&\quad = g \circ \varepsilon_{F(A)} \circ F(\eta_A) = g
\end{aligned}
$$
이다. 첫 등호는 (F2)이다. $\eta$의 $f$에서의 자연성 네모 $G(F(f)) \circ \eta_A = \eta_{G(B)} \circ f$와 둘째 삼각 항등식에 의해
$$
\begin{aligned}
&\varphi_{A,B}(\theta_{A,B}(f)) \\
&\quad = G(\varepsilon_B) \circ G(F(f)) \circ \eta_A \\
&\quad = G(\varepsilon_B) \circ \eta_{G(B)} \circ f = f
\end{aligned}
$$
이다. 따라서 $\varphi_{A,B}$는 전단사이고 $\theta_{A,B}$가 그 역함수이다([[inverse-function|역함수]]). 이것이 전단사 조건이다. $B$에 대한 자연성은 (F2)에 의해 $\varphi_{A,B'}(q \circ g) = G(q) \circ G(g) \circ \eta_A = G(q) \circ \varphi_{A,B}(g)$이다. $A$에 대한 자연성은 $p \in \mathscr{A}(A', A)$에서 $\eta$의 자연성 네모 $G(F(p)) \circ \eta_{A'} = \eta_A \circ p$에 의해
$$
\begin{aligned}
&\varphi_{A',B}(g \circ F(p)) \\
&\quad = G(g) \circ G(F(p)) \circ \eta_{A'} \\
&\quad = G(g) \circ \eta_A \circ p \\
&\quad = \varphi_{A,B}(g) \circ p
\end{aligned}
$$
이다. 단위는 $\varphi_{A,F(A)}(1_{F(A)}) = G(1_{F(A)}) \circ \eta_A = \eta_A$이고((F3)), 쌍대단위는 $\theta_{G(B),B}(1_{G(B)}) = \varepsilon_B \circ F(1_{G(B)}) = \varepsilon_B$이다.

(5) 수반 전체는 [[adjunction|수반 함자]]의 (1)에 의해 집합이다. (1)과 (3)에 의해 이 대응의 값은 삼각 항등식을 만족하는 쌍이다. 두 수반 $\varphi$, $\varphi'$의 단위가 같으면 (2)의 첫째 식에 의해 모든 $g$에서 $\varphi_{A,B}(g) = \varphi'_{A,B}(g)$이므로 $\varphi = \varphi'$이다. 쌍대단위가 같으면 (2)의 둘째 식에 의해 $\varphi_{A,B}^{-1} = \varphi'^{-1}_{A,B}$이므로 역함수를 다시 취해 $\varphi_{A,B} = \varphi'_{A,B}$이다. 특히 대응은 단사이다. (4)에 의해 삼각 항등식을 만족하는 쌍 $(\eta, \varepsilon)$은 (4)의 $\varphi$의 단위와 쌍대단위의 쌍이므로 대응은 전사이고, 역함수는 $(\eta, \varepsilon)$을 (4)의 $\varphi$로 보낸다.

(6) $F \dashv G$이면 수반 $\varphi$가 있고, (1)과 (3)에 의해 그 단위와 쌍대단위가 그런 쌍이다. 거꾸로 그런 쌍이 있으면 (4)에 의해 수반이 있다.

(7) (i) [[equivalence-criterion|범주의 동치의 판정]]의 (1)의 (i)에 의해 $F$는 충실하고 충만하며 $(G_{\mathrm{Ob}}, \varepsilon)$은 $F$의 본질적 전사의 증인이다. 같은 항목의 (1)의 (ii)에 의해 그 항목의 (2)의 (i)에서 이 증인으로 정해지는 함자는 $G$이고, (2)의 (ii)에 의해 $\eta' : 1_{\mathscr{A}} \to G \circ F$는 자연 동형이며, (2)의 (iii)에 의해 $(\eta', \varepsilon)$은 삼각 항등식을 만족한다. 따라서 (4)에 의해 $\varphi_{A,B}(g) = G(g) \circ \eta'_A$는 단위가 $\eta'$, 쌍대단위가 $\varepsilon$인 수반이다. 쌍대단위가 $\varepsilon$인 수반이 둘이면 (5)에 의해 같다.

(ii) $\eta$가 (i)의 수반의 단위이면 (3)에 의해 $(\eta, \varepsilon)$은 삼각 항등식을 만족한다. 거꾸로 $(\eta, \varepsilon)$이 삼각 항등식을 만족하면 (4)에 의해 단위가 $\eta$이고 쌍대단위가 $\varepsilon$인 수반이 있고, (i)의 유일성에 의해 그것은 (i)의 수반이므로 그 단위 $\eta'$은 $\eta$와 같다.

(iii) [[equivalence-of-categories|범주의 동치]]의 (3)에 의해 $(G, F, \varepsilon^{-1}, \eta^{-1})$은 $\mathscr{B}$와 $\mathscr{A}$ 사이의 동치이다. 여기에 (i)을 쓰면 $G \dashv F$이다.
:::

## 예시와 반례

:::example[덧셈 모노이드 ℤ 의 범주에서 단위와 쌍대단위]
[[adjunction|수반 함자]]의 예시 '덧셈 모노이드 ℤ 의 범주에서 항등 함자의 수반'의 수반 $\varphi(g) = g + c$를 봅니다. 대상은 $0$ 하나이고 $1_0 = 0$이므로, 단위의 성분은 $\eta_0 = \varphi(0) = c$이고 쌍대단위의 성분은 $\varepsilon_0 = \varphi^{-1}(0) = -c$입니다. 함자가 모두 항등 함자이므로 첫째 삼각 항등식은 $\varepsilon_0 \circ \eta_0 = -c + c = 0 = 1_0$이고, 둘째도 같은 식입니다. (2)의 첫째 식은 $\varphi(g) = g + \eta_0 = g + c$로 정의와 맞습니다.
:::

:::example[시작 대상에서 나가는 사상들이 이루는 쌍대단위]
[[adjunction|수반 함자]]의 (5)의 $\mathscr{D}$, $K$, $J_C$에서 $C$가 $\mathscr{C}$의 시작 대상이라 하고, $J_C$와 $K$ 사이의 하나뿐인 수반을 $\varphi$라 합시다. 단위의 성분은 $\eta_x = \varphi_{x,C}(1_C)$이고 $\mathscr{D}(x, x)$의 원소이므로 $(x, x) = 1_x$입니다. 쌍대단위의 성분 $\varepsilon_B = \varphi_{x,B}^{-1}(1_x)$는 $\mathscr{C}(C, B)$의 원소, 곧 $C$에서 $B$로 가는 하나뿐인 사상입니다. 첫째 삼각 항등식은 $\varepsilon_C \circ J_C(1_x) = \varepsilon_C = 1_C$이고, 이것은 $\mathscr{C}(C, C)$의 원소가 $1_C$ 하나라는 것([[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (1))과 같습니다.
:::

:::counterexample[성분이 1 인 두 자연 동형으로 만든 동치]
덧셈 모노이드 $(\mathbb{Z}, +)$의 범주 $\mathscr{C}_{\mathbb{Z}}$에서 $F = G = 1_{\mathscr{C}_{\mathbb{Z}}}$로 두고, 하나뿐인 성분이 $1$인 함수를 $\eta$와 $\varepsilon$으로 둡니다. 자연성 네모는 $q + 1 = 1 + q$이므로 성립하고, $1$은 역원 $-1$을 가지므로 $\mathscr{C}_{\mathbb{Z}}$의 동형사상입니다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (6)). 따라서 $\eta$, $\varepsilon$은 자연 동형이고 $(F, G, \eta, \varepsilon)$은 동치입니다. 그러나 $\varepsilon_0 \circ \eta_0 = 1 + 1 = 2$는 $1_0 = 0$이 아니므로 $(\eta, \varepsilon)$은 삼각 항등식을 만족하지 않고, (3)에 의해 $\eta$와 $\varepsilon$은 어떤 수반의 단위와 쌍대단위의 쌍도 아닙니다. (7)이 주는 수반은 쌍대단위가 $\varepsilon_0 = 1$인 $\varphi(g) = g - 1$이고, 그 단위는 $\eta'_0 = -1$입니다.
:::

## 확인 질문

:::check[F ⊣ G 인 수반의 쌍대단위의 성분이 모두 항등사상이면 F ∘ G = 1_ℬ 인가?]
그렇습니다. $\varepsilon_B \in \mathscr{B}(F(G(B)), B)$가 항등사상이면 정의역과 공역이 같으므로 $F(G(B)) = B$입니다. $q \in \mathscr{B}(B, B')$에서 쌍대단위의 자연성 네모 $q \circ \varepsilon_B = \varepsilon_{B'} \circ F(G(q))$는 $q = F(G(q))$가 됩니다. 따라서 $F \circ G$와 $1_{\mathscr{B}}$는 대상의 값과 사상의 값이 모두 같습니다.
:::

:::check[예시 '덧셈 모노이드 ℤ 의 범주에서 단위와 쌍대단위'에서 단위의 성분이 5 인 수반은 몇 개인가?]
하나입니다. (5)에 의해 수반은 단위로 정해지고, $\eta_0 = c = 5$이므로 $\varphi(g) = g + 5$뿐입니다. 그 쌍대단위의 성분은 $-5$입니다.
:::
