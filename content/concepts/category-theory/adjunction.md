---
title: 수반 함자
title_en: Adjoint Functors
aliases: [수반, 수반 쌍, 왼쪽 수반 함자, 오른쪽 수반 함자, 왼쪽 수반, 오른쪽 수반, adjunction, adjoint functor, left adjoint, right adjoint]
kind: definition
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 반대 방향의 두 함자 F와 G 사이의 수반은 F(A)에서 B로의 사상과 A에서 G(B)로의 사상을 짝짓는 전단사의 족으로, 양쪽에서 사상을 합성하는 것과 어울리는 것이다. 수반이 있으면 F를 G의 왼쪽 수반 함자, G를 F의 오른쪽 수반 함자라 한다. 두 자연성 식을 식 하나로 바꿀 수 있고, 반대 범주로 옮기면 왼쪽과 오른쪽이 바뀐다. 대상 하나인 이산 범주로 가는 함자가 왼쪽 수반 함자를 갖는 것은 정확히 시작 대상이 있을 때이다.
requires: [function, injective-surjective-bijective, inverse-function, cartesian-product, power-set, monoid, category, functor, opposite-and-product-category, small-categories-as-structures, initial-and-terminal-objects, categories-of-structures]
sources:
  - ref: leinster-basic-category-theory
    loc: 2.1절 Definition and examples, Definition 2.1.1, pp.41–42 (bct.txt:1997–2026), Remarks 2.1.2, pp.42–43 (bct.txt:2027–2064), Example 2.1.9, p.49 (bct.txt:2319–2325), Remark 2.1.10, p.49 (bct.txt:2326–2330), 연습문제 2.1.13, p.49 (bct.txt:2352), 연습문제 2.1.14, p.50 (bct.txt:2355–2360), Definition 2.1.7 뒤 문단, p.48 (bct.txt:2304–2308). 2.2절 Adjunctions via units and counits 첫머리, pp.50–51 (bct.txt:2390–2423). 2.3절 Adjunctions via initial objects, 연습문제 2.3.8, p.63 (bct.txt:3003–3004)
    checked: original
    note: "정의는 출처 Definition 2.1.1(pp.41–42)의 것이다. 출처는 F 가 G 의 왼쪽 수반이라는 것을 'B(F(A), B) ≅ A(A, G(B)) naturally in A ∈ A and B ∈ B' 로 정의하고 F ⊣ G 로 쓰며, 'An adjunction between F and G is a choice of natural isomorphism (2.1)' 이라 한다. 이 항목도 수반을 정해 둔 자료 φ 로, F ⊣ G 를 그런 자료가 있다는 것으로 둔다. 출처는 대응을 양쪽 모두 가로줄(g 의 짝을 ḡ, f 의 짝을 f̄)로 쓰고 자연성을 식 (2.2)(q ∘ g 의 가로줄이 G(q) ∘ ḡ 와 같다)와 식 (2.3)(f ∘ p 의 가로줄이 f̄ ∘ F(p) 와 같다)으로 적는다. 이 항목의 B 에 대한 자연성은 식 (2.2)이고, A 에 대한 자연성은 식 (2.3)을 φ 쪽으로 옮겨 적은 것이며, 출처의 꼴 그대로의 식 (2.3)은 (2)의 둘째 식이다. 출처 Remarks 2.1.2(a)는 자연성 공리가 두 함자가 자연 동형이라는 말이라는 것을 4장에서 보인다고 하고, 이 항목은 그 함자들을 쓰지 않고 두 식으로만 정의한다. Remarks 2.1.2(d)는 왼쪽 수반이 동형을 빼고 하나뿐이라는 것을 Example 4.3.13 에서 증명한다고 적는다. (3)은 연습문제 2.1.14(p.50)이다. 연습문제는 (2.2)와 (2.3)을 식 하나(G(q) ∘ f ∘ p 의 가로줄이 q ∘ f̄ ∘ F(p) 와 같다)로 바꿀 수 있음을 보이라고 하고, (3)은 같은 식을 φ 쪽으로 적은 것이다. (4)는 출처 Remark 2.1.10(p.49)이 'the concepts of left and right adjoint are dual to one another' 라고 괄호 안에 적은 것을 반대 범주의 수반으로 진술한 것이다. (5)는 출처 Example 2.1.9(p.49)이다. 출처는 범주 A 에서 1 로의 함자가 하나뿐이고 1 에서 A 로의 함자는 A 의 대상과 같다고 보아, A → 1 의 왼쪽 수반이 정확히 시작 대상이고 오른쪽 수반이 정확히 끝 대상이라고 적으며, 확인은 적지 않는다. 출처의 1 은 대상 하나와 사상 하나인 범주(Definition 2.1.7 바로 뒤, p.48)이고, (5)는 그것을 원소 하나인 집합 위의 이산 범주로 두었다. (5)는 수반이 하나뿐이라는 것을 덧붙인다. 예시 '집합의 범주에서 원소 하나인 이산 범주로 가는 함자'의 두 사실(∅ 은 시작 대상, 원소 하나인 집합은 끝 대상)은 출처 Definition 2.1.7 뒤 문단(p.48)의 'the empty set is initial in Set' 과 'The one-element set is terminal in Set' 이고, 그 예는 이것을 Example 2.1.9 의 수반으로 본 것이다. 예시 '덧셈 모노이드 ℤ 의 범주에서 항등 함자의 수반'과 반례 '부호를 바꾸는 전단사'는 출처 연습문제 2.3.8(p.63) 'What can be said about adjunctions between groups (regarded as one-object categories)?' 이 묻는 경우의 하나(군 (ℤ, +) 에서 자기 자신으로의 항등 함자)를 본 것이다. 예시 '이산 범주 사이의 수반'은 출처 연습문제 2.1.13(p.49) 'What can be said about adjunctions between discrete categories?' 의 답이다. 단위와 쌍대단위는 출처 2.2절 첫머리(p.51)의 것이고 이 사이트에서는 unit-counit-and-triangle-identities 에서 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$, 합성, 항등사상, 빈 범주는 [[category|범주]]의 것이고, 함자와 (F1)–(F3), $F^{\mathrm{op}}$은 [[functor|함자]]의 것이며, 반대 범주 $\mathscr{A}^{\mathrm{op}}$와 그 합성 $\circ^{\mathrm{op}}$은 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 시작 대상과 끝 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 것이고, 이산 범주는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이다. 함수, 전단사, 역함수, 곱집합, 멱집합 $\mathscr{P}(X)$는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역함수]], [[cartesian-product|곱집합]], [[power-set|멱집합]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$는 범주이고 $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{A}$는 함자이다.

