---
title: 함자의 예
title_en: Examples of Functors
aliases: [망각 함자, 잊는 함자, 멱집합 함자, 기본군 함자, forgetful functor, power set functor, fundamental group functor]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 바탕 집합을 지키며 구조를 덜어 내는 대응은 함자이고, 그 특별한 경우로 구조의 범주에서 집합의 범주로 가는 망각 함자, 아벨군을 군으로 보는 함자, 환을 덧셈군과 곱셈 모노이드로 보는 함자가 있다. 모노이드가 정하는 범주 사이의 함자는 모노이드 준동형과, 준순서집합이 정하는 범주 사이의 함자는 순서를 지키는 함수와, 군이 정하는 범주에서 집합의 범주로 가는 함자는 군의 작용과 하나씩 짝지어진다. 역상과 상으로 멱집합의 반변·공변 함자를, 유도 준동형으로 기본군 함자를, 원의 방정식의 해로 가환환에서 집합으로 가는 함자를 만든다.
requires: [set, subset, cartesian-product, power-set, function, function-composition, inverse-function, image-and-preimage, preimage-and-set-operations, interval, functor, category, categories-of-structures, small-categories-as-structures, monoid, preorder, group, group-homomorphism, group-action, ring, ring-examples, ring-homomorphism, integers-modulo-n, continuous-map, fundamental-group, induced-homomorphism]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Examples 1.2.3, pp.18–19, Examples 1.2.5(a), p.21, Example 1.2.6, p.21, Example 1.2.7, pp.21–22, Example 1.2.8, p.22, Example 1.2.9, p.22, Exercise 1.2.22, p.26. 멱집합 함자는 4.1절 Definitions and examples, Example 4.1.18, p.89, 2.2절 연습문제 2.2.13(a), p.57
    checked: original
    note: "출처 Examples 1.2.3(pp.18–19)은 망각 함자를 'an informal term, with no precise definition' 이라 하고 U : Grp → Set, Ring → Set, Vect_k → Set, 곱셈 구조를 잊고 덧셈군을 남기는 Ring → Ab, 곱셈 모노이드를 남기는 U : Ring → Mon, 포함 U : Ab → Grp 를 든다. 이 항목은 바탕 집합과 함수로 만든 범주에 대해서만 (2)에서 '망각 함자'를 정의하고, 출처의 나머지 예는 (1)의 구성의 경우로 (3)·(4)에 적었다. 출처 Examples 1.2.5(a)(p.21)는 기본군 함자 π₁ : Top_* → Grp 를 들고 함자의 공리가 (g ∘ f)_* = g_* ∘ f_* 와 (1_{(X,x)})_* = 1_{π₁(X,x)} 라고 말한다. 이 항목의 (9)는 그것을 강의 '호모토피와 기본군'의 항목으로 확인한 것이고, 기본군이 𝔘 의 부분집합이 아니어서 공역을 𝔘′ 에 대한 군의 범주로 둔다. 출처 Example 1.2.6(p.21)은 다항 방정식 두 개의 해 (x, y, z) 의 집합으로 함자 CRing → Set 을 만들고, (10)은 같은 구성을 방정식 x² + y² = 1 하나로 한 것이다. 출처 Example 1.2.7(pp.21–22)이 (5)이고, 출처는 대상이 하나인 범주로 본 모노이드 사이의 함자가 'just a homomorphism' 이라 한다. 출처 Example 1.2.8(p.22)은 모노이드 G 에서 Set 으로의 함자가 왼쪽 G-집합이라 하고, (7)은 그것을 군에 대해 강의 '군의 작용과 실로우 정리'의 작용으로 적었다. 출처 Example 1.2.9(p.22)가 (6)이고 그 확인은 출처 Exercise 1.2.22(p.26)이다. 출처 Example 4.1.18(p.89)은 각 집합을 멱집합으로, g : B′ → B 를 U 에서 g⁻¹U 로 보내는 함자 P : Set^op → Set 을 든다. 이것이 (8)(i)이다. 출처 연습문제 2.2.13(a)(p.57)는 함수 f : K → L 의 역상 함수 f^* : P(L) → P(K) 가 포함 순서를 지킨다고 하고 그 수반을 찾게 한다. 예시 '{0, 1} 위의 ≤ 가 정하는 범주에서 자기 자신으로 가는 함자'는 출처 Exercise 1.2.22 의 대응을 원소가 둘인 순서집합에서 센 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