**수반.** 정의역이 $\operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}$인 함수 $\varphi$의 $(A, B)$에서의 값을 $\varphi_{A,B}$로 쓴다. $\varphi$가 $F$와 $G$ 사이의 **수반**(adjunction)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (**전단사 조건**) 모든 $A \in \operatorname{Ob}\mathscr{A}$와 $B \in \operatorname{Ob}\mathscr{B}$에서 $\varphi_{A,B}$는 $\mathscr{B}(F(A), B)$에서 $\mathscr{A}(A, G(B))$로의 전단사이다.
- (**$B$에 대한 자연성**) 모든 $A \in \operatorname{Ob}\mathscr{A}$, $B, B' \in \operatorname{Ob}\mathscr{B}$, $g \in \mathscr{B}(F(A), B)$, $q \in \mathscr{B}(B, B')$에서 $\varphi_{A,B'}(q \circ g) = G(q) \circ \varphi_{A,B}(g)$이다.
- (**$A$에 대한 자연성**) 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$, $B \in \operatorname{Ob}\mathscr{B}$, $p \in \mathscr{A}(A', A)$, $g \in \mathscr{B}(F(A), B)$에서 $\varphi_{A',B}(g \circ F(p)) = \varphi_{A,B}(g) \circ p$이다.

$B$에 대한 자연성과 $A$에 대한 자연성을 함께 $\varphi$의 **자연성**이라 한다. $\varphi$가 $F$와 $G$ 사이의 수반이면 세쌍 $(F, G, \varphi)$를 $\mathscr{A}$와 $\mathscr{B}$ 사이의 **수반 쌍**이라 한다. $F$와 $G$ 사이의 수반이 하나라도 있을 때 $F$를 $G$의 **왼쪽 수반 함자**(left adjoint), $G$를 $F$의 **오른쪽 수반 함자**(right adjoint)라 하고 $F \dashv G$로 쓴다. 함자 $G : \mathscr{B} \to \mathscr{A}$가 **왼쪽 수반 함자를 갖는다**는 것은 $F \dashv G$인 함자 $F : \mathscr{A} \to \mathscr{B}$가 있다는 뜻이고, 함자 $F$가 **오른쪽 수반 함자를 갖는다**는 것도 같은 식으로 정한다.

수반은 함수 $\varphi$를 정해 둔 자료이다. $F \dashv G$는 그런 자료가 하나라도 있다는 뜻이고, 그 자료를 고르는 방법을 뜻하지 않는다.

다음이 성립한다.

1. (수반 전체의 집합) $F$와 $G$ 사이의 수반은 함수 $\operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B} \to \mathscr{P}(\operatorname{Mor}\mathscr{B} \times \operatorname{Mor}\mathscr{A})$이다. 따라서 $F$와 $G$ 사이의 수반 전체는 집합이다.
2. (역방향의 자연성) $\varphi$가 전단사 조건을 만족한다고 하자. $\varphi_{A,B}$의 역함수를 $\varphi_{A,B}^{-1}$로 쓴다.
   - (i) $B$에 대한 자연성은 다음과 같은 말이다: 모든 $A$, $B$, $B'$, $f \in \mathscr{A}(A, G(B))$, $q \in \mathscr{B}(B, B')$에서 $\varphi_{A,B'}^{-1}(G(q) \circ f) = q \circ \varphi_{A,B}^{-1}(f)$이다.
   - (ii) $A$에 대한 자연성은 다음과 같은 말이다: 모든 $A$, $A'$, $B$, $p \in \mathscr{A}(A', A)$, $f \in \mathscr{A}(A, G(B))$에서 $\varphi_{A',B}^{-1}(f \circ p) = \varphi_{A,B}^{-1}(f) \circ F(p)$이다.
3. (자연성을 식 하나로) 전단사 조건을 만족하는 $\varphi$가 $F$와 $G$ 사이의 수반인 것은 정확히 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$, $B, B' \in \operatorname{Ob}\mathscr{B}$, $p \in \mathscr{A}(A', A)$, $g \in \mathscr{B}(F(A), B)$, $q \in \mathscr{B}(B, B')$에서
   $$
   \begin{aligned}
   &\varphi_{A',B'}(q \circ g \circ F(p)) \\
   &\quad = G(q) \circ \varphi_{A,B}(g) \circ p
   \end{aligned}
   $$
   일 때이다.
4. (반대 범주) $\varphi$가 $F$와 $G$ 사이의 수반이라 하자. $(B, A) \in \operatorname{Ob}\mathscr{B} \times \operatorname{Ob}\mathscr{A}$에서의 값이 $\varphi_{A,B}^{-1}$인 함수를 $\psi$로 쓰면, $\psi$는 $G^{\mathrm{op}} : \mathscr{B}^{\mathrm{op}} \to \mathscr{A}^{\mathrm{op}}$와 $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$ 사이의 수반이다. 따라서 $F \dashv G$인 것은 정확히 $G^{\mathrm{op}} \dashv F^{\mathrm{op}}$일 때이다.
5. (시작 대상과 끝 대상) $\mathscr{C}$가 범주이고 $x$가 대상이며, $\mathscr{D}$가 $\{x\}$ 위의 이산 범주라 하자. 곧 $\operatorname{Ob}\mathscr{D} = \{x\}$이고 $\operatorname{Mor}\mathscr{D} = \{(x, x)\}$이며 $1_x = (x, x)$이다.
   - (i) 모든 대상을 $x$로, 모든 사상을 $(x, x)$로 보내는 두 함수의 순서쌍 $K$는 함자 $\mathscr{C} \to \mathscr{D}$이고, $\mathscr{C}$에서 $\mathscr{D}$로의 함자는 $K$뿐이다. $C \in \operatorname{Ob}\mathscr{C}$이면 $x$를 $C$로, $(x, x)$를 $1_C$로 보내는 두 함수의 순서쌍 $J_C$는 함자 $\mathscr{D} \to \mathscr{C}$이고, $\mathscr{D}$에서 $\mathscr{C}$로의 함자는 모두 정확히 하나의 $C \in \operatorname{Ob}\mathscr{C}$에 대한 $J_C$이다.
   - (ii) $J_C \dashv K$인 것은 정확히 $C$가 $\mathscr{C}$의 시작 대상일 때이고, 이때 $J_C$와 $K$ 사이의 수반은 하나뿐이다. 따라서 $K$가 왼쪽 수반 함자를 갖는 것은 정확히 $\mathscr{C}$에 시작 대상이 있을 때이다.
   - (iii) $K \dashv J_C$인 것은 정확히 $C$가 $\mathscr{C}$의 끝 대상일 때이고, 이때 $K$와 $J_C$ 사이의 수반은 하나뿐이다. 따라서 $K$가 오른쪽 수반 함자를 갖는 것은 정확히 $\mathscr{C}$에 끝 대상이 있을 때이다.
:::

:::english
Let $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{A}$ be functors. An **adjunction** between $F$ and $G$ is a function $\varphi$ on $\operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}$ such that (bijection condition) each $\varphi_{A,B}$ is a bijection $\mathscr{B}(F(A), B) \to \mathscr{A}(A, G(B))$; (naturality in $B$) $\varphi_{A,B'}(q \circ g) = G(q) \circ \varphi_{A,B}(g)$; (naturality in $A$) $\varphi_{A',B}(g \circ F(p)) = \varphi_{A,B}(g) \circ p$. The triple $(F, G, \varphi)$ is then an **adjoint pair**. If an adjunction exists, $F$ is **left adjoint** to $G$, $G$ is **right adjoint** to $F$, and we write $F \dashv G$. An adjunction is a chosen piece of data; $F \dashv G$ only says that one exists.

1. The adjunctions between $F$ and $G$ form a set.
2. Given the bijection condition, naturality in $B$ and naturality in $A$ are equivalent to $\varphi^{-1}(G(q) \circ f) = q \circ \varphi^{-1}(f)$ and $\varphi^{-1}(f \circ p) = \varphi^{-1}(f) \circ F(p)$ respectively.
3. Given the bijection condition, $\varphi$ is an adjunction if and only if $\varphi(q \circ g \circ F(p)) = G(q) \circ \varphi(g) \circ p$ for all $p$, $g$, $q$.
4. If $\varphi$ is an adjunction, then $\psi_{B,A} = \varphi_{A,B}^{-1}$ is an adjunction between $G^{\mathrm{op}}$ and $F^{\mathrm{op}}$; hence $F \dashv G$ if and only if $G^{\mathrm{op}} \dashv F^{\mathrm{op}}$.
5. Let $\mathscr{D}$ be the discrete category on $\{x\}$. The unique functor $K : \mathscr{C} \to \mathscr{D}$ has a left adjoint if and only if $\mathscr{C}$ has an initial object, and a right adjoint if and only if $\mathscr{C}$ has a terminal object: the functor $J_C : \mathscr{D} \to \mathscr{C}$ picking $C$ satisfies $J_C \dashv K$ exactly when $C$ is initial and $K \dashv J_C$ exactly when $C$ is terminal, and in each case the adjunction is unique.
:::