함자는 [[functor|함자]]의 것이다. $(\mathcal{O}, \beta, H)$가 정하는 범주, 세쌍 $(S, T, f)$, 집합 $\mathfrak{U}$에 대한 범주 $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$, $\mathbf{Ring}_{\mathfrak{U}}$, $\mathbf{CRing}_{\mathfrak{U}}$, $\mathbf{Field}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$, $\mathbf{Top}_{*, \mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 준순서집합의 범주 $\mathscr{C}_{\preceq}$와 모노이드의 범주 $\mathscr{C}_M$은 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이다. 모노이드와 모노이드 준동형, 항등원 $e_M$은 [[monoid|모노이드]]의 것이고, 순서를 지키는 함수는 [[preorder|준순서]]의 (6)의 것이며, 군의 작용과 그것이 정하는 준동형 $\theta$는 [[group-action|군의 작용]]의 것이다. 상 $f(X)$와 역상 $f^{-1}(Y)$는 [[image-and-preimage|상과 역상]]의 것이고, 기본군 $\pi_1(X, x_0)$과 유도 준동형 $f_*$는 [[fundamental-group|기본군]]과 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 것이다.

다음이 성립한다.

1. (바탕 집합을 지키는 대응) $\mathfrak{U}$와 $\mathfrak{U}'$이 집합이고, $\mathfrak{U}$에 대한 구성 $(\mathcal{O}, \beta, H)$와 $\mathfrak{U}'$에 대한 구성 $(\mathcal{O}', \beta', H')$이 각각 범주 $\mathscr{A}$와 $\mathscr{A}'$을 정한다고 하자. 함수 $\tau : \mathcal{O} \to \mathcal{O}'$이 모든 $S \in \mathcal{O}$에서 $\beta'(\tau(S)) = \beta(S)$를 만족하고, $(S, T, f) \in H$이면 $(\tau(S), \tau(T), f) \in H'$이라 하자. 그러면 $\tau$와, $(S, T, f)$에서의 값이 $(\tau(S), \tau(T), f)$인 함수 $H \to H'$의 순서쌍은 함자 $\mathscr{A} \to \mathscr{A}'$이다.
2. (망각 함자) $\mathfrak{U}$에 대한 구성 $(\mathcal{O}, \beta, H)$가 범주 $\mathscr{A}$를 정하면, 대상 $S$를 $\beta(S)$로, 사상 $(S, T, f)$를 $(\beta(S), \beta(T), f)$로 보내는 두 함수의 순서쌍은 함자 $\mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$이다. 이것을 $\mathscr{A}$의 **망각 함자**(forgetful functor)라 한다. [[categories-of-structures|집합·군·위상공간의 범주]]의 아홉 범주와 $\mathbf{Top}_{*, \mathfrak{U}}$는 모두 이 구성의 범주이므로 각각 망각 함자를 갖는다.
3. (대상과 사상을 그대로 보내는 함자)
   - (i) $\mathfrak{U} \subseteq \mathfrak{U}'$이면, 아홉 범주 각각과 $\mathbf{Top}_{*}$에서 $\mathfrak{U}$에 대한 범주의 대상과 사상을 각각 자기 자신으로 보내는 두 함수의 순서쌍은 $\mathfrak{U}$에 대한 범주에서 $\mathfrak{U}'$에 대한 범주로의 함자이다.
   - (ii) 같은 방법으로 대상과 사상을 자기 자신으로 보내는 함자 $\mathbf{Ab}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Field}_{\mathfrak{U}} \to \mathbf{CRing}_{\mathfrak{U}}$, $\mathbf{CRing}_{\mathfrak{U}} \to \mathbf{Ring}_{\mathfrak{U}}$가 있다.
4. (덧셈군과 곱셈 모노이드) 대상 $(R, +, \cdot)$을 $(R, +)$로, 사상 $((R, +, \cdot), (R', +', \cdot'), \varphi)$를 $((R, +), (R', +'), \varphi)$로 보내는 대응은 함자 $\mathbf{Ring}_{\mathfrak{U}} \to \mathbf{Ab}_{\mathfrak{U}}$이다. 대상 $(R, +, \cdot)$을 곱셈 모노이드 $(R, \cdot)$로, 사상을 같은 방법으로 보내는 대응은 함자 $\mathbf{Ring}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$이다.
5. (모노이드 준동형) $M$, $N$이 모노이드이고 $\varphi : M \to N$이 모노이드 준동형이면, $e_M$을 $e_N$으로 보내는 함수 $\{e_M\} \to \{e_N\}$과 $\varphi$의 순서쌍 $F_\varphi$는 함자 $\mathscr{C}_M \to \mathscr{C}_N$이다. 거꾸로 함자 $F : \mathscr{C}_M \to \mathscr{C}_N$마다 $F = F_\varphi$인 모노이드 준동형 $\varphi$가 정확히 하나 있고, 그것은 $\varphi = F_{\mathrm{Mor}}$이다.
6. (순서를 지키는 함수) $(S, \preceq_1)$, $(T, \preceq_2)$가 준순서집합이고 $f : S \to T$가 순서를 지키는 함수이면, $f$와, $(x, y)$에서의 값이 $(f(x), f(y))$인 함수 $\preceq_1 \to \preceq_2$의 순서쌍 $F_f$는 함자 $\mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$이다. 거꾸로 함자 $F : \mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$마다 $F = F_f$인 순서를 지키는 함수 $f$가 정확히 하나 있고, 그것은 $f = F_{\mathrm{Ob}}$이다.
7. (군의 작용) $G$가 군이고 $e$가 그 항등원이며 $X \subseteq \mathfrak{U}$라 하자. $G$의 $X$ 위의 작용이 있고 그것이 정하는 준동형이 $\theta$이면, $e$를 $X$로 보내는 함수와, $g$에서의 값이 $(X, X, \theta(g))$인 함수의 순서쌍은 함자 $\mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$이다. 거꾸로 함자 $F : \mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$가 있으면 $X = F(e)$로 두고 각 $g \in G$에서 $F(g) = (X, X, \theta_g)$라 쓸 때, $g \cdot x = \theta_g(x)$로 정한 함수 $G \times X \to X$는 $G$의 $X$ 위의 작용이고, 이 작용이 위의 방법으로 주는 함자는 $F$이다. 따라서 함자 $\mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$와, $\mathfrak{U}$의 부분집합 $X$와 $G$의 $X$ 위의 작용의 쌍은 하나씩 짝지어진다.
8. (멱집합 함자) 함수 $f : A \to B$에 대하여, $Y \subseteq B$에서의 값이 $f^{-1}(Y)$인 함수 $\mathscr{P}(B) \to \mathscr{P}(A)$를 $f^{\leftarrow}$로, $X \subseteq A$에서의 값이 $f(X)$인 함수 $\mathscr{P}(A) \to \mathscr{P}(B)$를 $f^{\rightarrow}$로 쓴다.
   - (i) 대상 $A$를 $\mathscr{P}(A)$로, 사상 $(A, B, f)$를 $(\mathscr{P}(B), \mathscr{P}(A), f^{\leftarrow})$로 보내는 두 함수의 순서쌍 $\mathscr{P}^{\leftarrow}$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $\mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$로의 반변 함자이다.
   - (ii) 대상 $A$를 $\mathscr{P}(A)$로, 사상 $(A, B, f)$를 $(\mathscr{P}(A), \mathscr{P}(B), f^{\rightarrow})$로 보내는 두 함수의 순서쌍 $\mathscr{P}^{\rightarrow}$는 함자 $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$이다.
9. (기본군 함자) $\mathfrak{U}' = \mathscr{P}(\mathscr{P}([0, 1] \times \mathfrak{U}))$로 두자. $((X, \mathcal{T}), x_0)$이 $\mathbf{Top}_{*, \mathfrak{U}}$의 대상이면 $\pi_1(X, x_0) \subseteq \mathfrak{U}'$이고, 경로류의 곱으로 $(\pi_1(X, x_0), \cdot)$은 $\mathbf{Grp}_{\mathfrak{U}'}$의 대상이다. 대상 $((X, \mathcal{T}), x_0)$을 $(\pi_1(X, x_0), \cdot)$로, 사상
   $$
   (((X, \mathcal{T}), x_0), ((Y, \mathcal{T}'), y_0), f)
   $$
   를 $((\pi_1(X, x_0), \cdot), (\pi_1(Y, y_0), \cdot), f_*)$로 보내는 두 함수의 순서쌍은 함자 $\mathbf{Top}_{*, \mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}'}$이다. 여기서 $f_*$는 $x_0$에서의 유도 준동형이다. 이것을 **기본군 함자**(fundamental group functor)라 한다.
10. (원 위의 점) 곱셈의 항등원이 $1$인 가환환 $(R, +, \cdot)$에 대하여
    $$
    \begin{aligned}
    &\operatorname{Circ}(R) \\
    &\quad = \{(x, y) \in R \times R : \\
    &\qquad\quad x^2 + y^2 = 1\}
    \end{aligned}
    $$
    로 쓴다. 여기서 $x^2 = x \cdot x$이다. $\mathbf{CRing}_{\mathfrak{U}}$의 사상 $(R, R', \varphi)$에 대하여 $(x, y) \in \operatorname{Circ}(R)$이면 $(\varphi(x), \varphi(y)) \in \operatorname{Circ}(R')$이고, 대상 $R$을 $\operatorname{Circ}(R)$로, 사상 $(R, R', \varphi)$를
    $$
    (\operatorname{Circ}(R), \operatorname{Circ}(R'), \varphi_{\mathrm{Circ}})
    $$
    로 보내는 두 함수의 순서쌍은 함자 $\mathbf{CRing}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U} \times \mathfrak{U}}$이다. 여기서 $\varphi_{\mathrm{Circ}} : \operatorname{Circ}(R) \to \operatorname{Circ}(R')$은 $(x, y)$에서의 값이 $(\varphi(x), \varphi(y))$인 함수이다.
:::

:::english
Functors are those of the item on functors. The category determined by $(\mathcal{O}, \beta, H)$, triples $(S, T, f)$, and the categories $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$, $\mathbf{Ring}_{\mathfrak{U}}$, $\mathbf{CRing}_{\mathfrak{U}}$, $\mathbf{Field}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$, $\mathbf{Top}_{*, \mathfrak{U}}$ for a set $\mathfrak{U}$ are those of the item on categories of sets, groups and spaces; $\mathscr{C}_{\preceq}$ and $\mathscr{C}_M$ are the categories of a preordered set and of a monoid. Monoids, monoid homomorphisms and the identity $e_M$, order-preserving maps of preordered sets, group actions with their homomorphism $\theta$, images and preimages, fundamental groups and induced homomorphisms $f_*$ are as on this site.

The following hold.

1. (Assignments keeping the underlying set) Let $\mathfrak{U}$, $\mathfrak{U}'$ be sets and let constructions $(\mathcal{O}, \beta, H)$ for $\mathfrak{U}$ and $(\mathcal{O}', \beta', H')$ for $\mathfrak{U}'$ determine categories $\mathscr{A}$ and $\mathscr{A}'$. If a function $\tau : \mathcal{O} \to \mathcal{O}'$ satisfies $\beta'(\tau(S)) = \beta(S)$ for all $S \in \mathcal{O}$, and $(\tau(S), \tau(T), f) \in H'$ whenever $(S, T, f) \in H$, then $\tau$ together with the function $H \to H'$ sending $(S, T, f)$ to $(\tau(S), \tau(T), f)$ is a functor $\mathscr{A} \to \mathscr{A}'$.
2. (Forgetful functors) If a construction $(\mathcal{O}, \beta, H)$ for $\mathfrak{U}$ determines $\mathscr{A}$, then sending an object $S$ to $\beta(S)$ and a morphism $(S, T, f)$ to $(\beta(S), \beta(T), f)$ is a functor $\mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$, called the **forgetful functor** of $\mathscr{A}$. The nine categories and $\mathbf{Top}_{*, \mathfrak{U}}$ all arise this way, so each has a forgetful functor.
3. (Functors sending objects and morphisms to themselves)
   - (i) If $\mathfrak{U} \subseteq \mathfrak{U}'$, then in each of the nine categories and in $\mathbf{Top}_{*}$, sending every object and morphism of the category for $\mathfrak{U}$ to itself is a functor into the category for $\mathfrak{U}'$.
   - (ii) In the same way there are functors $\mathbf{Ab}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Field}_{\mathfrak{U}} \to \mathbf{CRing}_{\mathfrak{U}}$ and $\mathbf{CRing}_{\mathfrak{U}} \to \mathbf{Ring}_{\mathfrak{U}}$ sending objects and morphisms to themselves.
4. (Additive group and multiplicative monoid) Sending $(R, +, \cdot)$ to $(R, +)$ and $((R, +, \cdot), (R', +', \cdot'), \varphi)$ to $((R, +), (R', +'), \varphi)$ is a functor $\mathbf{Ring}_{\mathfrak{U}} \to \mathbf{Ab}_{\mathfrak{U}}$. Sending $(R, +, \cdot)$ to its multiplicative monoid $(R, \cdot)$, and morphisms likewise, is a functor $\mathbf{Ring}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$.
5. (Monoid homomorphisms) If $\varphi : M \to N$ is a monoid homomorphism, the pair $F_\varphi$ of the function $\{e_M\} \to \{e_N\}$ and $\varphi$ is a functor $\mathscr{C}_M \to \mathscr{C}_N$. Conversely, for every functor $F : \mathscr{C}_M \to \mathscr{C}_N$ there is exactly one monoid homomorphism $\varphi$ with $F = F_\varphi$, namely $\varphi = F_{\mathrm{Mor}}$.
6. (Order-preserving maps) If $f : S \to T$ is an order-preserving map of preordered sets $(S, \preceq_1)$, $(T, \preceq_2)$, then $f$ together with the function $\preceq_1 \to \preceq_2$ sending $(x, y)$ to $(f(x), f(y))$ is a functor $F_f : \mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$. Conversely, for every functor $F : \mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$ there is exactly one order-preserving $f$ with $F = F_f$, namely $f = F_{\mathrm{Ob}}$.
7. (Group actions) Let $G$ be a group with identity $e$ and $X \subseteq \mathfrak{U}$. An action of $G$ on $X$ with homomorphism $\theta$ gives the functor $\mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$ sending $e$ to $X$ and $g$ to $(X, X, \theta(g))$. Conversely, if $F : \mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$ is a functor, put $X = F(e)$ and write $F(g) = (X, X, \theta_g)$; then $g \cdot x = \theta_g(x)$ is an action of $G$ on $X$ whose functor is $F$. So functors $\mathscr{C}_G \to \mathbf{Set}_{\mathfrak{U}}$ correspond one-to-one to pairs of a subset $X$ of $\mathfrak{U}$ and an action of $G$ on $X$.
8. (Power set functors) For a function $f : A \to B$ write $f^{\leftarrow} : \mathscr{P}(B) \to \mathscr{P}(A)$ for the function with value $f^{-1}(Y)$ at $Y$, and $f^{\rightarrow} : \mathscr{P}(A) \to \mathscr{P}(B)$ for the function with value $f(X)$ at $X$.
   - (i) Sending $A$ to $\mathscr{P}(A)$ and $(A, B, f)$ to $(\mathscr{P}(B), \mathscr{P}(A), f^{\leftarrow})$ is a contravariant functor $\mathscr{P}^{\leftarrow}$ from $\mathbf{Set}_{\mathfrak{U}}$ to $\mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$.
   - (ii) Sending $A$ to $\mathscr{P}(A)$ and $(A, B, f)$ to $(\mathscr{P}(A), \mathscr{P}(B), f^{\rightarrow})$ is a functor $\mathscr{P}^{\rightarrow} : \mathbf{Set}_{\mathfrak{U}} \to \mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$.
9. (Fundamental group functor) Put $\mathfrak{U}' = \mathscr{P}(\mathscr{P}([0, 1] \times \mathfrak{U}))$. For an object $((X, \mathcal{T}), x_0)$ of $\mathbf{Top}_{*, \mathfrak{U}}$, $\pi_1(X, x_0) \subseteq \mathfrak{U}'$ and $(\pi_1(X, x_0), \cdot)$ is an object of $\mathbf{Grp}_{\mathfrak{U}'}$. Sending $((X, \mathcal{T}), x_0)$ to $(\pi_1(X, x_0), \cdot)$ and a morphism $(((X, \mathcal{T}), x_0), ((Y, \mathcal{T}'), y_0), f)$ to $((\pi_1(X, x_0), \cdot), (\pi_1(Y, y_0), \cdot), f_*)$, with $f_*$ induced at $x_0$, is a functor $\mathbf{Top}_{*, \mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}'}$, the **fundamental group functor**.
10. (Points on the circle) For a commutative ring $(R, +, \cdot)$ with multiplicative identity $1$ put $\operatorname{Circ}(R) = \{(x, y) \in R \times R : x^2 + y^2 = 1\}$, where $x^2 = x \cdot x$. For a morphism $(R, R', \varphi)$ of $\mathbf{CRing}_{\mathfrak{U}}$, if $(x, y) \in \operatorname{Circ}(R)$ then $(\varphi(x), \varphi(y)) \in \operatorname{Circ}(R')$, and sending $R$ to $\operatorname{Circ}(R)$ and $(R, R', \varphi)$ to $(\operatorname{Circ}(R), \operatorname{Circ}(R'), \varphi_{\mathrm{Circ}})$, where $\varphi_{\mathrm{Circ}}(x, y) = (\varphi(x), \varphi(y))$, is a functor $\mathbf{CRing}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U} \times \mathfrak{U}}$.
:::

## 직관

함자의 예는 크게 세 갈래입니다.

첫째는 **구조를 덜어 내는** 함자입니다. 군을 그 원소의 집합으로, 군 준동형을 그냥 함수로 보면 군이라는 정보를 잊게 됩니다. (1)은 이런 대응이 바탕 집합과 함수를 그대로 두는 한 언제나 함자라는 것이고, 합성과 항등사상이 함수의 합성과 항등함수이기 때문에 따로 확인할 것이 거의 없습니다. 망각 함자 (2), 아벨군을 그냥 군으로 보는 (3), 환에서 곱셈이나 덧셈을 잊는 (4)가 모두 그 경우입니다.

둘째는 **작은 범주 사이의 함자**입니다. 모노이드나 준순서집합을 범주로 보면, 함자의 세 조건은 그 구조에서 이미 아는 조건이 됩니다. 모노이드에서는 곱과 항등원을 지키는 것 (5), 준순서에서는 순서를 지키는 것 (6), 군에서 집합의 범주로 갈 때는 작용의 두 조건 (7)입니다. 함자는 이런 익숙한 "구조를 지키는 함수"를 한 이름으로 묶습니다.

셋째는 **새 대상을 만드는** 함자입니다. 집합에서 멱집합을 (8), 밑점이 있는 공간에서 기본군을 (9), 가환환에서 방정식의 해 집합을 (10) 만들고, 사상은 그 구성을 따라 옮깁니다. 역상은 화살표의 방향을 뒤집으므로 반변이고, 상은 공변입니다. 이 함자들의 공역은 처음의 $\mathfrak{U}$가 아닌 다른 집합($\mathscr{P}(\mathfrak{U})$ 등)에 대한 범주입니다. 만든 대상이 $\mathfrak{U}$의 부분집합이라는 보장이 없기 때문입니다.

:::remark[(1)–(4)의 증명]
(1) 함자를 $F$라 하자. $F_{\mathrm{Mor}}$의 값이 $H'$에 있다는 것은 가정이다. (F1): $(\tau(S), \tau(T), f)$의 정의역은 $\tau(S) = F(S)$, 공역은 $\tau(T) = F(T)$이다. (F2): [[categories-of-structures|집합·군·위상공간의 범주]]의 구성에서 $(T, V, g) \circ (S, T, f) = (S, V, g \circ f)$이므로
$$
\begin{aligned}
&F((T, V, g) \circ (S, T, f)) \\
&\quad = (\tau(S), \tau(V), g \circ f) \\
&\quad = F(T, V, g) \circ F(S, T, f)
\end{aligned}
$$
이다. (F3): $F(1_S) = (\tau(S), \tau(S), i_{\beta(S)})$이고 $\beta(S) = \beta'(\tau(S))$이므로 이것은 $1_{\tau(S)}$이다.

(2) $\mathbf{Set}_{\mathfrak{U}}$는 대상의 집합 $\mathscr{P}(\mathfrak{U})$와 바탕 집합 $i_{\mathscr{P}(\mathfrak{U})}$로 정한 범주이다. $\tau = \beta$로 두면 $i_{\mathscr{P}(\mathfrak{U})}(\beta(S)) = \beta(S)$이고, (H1)에 의해 $(S, T, f) \in H$이면 $f$는 $\beta(S)$에서 $\beta(T)$로의 함수이므로 $(\beta(S), \beta(T), f)$는 $\mathbf{Set}_{\mathfrak{U}}$의 사상이다. (1)을 쓴다. 아홉 범주와 $\mathbf{Top}_{*, \mathfrak{U}}$가 이 구성이라는 것은 [[categories-of-structures|집합·군·위상공간의 범주]]의 (2)와 (7)이다.

(3) $\tau$를 대상의 포함으로 두고 (1)을 쓴다. 바탕 집합은 두 범주에서 같은 식이고, 사상이 큰 범주의 사상이라는 것은 [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)의 (i)과 (ii)이다.

(4) $\tau(R, +, \cdot) = (R, +)$로 둔다. [[ring|환]]의 정의에 의해 $(R, +)$는 아벨군이고 $R \subseteq \mathfrak{U}$이므로 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이며, 두 범주에서 바탕 집합은 $R$이다. [[ring-homomorphism|환 준동형]]의 (1)에 의해 환 준동형은 덧셈군 사이의 군 준동형이다. (1)을 쓴다. 곱셈 모노이드도 같다. [[monoid|모노이드]]의 (2)의 (iv)에 의해 $(R, \cdot)$는 항등원이 $1$인 모노이드이고, $\mathbf{Ring}_{\mathfrak{U}}$의 사상 $\varphi$는 곱셈을 지키고 $\varphi(1) = 1$이므로 모노이드 준동형이다.
:::

:::remark[(5)–(7)의 증명]
(5) $\mathscr{C}_M$의 사상은 모두 정의역과 공역이 $e_M$이므로 (F1)은 성립한다. (F2): $F_\varphi(a \circ b) = \varphi(a \ast b) = \varphi(a) \ast \varphi(b) = F_\varphi(a) \circ F_\varphi(b)$이다. (F3): $1_{e_M} = e_M$이고 $\varphi(e_M) = e_N = 1_{e_N}$이다. 거꾸로 $F$가 함자이면 $F_{\mathrm{Ob}}$은 $\{e_M\}$에서 $\{e_N\}$으로의 하나뿐인 함수이고, $\varphi = F_{\mathrm{Mor}} : M \to N$은 (F2)와 (F3)에 의해 곱과 항등원을 지키므로 모노이드 준동형이며 $F = F_\varphi$이다. $F = F_{\psi}$이면 $\psi = F_{\mathrm{Mor}} = \varphi$이다.

(6) $x \preceq_1 y$이면 $f(x) \preceq_2 f(y)$이므로 $(f(x), f(y))$는 $\mathscr{C}_{\preceq_2}$의 사상이다. (F1)은 $\operatorname{dom}(f(x), f(y)) = f(x)$에서, (F2)는 $F_f((y, z) \circ (x, y)) = (f(x), f(z)) = (f(y), f(z)) \circ (f(x), f(y))$에서, (F3)은 $F_f(x, x) = (f(x), f(x)) = 1_{f(x)}$에서 나온다. 거꾸로 $F$가 함자이고 $f = F_{\mathrm{Ob}}$이라 하자. $x \preceq_1 y$이면 $(x, y) \in \mathscr{C}_{\preceq_1}(x, y)$이므로 [[functor|함자]]의 (1)에 의해 $F(x, y) \in \mathscr{C}_{\preceq_2}(f(x), f(y))$이다. 이 사상 집합이 공집합이 아니므로 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $f(x) \preceq_2 f(y)$이고 $F(x, y) = (f(x), f(y))$이다. 따라서 $f$는 순서를 지키고 $F = F_f$이다. $F = F_{f'}$이면 $f' = F_{\mathrm{Ob}} = f$이다.

(7) [[group-action|군의 작용]]의 (1)과 (2)에 의해 $\theta(g)$는 $X$에서 $X$로의 함수이고 $\theta(gh) = \theta(g) \circ \theta(h)$, $\theta(e) = i_X$이다. 따라서 $(X, X, \theta(g))$는 $\mathbf{Set}_{\mathfrak{U}}$의 사상이고, (F1)은 바로, (F2)는 $(X, X, \theta(gh)) = (X, X, \theta(g)) \circ (X, X, \theta(h))$에서, (F3)은 $(X, X, \theta(e)) = (X, X, i_X) = 1_X$에서 나온다. 거꾸로 $F$가 함자이면 [[functor|함자]]의 (1)에 의해 $F(g) \in \mathbf{Set}_{\mathfrak{U}}(X, X)$이므로 $F(g) = (X, X, \theta_g)$이고 $\theta_g$는 $X$에서 $X$로의 함수이다. (F3)에 의해 $(X, X, \theta_e) = F(1_e) = 1_X = (X, X, i_X)$이므로 $e \cdot x = x$이고, (F2)에 의해 $(X, X, \theta_{gh}) = F(g \circ h) = F(g) \circ F(h) = (X, X, \theta_g \circ \theta_h)$이므로 $(gh) \cdot x = g \cdot (h \cdot x)$이다. 이것이 작용의 두 조건이다. 이 작용이 정하는 준동형의 $g$에서의 값은 $x$에서의 값이 $g \cdot x = \theta_g(x)$인 함수, 곧 $\theta_g$이므로 이 작용이 주는 함자는 $e$를 $X$로, $g$를 $(X, X, \theta_g) = F(g)$로 보내는 $F$ 자신이다. 처음에 작용에서 함자를 만들고 다시 작용을 읽으면 $\theta_g = \theta(g)$이고 $\theta(g)(x) = g \cdot x$이므로 처음의 작용이 돌아온다.
:::

:::remark[(8)–(10)의 증명]
(8) $A \subseteq \mathfrak{U}$이면 $A$의 부분집합은 $\mathfrak{U}$의 부분집합이므로 $\mathscr{P}(A) \subseteq \mathscr{P}(\mathfrak{U})$, 곧 $\mathscr{P}(A)$는 $\mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$의 대상이다. [[image-and-preimage|상과 역상]]에 의해 $f^{\leftarrow}$와 $f^{\rightarrow}$는 함수이다. (i)은 [[functor|함자]]의 (6)의 세 조건으로 확인한다. (i): $(\mathscr{P}(B), \mathscr{P}(A), f^{\leftarrow})$의 정의역은 $(A, B, f)$의 공역 $B$의 값이고 공역은 정의역 $A$의 값이다. (ii): $\mathbf{Set}_{\mathfrak{U}}$에서 $(B, C, g) \circ (A, B, f) = (A, C, g \circ f)$이고, [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)에 의해 모든 $Y \subseteq C$에서 $(g \circ f)^{-1}(Y) = f^{-1}(g^{-1}(Y))$, 곧 $(g \circ f)^{\leftarrow} = f^{\leftarrow} \circ g^{\leftarrow}$이므로
$$
\begin{aligned}
&\mathscr{P}^{\leftarrow}(A, C, g \circ f) \\
&\quad = \mathscr{P}^{\leftarrow}(A, B, f) \circ \mathscr{P}^{\leftarrow}(B, C, g)
\end{aligned}
$$
이다. (iii): $i_A^{-1}(Y) = Y$이므로 $i_A^{\leftarrow} = i_{\mathscr{P}(A)}$이다. (ii)의 공변 함자는 같은 항목의 (4)의 $(g \circ f)(X) = g(f(X))$와 $i_A(X) = X$로 (F1)–(F3)을 같은 방법으로 확인한다.

(9) $X \subseteq \mathfrak{U}$이므로 $[0, 1] \times X \subseteq [0, 1] \times \mathfrak{U}$이고 $\mathscr{P}(\mathscr{P}([0, 1] \times X)) \subseteq \mathfrak{U}'$이다. [[fundamental-group|기본군]]의 정의에 의해 $\pi_1(X, x_0)$은 왼쪽 집합의 부분집합이고, 같은 항목의 (3)에 의해 군이다. 사상의 셋째 성분 $f$는 연속이고 $f(x_0) = y_0$이므로 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 (2)에 의해 $f_* : \pi_1(X, x_0) \to \pi_1(Y, y_0)$은 준동형이고, 따라서 사상의 값은 $\mathbf{Grp}_{\mathfrak{U}'}$의 사상이다. (F1)은 바로 나온다. (F2)와 (F3)은 같은 항목의 (3)의 $(g \circ f)_* = g_* \circ f_*$와 "$(i_X)_*$는 항등함수"이다. $\mathbf{Top}_{*, \mathfrak{U}}$의 합성은 셋째 성분의 합성이고 항등사상의 셋째 성분은 $i_X$이기 때문이다.

(10) $(x, y) \in \operatorname{Circ}(R)$이면 $\varphi$가 덧셈과 곱셈을 지키고 $\varphi(1) = 1$이므로
$$
\begin{aligned}
\varphi(x)^2 + \varphi(y)^2 &= \varphi(x^2 + y^2) \\
&= \varphi(1) = 1
\end{aligned}
$$
이다. $R \subseteq \mathfrak{U}$이므로 $\operatorname{Circ}(R) \subseteq \mathfrak{U} \times \mathfrak{U}$이고, $\varphi_{\mathrm{Circ}}$는 함수이므로 사상의 값은 $\mathbf{Set}_{\mathfrak{U} \times \mathfrak{U}}$의 사상이다. 성분마다 계산하면 $(\psi \circ \varphi)_{\mathrm{Circ}} = \psi_{\mathrm{Circ}} \circ \varphi_{\mathrm{Circ}}$이고 $(i_R)_{\mathrm{Circ}} = i_{\operatorname{Circ}(R)}$이므로 (F2)와 (F3)이 성립하고, (F1)은 바로 나온다.
:::

## 예시와 반례

:::example[{0, 1} 위의 ≤ 가 정하는 범주에서 자기 자신으로 가는 함자]
정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서를 $\preceq$라 합시다. (6)에 의해 함자 $\mathscr{C}_{\preceq} \to \mathscr{C}_{\preceq}$는 순서를 지키는 함수 $f : \{0, 1\} \to \{0, 1\}$와 하나씩 짝지어집니다. 함수는 네 개이고, 그 가운데 $f(0) = 1$, $f(1) = 0$인 것은 $0 \preceq 1$인데 $f(0) \preceq f(1)$이 아니므로 순서를 지키지 않습니다. 나머지 셋, 곧 항등함수와 두 상수함수는 순서를 지킵니다. 따라서 이런 함자는 세 개입니다. 상수함수 $f(0) = f(1) = 0$이 주는 함자는 항등사상이 아닌 사상 $(0, 1)$을 항등사상 $(0, 0)$으로 보냅니다.
:::

:::example[포함함수의 역상과 상]
$A = \{0\}$, $B = \{0, 1\}$, $\mathfrak{U} = \{0, 1\}$이고 $f : A \to B$가 $f(0) = 0$인 함수라 합시다. (8)의 두 함수를 계산하면
$$
\begin{gathered}
f^{\leftarrow}(\emptyset) = f^{\leftarrow}(\{1\}) = \emptyset, \\
f^{\leftarrow}(\{0\}) = f^{\leftarrow}(\{0, 1\}) = \{0\}, \\
f^{\rightarrow}(\emptyset) = \emptyset, \quad f^{\rightarrow}(\{0\}) = \{0\}
\end{gathered}
$$
입니다. $\mathscr{P}^{\leftarrow}$는 $\mathbf{Set}_{\mathfrak{U}}$의 사상 $(A, B, f)$를 원소가 넷인 집합 $\mathscr{P}(B)$에서 원소가 둘인 집합 $\mathscr{P}(A)$로의 함수로 보내고, $\mathscr{P}^{\rightarrow}$는 같은 사상을 $\mathscr{P}(A)$에서 $\mathscr{P}(B)$로의 함수로 보냅니다. 위 값으로 계산하면 $f^{\leftarrow} \circ f^{\rightarrow} = i_{\mathscr{P}(A)}$이고, $f^{\rightarrow} \circ f^{\leftarrow}$는 $\{1\}$을 $\emptyset$으로 보내므로 $i_{\mathscr{P}(B)}$가 아닙니다.
:::

:::counterexample[곱셈의 항등원을 지키지 않는 환 준동형은 원 위의 점을 원 위의 점으로 보내지 않는다]
[[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_6$([[ring-examples|환의 예]]의 가환환)에서 $\varphi([a]) = [3a]$로 정한 함수 $\varphi : \mathbb{Z}_6 \to \mathbb{Z}_6$을 봅니다. $a \equiv b \pmod 6$이면 $3a \equiv 3b \pmod 6$이므로 함수로 정해집니다. 덧셈을 지키고, $9ab - 3ab = 6ab$이므로 $\varphi([a])\varphi([b]) = [9ab] = [3ab] = \varphi([a][b])$, 곧 곱셈도 지킵니다. 그래서 $\varphi$는 [[ring-homomorphism|환 준동형]]이지만 $\varphi([1]) = [3] \ne [1]$이므로 $\mathbf{CRing}_{\mathfrak{U}}$의 사상이 아닙니다. 실제로 $([1], [0]) \in \operatorname{Circ}(\mathbb{Z}_6)$인데 $(\varphi([1]), \varphi([0])) = ([3], [0])$이고 $[3]^2 + [0]^2 = [9] = [3] \ne [1]$이므로 $([3], [0]) \notin \operatorname{Circ}(\mathbb{Z}_6)$입니다. 이것은 이 점만의 일이 아닙니다. 곱셈의 항등원을 갖는 가환환 $R$, $R'$ 사이의 환 준동형 $\varphi : R \to R'$이 $\varphi(1) \ne 1$이면, $(x, y) \in \operatorname{Circ}(R)$마다 $\varphi$가 덧셈과 곱셈을 지키므로 $\varphi(x)^2 + \varphi(y)^2 = \varphi(x^2 + y^2) = \varphi(1) \ne 1$이고, 따라서 $\operatorname{Circ}(R)$의 어느 점도 $(\varphi(x), \varphi(y))$에 의해 $\operatorname{Circ}(R')$으로 가지 않습니다. $\mathbb{Z}_6$의 여덟 점도 모두 그렇습니다. (10)의 계산에서 $\varphi(1) = 1$이 쓰이는 자리가 바로 여기입니다.
:::

## 확인 질문

:::check[망각 함자 Grp_𝔘 → Set_𝔘 는 서로 다른 두 대상을 같은 대상으로 보낼 수 있는가?]
있습니다. $\mathfrak{U} = \{0, 1\}$에서 $0$을 항등원으로 하고 $1 \ast 1 = 0$인 군과, $1$을 항등원으로 하고 $0 \ast 0 = 1$인 군은 연산이 다르므로 서로 다른 대상이지만, 망각 함자는 둘 다 바탕 집합 $\{0, 1\}$로 보냅니다. 망각 함자는 대상에서 단사가 아닐 수 있습니다.
:::

:::check[{0, 1} 이 정수의 곱셈으로 이루는 모노이드 M 에서 𝒞_M → 𝒞_M 인 함자는 몇 개인가?]
두 개입니다. (5)에 의해 모노이드 준동형 $\varphi : M \to M$의 개수를 세면 됩니다. 항등원을 지키므로 $\varphi(1) = 1$이고, $\varphi(0)$은 $0$이나 $1$입니다. $\varphi(0) = 0$이면 항등함수이고, $\varphi(0) = 1$이면 모든 값이 $1$이어서 $\varphi(ab) = 1 = \varphi(a)\varphi(b)$이므로 둘 다 준동형입니다.
:::

:::check[군 G 가 공집합에 작용하면 (7)의 함자는 무엇인가?]
$G$의 $\emptyset$ 위의 작용은 공집합인 함수 $G \times \emptyset \to \emptyset$ 하나이고, 작용의 두 조건은 확인할 원소가 없으므로 성립합니다. 그것이 주는 함자는 $e$를 $\emptyset$으로, 모든 $g$를 $(\emptyset, \emptyset, \emptyset) = 1_{\emptyset}$으로 보냅니다.
:::