## 직관

$F \dashv G$는 "$F(A)$에서 $B$로 가는 사상과 $A$에서 $G(B)$로 가는 사상이 정확히 짝지어진다"는 말입니다. 한쪽 범주에서 사상을 하나 고르는 일이 다른 쪽 범주에서 사상을 하나 고르는 일과 같아지는 것입니다. 다만 대상의 쌍 $(A, B)$마다 아무렇게나 전단사를 정하면 안 되고, 그 전단사가 사상의 합성과 어울려야 합니다. $B$에 대한 자연성은 $B$ 쪽에서 $q$를 뒤에 붙이는 일과 어울린다는 것이고, $A$에 대한 자연성은 $A$ 쪽에서 $p$를 앞에 붙이는 일과 어울린다는 것입니다. (3)은 두 일을 한꺼번에 해도 된다는 것입니다.

자연성 조건이 빠지면 수반이 아닙니다. 아래 예시와 반례가 보이듯 덧셈 모노이드 $\mathbb{Z}$의 범주에서 정수 $c$를 더하는 함수는 수반이지만, 부호를 바꾸는 함수는 전단사인데도 수반이 아닙니다. 같은 예에서 수반이 정수 $c$마다 하나씩 있으므로, 수반은 $F$와 $G$만으로 정해지지 않을 수 있고, 그래서 $\varphi$까지 적어 두는 자료입니다.

두 쪽의 역할은 대칭이 아닙니다. 왼쪽 수반 함자 $F$는 사상 집합의 첫째 자리에, 오른쪽 수반 함자 $G$는 둘째 자리에 나타납니다. (4)는 반대 범주로 옮기면 사상의 방향이 모두 바뀌어 두 자리가 바뀐다는 것이고, 그래서 왼쪽 수반 함자에 대한 결과를 반대 범주에 쓰면 오른쪽 수반 함자에 대한 결과가 됩니다.

(5)는 시작 대상도 수반으로 말할 수 있다는 것입니다. 대상 하나와 사상 하나뿐인 범주 $\mathscr{D}$에서는 사상 집합 $\mathscr{D}(x, K(B))$의 원소가 늘 하나이므로, $J_C \dashv K$의 전단사 $\mathscr{C}(C, B) \to \mathscr{D}(x, x)$가 있다는 것은 $\mathscr{C}(C, B)$의 원소가 하나라는 것과 같습니다. 모든 $B$에서 그렇다는 것이 곧 $C$가 시작 대상이라는 정의입니다. $\mathscr{C}$가 빈 범주이면 $\mathscr{D}$에서 $\mathscr{C}$로의 함자가 없어서([[functor|함자]]의 (7)) $K$는 왼쪽 수반 함자를 갖지 않고, 빈 범주에는 시작 대상도 없으므로 (5)의 (ii)와 맞습니다.

:::remark[(1)–(4)의 증명]
(1) $\varphi_{A,B}$는 $\mathscr{B}(F(A), B)$에서 $\mathscr{A}(A, G(B))$로의 함수이므로 곱집합 $\mathscr{B}(F(A), B) \times \mathscr{A}(A, G(B))$의 부분집합이고, 따라서 $\operatorname{Mor}\mathscr{B} \times \operatorname{Mor}\mathscr{A}$의 부분집합, 곧 $\mathscr{P}(\operatorname{Mor}\mathscr{B} \times \operatorname{Mor}\mathscr{A})$의 원소이다. 수반 전체는 집합 $\mathscr{P}\bigl((\operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}) \times \mathscr{P}(\operatorname{Mor}\mathscr{B} \times \operatorname{Mor}\mathscr{A})\bigr)$의 부분집합이다.

(2) (i) $B$에 대한 자연성을 가정하고 $f \in \mathscr{A}(A, G(B))$, $q \in \mathscr{B}(B, B')$이라 하자. $g = \varphi_{A,B}^{-1}(f)$로 두면 $B$에 대한 자연성에 의해 $\varphi_{A,B'}(q \circ g) = G(q) \circ f$이고, 양쪽에 $\varphi_{A,B'}^{-1}$을 쓰면 $q \circ \varphi_{A,B}^{-1}(f) = \varphi_{A,B'}^{-1}(G(q) \circ f)$이다. 거꾸로 역방향의 식을 가정하고 $g \in \mathscr{B}(F(A), B)$라 하자. $f = \varphi_{A,B}(g)$로 두면 $\varphi_{A,B'}^{-1}(G(q) \circ \varphi_{A,B}(g)) = q \circ g$이고, 양쪽에 $\varphi_{A,B'}$을 쓰면 $B$에 대한 자연성이다. (ii)도 같다. $A$에 대한 자연성을 가정하고 $g = \varphi_{A,B}^{-1}(f)$로 두면 $\varphi_{A',B}(g \circ F(p)) = f \circ p$이므로 $\varphi_{A',B}^{-1}(f \circ p) = \varphi_{A,B}^{-1}(f) \circ F(p)$이고, 거꾸로도 $f = \varphi_{A,B}(g)$로 두어 $\varphi_{A',B}$를 쓰면 된다.

(3) $\varphi$가 수반이면 $A$에 대한 자연성을 $q \circ g \in \mathscr{B}(F(A), B')$에 쓰고 이어서 $B$에 대한 자연성을 쓰면
$$
\begin{aligned}
&\varphi_{A',B'}(q \circ g \circ F(p)) \\
&\quad = \varphi_{A,B'}(q \circ g) \circ p \\
&\quad = G(q) \circ \varphi_{A,B}(g) \circ p
\end{aligned}
$$
이다. 거꾸로 이 식이 성립하면, $A' = A$, $p = 1_A$로 두면 (F3)에 의해 $F(1_A) = 1_{F(A)}$이므로 $B$에 대한 자연성이 나오고, $B' = B$, $q = 1_B$로 두면 $G(1_B) = 1_{G(B)}$이므로 $A$에 대한 자연성이 나온다.

(4) [[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)에 의해 $\mathscr{A}^{\mathrm{op}}(G^{\mathrm{op}}(B), A) = \mathscr{A}(A, G(B))$이고 $\mathscr{B}^{\mathrm{op}}(B, F^{\mathrm{op}}(A)) = \mathscr{B}(F(A), B)$이므로, $\psi_{B,A} = \varphi_{A,B}^{-1}$는 $\mathscr{A}^{\mathrm{op}}(G^{\mathrm{op}}(B), A)$에서 $\mathscr{B}^{\mathrm{op}}(B, F^{\mathrm{op}}(A))$로의 전단사이다. 이것이 $G^{\mathrm{op}}$와 $F^{\mathrm{op}}$ 사이의 수반의 전단사 조건이다. 그 $B$에 대한 자연성은 $\mathscr{A}^{\mathrm{op}}$의 사상 $p \in \mathscr{A}^{\mathrm{op}}(A, A') = \mathscr{A}(A', A)$와 $f \in \mathscr{A}^{\mathrm{op}}(G^{\mathrm{op}}(B), A)$에 대한 식 $\psi_{B,A'}(p \circ^{\mathrm{op}} f) = F^{\mathrm{op}}(p) \circ^{\mathrm{op}} \psi_{B,A}(f)$이고, $\circ^{\mathrm{op}}$을 풀면 $\varphi_{A',B}^{-1}(f \circ p) = \varphi_{A,B}^{-1}(f) \circ F(p)$, 곧 (2)의 (ii)이다. 그 $A$에 대한 자연성은 $q \in \mathscr{B}^{\mathrm{op}}(B', B) = \mathscr{B}(B, B')$에 대한 식 $\psi_{B',A}(f \circ^{\mathrm{op}} G^{\mathrm{op}}(q)) = \psi_{B,A}(f) \circ^{\mathrm{op}} q$이고, 풀면 $\varphi_{A,B'}^{-1}(G(q) \circ f) = q \circ \varphi_{A,B}^{-1}(f)$, 곧 (2)의 (i)이다. 따라서 $F \dashv G$이면 $G^{\mathrm{op}} \dashv F^{\mathrm{op}}$이다. 거꾸로 $G^{\mathrm{op}} \dashv F^{\mathrm{op}}$이면 방금 보인 것을 $\mathscr{B}^{\mathrm{op}}$, $\mathscr{A}^{\mathrm{op}}$와 두 함자에 쓰고, 같은 항목의 (2)의 $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$와 [[functor|함자]]의 (5)의 $(F^{\mathrm{op}})^{\mathrm{op}} = F$를 쓰면 $F \dashv G$이다.
:::

:::remark[(5)의 증명]
(i) $\mathscr{D}$의 사상은 $(x, x)$ 하나이고 그 정의역과 공역은 $x$이며 $(x, x) \circ (x, x) = (x, x)$이다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 정의). 따라서 $K$는 (F1)–(F3)을 만족한다. $\mathscr{C}$에서 $\mathscr{D}$로의 함자는 대상의 값이 $x$, 사상의 값이 $(x, x)$일 수밖에 없으므로 $K$뿐이다. $J_C$는 $\operatorname{dom} 1_C = \operatorname{cod} 1_C = C$이고 $1_C \circ 1_C = 1_C$이므로 함자이다. $H : \mathscr{D} \to \mathscr{C}$가 함자이면 $C = H(x)$로 두고 (F3)에 의해 $H((x, x)) = H(1_x) = 1_C$이므로 $H = J_C$이고, $J_C(x) = C$이므로 이런 $C$는 하나뿐이다.

(ii) $J_C$와 $K$ 사이의 수반은 정의역이 $\{x\} \times \operatorname{Ob}\mathscr{C}$인 함수 $\varphi$로서 $\varphi_{x,B}$가 $\mathscr{C}(C, B)$에서 $\mathscr{D}(x, x) = \{(x, x)\}$로의 전단사이고 $B$에 대한 자연성과 $A$에 대한 자연성을 만족하는 것이다. $B$에 대한 자연성의 두 쪽은 $\mathscr{D}(x, x)$의 원소이므로 늘 같다. $A$에 대한 자연성의 $p$는 $\mathscr{D}(x, x)$의 원소, 곧 $1_x$이고 $J_C(1_x) = 1_C$이므로 $A$에 대한 자연성의 두 쪽은 둘 다 $\varphi_{x,B}(g)$이다. 따라서 수반은 정확히 모든 $\varphi_{x,B}$가 전단사인 $\varphi$이다. 원소 하나인 집합으로의 함수는 모든 값이 $(x, x)$인 것 하나뿐이고, 그것이 전단사인 것은 정확히 $\mathscr{C}(C, B)$의 원소가 하나일 때이다. 따라서 수반이 있는 것은 정확히 모든 $B$에서 $\mathscr{C}(C, B)$의 원소가 하나일 때, 곧 $C$가 시작 대상일 때이고, 그때 수반은 이 함수들로 이루어진 $\varphi$ 하나뿐이다. 마지막 문장은 (i)에 의해 $\mathscr{D}$에서 $\mathscr{C}$로의 함자가 모두 $J_C$ 꼴이라는 것에서 나온다.

(iii) $K$와 $J_C$ 사이의 수반은 정의역이 $\operatorname{Ob}\mathscr{C} \times \{x\}$인 함수 $\varphi$로서 $\varphi_{A,x}$가 $\mathscr{D}(x, x)$에서 $\mathscr{C}(A, C)$로의 전단사이고 $B$에 대한 자연성과 $A$에 대한 자연성을 만족하는 것이다. $B$에 대한 자연성의 $q$는 $1_x$이고 $J_C(1_x) = 1_C$이므로 $B$에 대한 자연성의 두 쪽은 둘 다 $\varphi_{A,x}(g)$이다. $A$에 대한 자연성의 두 쪽은 $\mathscr{C}(A', C)$의 원소이다. 원소 하나인 집합 $\mathscr{D}(x, x)$에서의 전단사가 있으면 $\mathscr{C}(A', C)$의 원소는 하나이므로 $A$에 대한 자연성의 두 쪽은 같다. 원소 하나인 집합에서 $\mathscr{C}(A, C)$로의 전단사가 있는 것은 정확히 $\mathscr{C}(A, C)$의 원소가 하나일 때이고, 그때 전단사는 $(x, x)$를 그 원소로 보내는 것 하나뿐이다. 나머지는 (ii)와 같다.
:::

## 예시와 반례

:::example[덧셈 모노이드 ℤ 의 범주에서 항등 함자의 수반]
[[monoid|모노이드]]의 (2)의 (i)의 모노이드 $(\mathbb{Z}, +)$가 정하는 범주 $\mathscr{C}_{\mathbb{Z}}$는 대상이 항등원 $0$ 하나이고, 사상의 집합이 $\mathbb{Z}$이며, 합성이 $a \circ b = a + b$이고, $1_0 = 0$입니다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (5)). $F$와 $G$를 둘 다 항등 함자 $1_{\mathscr{C}_{\mathbb{Z}}}$로 두면, 둘 사이의 수반은 정의역이 $\{(0, 0)\}$인 함수 $\varphi$이고 $\varphi_{0,0}$은 $\mathbb{Z}$에서 $\mathbb{Z}$로의 함수입니다. 이것을 $\varphi$로 줄여 씁니다.

$\varphi$가 수반이면 $B$에 대한 자연성에 $g = 0$을 넣어 모든 정수 $q$에서 $\varphi(q) = \varphi(q + 0) = q + \varphi(0)$입니다. 거꾸로 정수 $c$를 정하고 $\varphi(g) = g + c$로 두면 $\varphi$는 전단사이고(역함수는 $c$를 빼는 함수), $\varphi(q + g) = q + (g + c)$, $\varphi(g + p) = (g + c) + p$이므로 $B$에 대한 자연성과 $A$에 대한 자연성이 성립합니다. 따라서 $1_{\mathscr{C}_{\mathbb{Z}}}$와 $1_{\mathscr{C}_{\mathbb{Z}}}$ 사이의 수반은 정확히 정수 $c$를 더하는 함수들이고, 정수마다 하나씩 있습니다. 같은 두 함자 사이에도 수반이 여럿일 수 있습니다.
:::

:::example[집합의 범주에서 원소 하나인 이산 범주로 가는 함자]
$\mathfrak{U}$가 집합이고 $\mathscr{C} = \mathbf{Set}_{\mathfrak{U}}$([[categories-of-structures|집합·군·위상공간의 범주]])라 하고, (5)의 $\mathscr{D}$, $K$, $J_C$를 씁니다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (i)에 의해 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상은 $\emptyset$뿐이므로, (5)의 (ii)에 의해 $K$의 왼쪽 수반 함자는 $J_{\emptyset}$ 하나뿐입니다. 같은 항목의 (5)의 (ii)에 의해 $u \in \mathfrak{U}$이면 $\{u\}$는 끝 대상이므로 $K \dashv J_{\{u\}}$이고, $\mathfrak{U}$의 원소가 둘 이상이면 $K$의 오른쪽 수반 함자는 여럿입니다. $\mathfrak{U} = \emptyset$이면 $\emptyset$이 시작 대상이자 끝 대상이어서 $J_{\emptyset} \dashv K$이고 $K \dashv J_{\emptyset}$입니다.
:::

:::example[이산 범주 사이의 수반]
$S$, $T$가 집합이고 $\mathscr{A}$, $\mathscr{B}$가 $S$, $T$ 위의 이산 범주라 합시다. 사상은 $(s, s)$ 꼴뿐이므로, 함자 $F : \mathscr{A} \to \mathscr{B}$는 함수 $f = F_{\mathrm{Ob}} : S \to T$로 정해지고 $F((s, s)) = (f(s), f(s))$입니다((F3)). 마찬가지로 $G : \mathscr{B} \to \mathscr{A}$는 함수 $g : T \to S$로 정해집니다. 이산 범주의 사상 집합은 두 대상이 같으면 원소 하나, 다르면 공집합이므로, $\mathscr{B}(F(s), t)$와 $\mathscr{A}(s, G(t))$ 사이에 전단사가 있는 것은 정확히 "$f(s) = t$인 것과 $s = g(t)$인 것이 같을 때"입니다. 전단사가 있으면 하나뿐이고, $B$에 대한 자연성과 $A$에 대한 자연성의 두 쪽은 원소가 많아야 하나인 같은 사상 집합의 원소이므로 저절로 같습니다. 따라서 $F \dashv G$인 것은 정확히 모든 $s \in S$, $t \in T$에서 "$f(s) = t$이면 $s = g(t)$이고, 거꾸로도"가 성립할 때, 곧 $f$가 전단사이고 $g$가 그 역함수일 때입니다. 이때 $G \dashv F$이기도 합니다.
:::

:::counterexample[부호를 바꾸는 전단사]
예시 '덧셈 모노이드 ℤ 의 범주에서 항등 함자의 수반'의 범주에서 $\varphi(g) = -g$로 두면 $\varphi$는 $\mathbb{Z}$에서 $\mathbb{Z}$로의 전단사이므로 전단사 조건을 만족합니다. 그러나 $q = 1$, $g = 0$이면 $\varphi(q + g) = -1$이고 $q + \varphi(g) = 1$이므로 $B$에 대한 자연성이 성립하지 않습니다. 전단사 조건만으로는 수반이 되지 않고, 이 $\varphi$는 앞 예시의 "정수 $c$를 더하는 함수" 꼴도 아닙니다.
:::

## 확인 질문

:::check[곱셈 모노이드 (ℤ, ·) 의 범주에서 항등 함자와 항등 함자 사이의 수반은 몇 개인가?]
둘입니다. 이 범주의 합성은 곱셈이고 항등사상은 $1$입니다. $\varphi$가 수반이면 $B$에 대한 자연성에 $g = 1$을 넣어 $\varphi(q) = q \cdot \varphi(1)$이므로 $c = \varphi(1)$에 대해 $\varphi(g) = gc$입니다. 이것이 $\mathbb{Z}$에서 $\mathbb{Z}$로의 전단사이려면 $c = 1$이나 $c = -1$이어야 합니다. $c = 0$이면 단사가 아니고, $|c| \ge 2$이면 $1$이 값으로 나오지 않습니다. 거꾸로 $c = \pm 1$이면 $\varphi$는 전단사이고 $\varphi(qg) = q \cdot gc$, $\varphi(gp) = gc \cdot p$이므로 $B$에 대한 자연성과 $A$에 대한 자연성이 성립합니다.
:::

:::check[𝒞 가 빈 범주이면 (5)의 K 는 왼쪽 수반 함자를 갖는가?]
갖지 않습니다. 빈 범주로의 함자는 정의역도 빈 범주일 때만 있으므로([[functor|함자]]의 (7)) $\mathscr{D}$에서 $\mathscr{C}$로의 함자가 없습니다. 빈 범주에 시작 대상이 없다는 것([[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (i))과 (5)의 (ii)가 맞습니다.
:::
