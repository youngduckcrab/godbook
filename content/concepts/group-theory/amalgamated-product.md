---
title: 융합곱
title_en: Amalgamated Product
aliases: [융합된 자유곱, 군의 밂, 자유곱의 융합, 융합곱의 보편 성질, amalgamated product, amalgamated free product, free product with amalgamation, pushout of groups]
kind: definition
field: group-theory
msc: ["20E06", "18A30"]
level: undergrad
summary: 군 C 에서 두 군 A 와 B 로 가는 준동형이 있을 때, 자유곱에서 C 의 원소마다 두 상을 같다고 놓은 몫군이 융합곱이다. 융합곱에서 나가는 준동형은 C 위에서 값이 맞는 두 준동형과 하나씩 대응하고, 이 성질이 융합곱을 동형까지 하나로 정한다. C 의 생성 집합에서만 같다고 놓아도 같은 군이 되고, C 나 B 가 자명군일 때와 두 군의 표시가 주어졌을 때 융합곱을 어떻게 적는지 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, group, subgroup, normal-subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, subgroup-generated-by-a-subset, quotient-group, canonical-homomorphism, homomorphism-through-a-quotient, first-isomorphism-theorem, number-groups, cyclic-subgroup, power-in-a-group, order-of-an-element, finite-preimages-lemma, category, categories-of-structures, isomorphism-in-a-category, coproduct, colimits-coequalizers-pushouts, free-group, universal-property-of-free-groups, normal-closure, group-presentation, changing-a-presentation, presentations-of-abelian-group-examples, free-product-of-groups]
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, 식 (4.3)과 그 뒤, p. 11; Corollary 4.7, Corollary 4.8 의 증명, p. 13, Corollary 4.12 다음의 보기, p. 14; 7절, p. 22 의 X = X₁ ∪ X₂ 로 시작하는 문단, Example 7.13, p. 23"
    checked: original
    note: "출처는 기본군의 자유곱에서 교집합의 원소마다 두 상의 몫을 모아 그것을 포함하는 가장 작은 정규부분군으로 나누는 것을 식 (4.3) 뒤에서 쓰고, Corollary 4.7 에서 그 군을 아래첨자가 붙은 ⨿ 로 적으며 'a push out, amalgamated product, of groups' 라 부른다. 정의의 몫군이 이것이다. p. 14 의 보기는 원환면 매듭의 여집합의 기본군을 두 무한 순환군의 융합곱으로 구해 생성원 a, b 와 관계 aᵐ = bⁿ 하나로 적는다. 예시 '두 무한 순환군을 배수로 붙이기'의 군은 m = 2, n = 3 인 경우이다. Example 7.13 은 같은 군을 두 사상기둥을 붙인 공간의 기본군으로 다시 구한다. Corollary 4.8 의 증명은 한쪽 군이 자명할 때 융합곱을 다른 쪽 군의 몫, 곧 C 의 상을 품는 가장 작은 정규부분군으로 나눈 것으로 읽는다. (7)의 (i)이다. p. 22 의 문단은 두 준동형이 단사이면 두 군이 융합곱에 단사로 들어간다는 것을 'the Normal Form Theorem for Free Products with Amalgamation' 이라는 이름으로 다른 책에서 인용한다."
  - ref: mathlib4-free-groups
    loc: "PushoutI.lean:12–17 (머리의 주석), 51–60 (con, PushoutI), 88–97 (of_comp_eq_base), 99–108 (lift), 145–156 (homEquiv), 578–593 (of_injective)"
    checked: original
    note: "출처는 군 하나에서 군의 족으로 가는 준동형들의 밂을 자유곱의 몫으로 정의하고, 파일 머리의 주석에서 모든 준동형이 단사인 경우를 따로 'amalgamated product' 라 부른다. 이 항목은 단사가 아닌 경우에도 융합곱이라 부른다. of_comp_eq_base 가 (1)의 등식, lift 와 homEquiv 가 (2)이다. of_injective 는 모든 준동형이 단사이면 각 군이 밂에 단사로 들어간다는 정리이고, 증명은 잉여류의 대표계를 하나 잡는다."
  - ref: leinster-basic-category-theory
    loc: "5.2절 Colimits: definition and examples, Definition 5.2.11, p.130, Examples 5.2.13, 5.2.14, p.131"
    checked: original
    note: "출처는 밂을 쌍대극한으로 정의하고, 시작 대상에서 나가는 두 사상의 밂이 두 대상의 합(쌍대곱)이라고 적는다. (6)은 군에서 C 가 자명군인 경우로 같은 내용이다. (4)는 이 사이트의 밂의 정의로 읽은 것이고, 융합곱과 동형인 군이 𝔘 안에 주어진다는 가정을 둔다. Example 5.2.14 는 판 카펜 정리를, 조건을 더 만족하는 위상공간의 밂을 기본군으로 옮기면 군의 밂이 된다는 말로 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유곱 $A \amalg B$와 딸린 준동형 $j_A$, $j_B$, 합친 준동형은 [[free-product-of-groups|자유곱]]의 것이고, $\operatorname{Ncl}$은 [[normal-closure|정규닫힘]]의 것이다. 준동형, 상, 핵 $\operatorname{Ker}$은 [[group-homomorphism|군 준동형]]과 [[homomorphism-kernel-and-image|준동형의 핵과 상]], $\cong$은 [[group-isomorphism|군의 동형]], $\langle X \rangle$와 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다. 표시와 "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]], $\widehat{\varphi}$는 [[universal-property-of-free-groups|자유군의 보편 성질]]의 것이다.

$A$, $B$, $C$가 군이고 $\alpha : C \to A$, $\beta : C \to B$가 준동형이라 하자. $\alpha$와 $\beta$는 단사가 아니어도 된다.

**융합곱.** $A \amalg B$의 정규부분군
$$
\begin{aligned}
N = \operatorname{Ncl}_{A \amalg B}(\{&j_A(\alpha(c))\,j_B(\beta(c))^{-1} : \\
&c \in C\})
\end{aligned}
$$
에 대한 [[quotient-group|몫군]]
$$
A \amalg_C B = (A \amalg B)/N
$$
을 $\alpha$와 $\beta$에 대한 $A$와 $B$의 **융합곱**(amalgamated product)이라 한다. 이 군은 $\alpha$와 $\beta$에 따라 정해지지만 기호에는 적지 않으므로, $A \amalg_C B$를 쓸 때는 두 준동형을 먼저 밝힌다. $a \in A$에서의 값이 $j_A(a)N$인 함수 $q_A : A \to A \amalg_C B$와 $b \in B$에서의 값이 $j_B(b)N$인 함수 $q_B : B \to A \amalg_C B$를 융합곱에 **딸린 준동형**이라 한다. $A$와 $B$가 같은 군이면 둘을 $q_1$, $q_2$로 쓴다.

다음이 성립한다.

1. (등식과 생성) $q_A$와 $q_B$는 준동형이고 $q_A \circ \alpha = q_B \circ \beta$이다. $X \subseteq A$가 $A$를, $Y \subseteq B$가 $B$를 생성하면 $q_A(X) \cup q_B(Y)$는 $A \amalg_C B$를 생성한다.
2. (보편 성질) $G$가 군이고 $f : A \to G$와 $g : B \to G$가 준동형이라 하자. $h \circ q_A = f$이고 $h \circ q_B = g$인 준동형 $h : A \amalg_C B \to G$가 있는 것은 정확히 $f \circ \alpha = g \circ \beta$일 때이다. 그때 이런 $h$는 하나뿐이고, 그 상은 $\langle f(A) \cup g(B) \rangle$이다. 이 $h$도 $f$와 $g$를 **합친 준동형**이라 한다.
3. (보편 성질이 융합곱을 정한다) $E$가 군이고 $k_A : A \to E$, $k_B : B \to E$가 $k_A \circ \alpha = k_B \circ \beta$인 준동형이라 하자. 다음 두 조건은 서로 같다.
   - (가) 모든 군 $G$와, $f \circ \alpha = g \circ \beta$인 모든 준동형 $f : A \to G$, $g : B \to G$에 대하여 $h \circ k_A = f$이고 $h \circ k_B = g$인 준동형 $h : E \to G$가 정확히 하나 있다.
   - (나) $k_A$와 $k_B$를 합친 준동형 $A \amalg_C B \to E$가 동형사상이다.
4. (범주의 밂) $\mathfrak{U}$가 집합이고 $\mathbf{Grp}_{\mathfrak{U}}$가 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이라 하자. $A, B, C \subseteq \mathfrak{U}$이고, $E$가 $E \subseteq \mathfrak{U}$인 군이며 $\theta : A \amalg_C B \to E$가 동형사상이면, $(E, \theta \circ q_A, \theta \circ q_B)$는 $\mathbf{Grp}_{\mathfrak{U}}$에서 $\alpha$와 $\beta$의 밂이다([[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]). 이때 $\mathbf{Grp}_{\mathfrak{U}}$에서 $\alpha$와 $\beta$의 밂의 대상은 모두 $A \amalg_C B$와 동형이다.
5. ($C$의 생성 집합만으로) $C_0 \subseteq C$가 $C$를 생성하면
   $$
   \begin{aligned}
   N &= \operatorname{Ncl}_{A \amalg B}(\{ \\
   &\quad j_A(\alpha(c))\,j_B(\beta(c))^{-1} : \\
   &\quad c \in C_0\})
   \end{aligned}
   $$
   이다. 또 (2)와 (3)의 조건 $f \circ \alpha = g \circ \beta$는 모든 $c \in C_0$에서 $f(\alpha(c)) = g(\beta(c))$라는 것과 같다.
6. ($C$가 자명군) $C$가 자명군이거나, 더 일반적으로 $\alpha$와 $\beta$가 둘 다 자명한 준동형이면 $N$은 항등원만으로 이루어지고, $x$를 $xN$으로 보내는 준동형 $A \amalg B \to A \amalg_C B$는 동형사상이다.
7. (한쪽이 전사) $\beta$가 전사이면 $q_A$는 전사이고 그 핵은 $\operatorname{Ncl}_A(\alpha(\operatorname{Ker} \beta))$이다. $\alpha$가 전사이면 $q_B$는 전사이고 그 핵은 $\operatorname{Ncl}_B(\beta(\operatorname{Ker} \alpha))$이다. 특히
   - (i) $B$가 자명군이면 $q_A$는 전사이고 핵은 $\operatorname{Ncl}_A(\alpha(C))$이므로 $A \amalg_C B \cong A/\operatorname{Ncl}_A(\alpha(C))$이다. $A$가 자명군이면 $A \amalg_C B \cong B/\operatorname{Ncl}_B(\beta(C))$이다.
   - (ii) $\beta$가 동형사상이면 $q_A$는 동형사상이고, $\alpha$가 동형사상이면 $q_B$는 동형사상이다.
8. (준동형으로 옮기기) $\alpha' : C' \to A'$과 $\beta' : C' \to B'$이 준동형이고, 준동형 $u : A \to A'$, $v : B \to B'$, $w : C \to C'$이 $u \circ \alpha = \alpha' \circ w$, $v \circ \beta = \beta' \circ w$를 만족한다고 하자. 모든 $a \in A$와 $b \in B$에서 $q_A(a)$를 $q_{A'}(u(a))$로, $q_B(b)$를 $q_{B'}(v(b))$로 보내는 준동형 $A \amalg_C B \to A' \amalg_{C'} B'$이 정확히 하나 있다. $u$와 $v$가 동형사상이고 $w$가 전사이면 이 준동형은 동형사상이다. 또 $q_A(a)$를 $q_A(a)$로, $q_B(b)$를 $q_B(b)$로 보내는 동형사상 $A \amalg_C B \to B \amalg_C A$가 정확히 하나 있다.
9. (표시) $S_1 \cap S_2 = \emptyset$이고 $A$가 $\varphi_1 : S_1 \to A$로 표시 $\langle S_1 \mid R_1 \rangle$을, $B$가 $\varphi_2 : S_2 \to B$로 표시 $\langle S_2 \mid R_2 \rangle$를 갖는다고 하자. $C_0$이 $C$를 생성하고, 함수 $\mu : C_0 \to F(S_1)$과 $\nu : C_0 \to F(S_2)$가 모든 $c \in C_0$에서 $\widehat{\varphi_1}(\mu(c)) = \alpha(c)$, $\widehat{\varphi_2}(\nu(c)) = \beta(c)$를 만족하면, $A \amalg_C B$는 $s \in S_1$에서 $q_A(\varphi_1(s))$, $t \in S_2$에서 $q_B(\varphi_2(t))$를 값으로 하는 함수로 표시
   $$
   \begin{aligned}
   &\langle S_1 \cup S_2 \mid R_1 \cup R_2 \cup {} \\
   &\quad \{\mu(c)\nu(c)^{-1} : c \in C_0\} \rangle
   \end{aligned}
   $$
   를 갖는다. 곧 두 표시를 합치고 $c \in C_0$마다 관계 "$\mu(c) = \nu(c)$"를 더한 것이다.
10. (유한 생성과 유한 표시) $A$와 $B$가 유한집합으로 생성되면 $A \amalg_C B$도 유한집합으로 생성된다. $A$와 $B$가 유한 표시를 갖는 군이고 $C$가 유한집합으로 생성되면 $A \amalg_C B$는 유한 표시를 갖는 군이다.
11. (단사가 아닐 수 있다) $A = C = \mathbb{Z}$이고 $\alpha$가 항등함수이며 $B$가 자명군이면 $A \amalg_C B$는 자명군이다. 이때 $\alpha$는 단사이지만 $q_A$는 단사가 아니다.
:::

:::english
The free product $A \amalg B$, the attached homomorphisms $j_A$, $j_B$ and combined homomorphisms are those of the free product of two groups; $\operatorname{Ncl}$ is the normal closure. Homomorphisms, images, kernels, $\cong$, $\langle X \rangle$, "generates", presentations, "has the presentation via $\varphi$" and $\widehat{\varphi}$ are as before.

Let $A$, $B$, $C$ be groups and $\alpha : C \to A$, $\beta : C \to B$ homomorphisms. They need not be injective.

**Amalgamated product.** The quotient group $A \amalg_C B = (A \amalg B)/N$ by the normal subgroup
$$
\begin{aligned}
N = \operatorname{Ncl}_{A \amalg B}(\{&j_A(\alpha(c))\,j_B(\beta(c))^{-1} : \\
&c \in C\})
\end{aligned}
$$
of $A \amalg B$ is called the **amalgamated product** of $A$ and $B$ with respect to $\alpha$ and $\beta$. This group depends on $\alpha$ and $\beta$, but the notation does not show them, so the two homomorphisms are stated first whenever $A \amalg_C B$ is used. The function $q_A : A \to A \amalg_C B$ with value $j_A(a)N$ at $a \in A$ and the function $q_B : B \to A \amalg_C B$ with value $j_B(b)N$ at $b \in B$ are called the homomorphisms **attached to** the amalgamated product. If $A$ and $B$ are the same group, we write $q_1$ and $q_2$ for them.

The following hold.

(1) (The equation and generation) $q_A$ and $q_B$ are homomorphisms and $q_A \circ \alpha = q_B \circ \beta$. If $X \subseteq A$ generates $A$ and $Y \subseteq B$ generates $B$, then $q_A(X) \cup q_B(Y)$ generates $A \amalg_C B$.

(2) (Universal property) Let $G$ be a group and $f : A \to G$, $g : B \to G$ homomorphisms. A homomorphism $h : A \amalg_C B \to G$ with $h \circ q_A = f$ and $h \circ q_B = g$ exists exactly when $f \circ \alpha = g \circ \beta$. In that case it is unique, and its image is $\langle f(A) \cup g(B) \rangle$. This $h$ is also called the homomorphism **combining** $f$ and $g$.

(3) (The universal property determines the amalgamated product) Let $E$ be a group and $k_A : A \to E$, $k_B : B \to E$ homomorphisms with $k_A \circ \alpha = k_B \circ \beta$. The following two conditions are equivalent. (a) For every group $G$ and all homomorphisms $f : A \to G$, $g : B \to G$ with $f \circ \alpha = g \circ \beta$ there is exactly one homomorphism $h : E \to G$ with $h \circ k_A = f$ and $h \circ k_B = g$. (b) The homomorphism $A \amalg_C B \to E$ combining $k_A$ and $k_B$ is an isomorphism.

(4) (Pushout in a category) Let $\mathfrak{U}$ be a set and $\mathbf{Grp}_{\mathfrak{U}}$ the category of groups in $\mathfrak{U}$. If $A, B, C \subseteq \mathfrak{U}$, $E$ is a group with $E \subseteq \mathfrak{U}$ and $\theta : A \amalg_C B \to E$ is an isomorphism, then $(E, \theta \circ q_A, \theta \circ q_B)$ is a pushout of $\alpha$ and $\beta$ in $\mathbf{Grp}_{\mathfrak{U}}$. In this case the object of every pushout of $\alpha$ and $\beta$ in $\mathbf{Grp}_{\mathfrak{U}}$ is isomorphic to $A \amalg_C B$.

(5) (A generating set of $C$ suffices) If $C_0 \subseteq C$ generates $C$, then $N$ is the normal closure of $\{j_A(\alpha(c))\,j_B(\beta(c))^{-1} : c \in C_0\}$ in $A \amalg B$. Also, the condition $f \circ \alpha = g \circ \beta$ in (2) and (3) is equivalent to $f(\alpha(c)) = g(\beta(c))$ for all $c \in C_0$.

(6) ($C$ trivial) If $C$ is a trivial group or, more generally, if $\alpha$ and $\beta$ are both trivial homomorphisms, then $N$ consists of the identity element alone, and the homomorphism $A \amalg B \to A \amalg_C B$ sending $x$ to $xN$ is an isomorphism.

(7) (One side surjective) If $\beta$ is surjective, then $q_A$ is surjective with kernel $\operatorname{Ncl}_A(\alpha(\operatorname{Ker} \beta))$. If $\alpha$ is surjective, then $q_B$ is surjective with kernel $\operatorname{Ncl}_B(\beta(\operatorname{Ker} \alpha))$. In particular: (i) If $B$ is a trivial group, $q_A$ is surjective with kernel $\operatorname{Ncl}_A(\alpha(C))$, so $A \amalg_C B \cong A/\operatorname{Ncl}_A(\alpha(C))$. If $A$ is a trivial group, $A \amalg_C B \cong B/\operatorname{Ncl}_B(\beta(C))$. (ii) If $\beta$ is an isomorphism, so is $q_A$; if $\alpha$ is an isomorphism, so is $q_B$.

(8) (Transport along homomorphisms) Let $\alpha' : C' \to A'$ and $\beta' : C' \to B'$ be homomorphisms, and let homomorphisms $u : A \to A'$, $v : B \to B'$, $w : C \to C'$ satisfy $u \circ \alpha = \alpha' \circ w$ and $v \circ \beta = \beta' \circ w$. There is exactly one homomorphism $A \amalg_C B \to A' \amalg_{C'} B'$ sending $q_A(a)$ to $q_{A'}(u(a))$ and $q_B(b)$ to $q_{B'}(v(b))$ for all $a \in A$ and $b \in B$. If $u$ and $v$ are isomorphisms and $w$ is surjective, it is an isomorphism. Also, there is exactly one isomorphism $A \amalg_C B \to B \amalg_C A$ sending $q_A(a)$ to $q_A(a)$ and $q_B(b)$ to $q_B(b)$.

(9) (Presentations) Let $S_1 \cap S_2 = \emptyset$, let $A$ have the presentation $\langle S_1 \mid R_1 \rangle$ via $\varphi_1 : S_1 \to A$, and let $B$ have the presentation $\langle S_2 \mid R_2 \rangle$ via $\varphi_2 : S_2 \to B$. If $C_0$ generates $C$ and functions $\mu : C_0 \to F(S_1)$, $\nu : C_0 \to F(S_2)$ satisfy $\widehat{\varphi_1}(\mu(c)) = \alpha(c)$ and $\widehat{\varphi_2}(\nu(c)) = \beta(c)$ for all $c \in C_0$, then $A \amalg_C B$ has the presentation
$$
\begin{aligned}
\langle S_1 \cup S_2 \mid{} &R_1 \cup R_2 \cup {} \\
&\{\mu(c)\nu(c)^{-1} : c \in C_0\} \rangle
\end{aligned}
$$
via the function with value $q_A(\varphi_1(s))$ at $s \in S_1$ and $q_B(\varphi_2(t))$ at $t \in S_2$. That is, one combines the two presentations and adds the relation "$\mu(c) = \nu(c)$" for each $c \in C_0$.

(10) (Finite generation and finite presentation) If $A$ and $B$ are generated by finite sets, so is $A \amalg_C B$. If $A$ and $B$ are finitely presented and $C$ is generated by a finite set, then $A \amalg_C B$ is finitely presented.

(11) (Injectivity can fail) If $A = C = \mathbb{Z}$, $\alpha$ is the identity function and $B$ is a trivial group, then $A \amalg_C B$ is a trivial group. Here $\alpha$ is injective but $q_A$ is not.
:::

## 직관

자유곱은 두 군 사이에 아무 약속도 두지 않습니다. 융합곱은 약속을 한 묶음만 둡니다. 군 $C$가 $A$에도 $B$에도 비쳐 있을 때, $C$의 원소 $c$가 $A$에 비친 모습 $\alpha(c)$와 $B$에 비친 모습 $\beta(c)$를 같은 원소로 보자는 것입니다. 두 장의 지도를 겹치는 지역을 맞추어 이어 붙이는 일과 비슷합니다. $C$가 겹치는 지역이고 $\alpha$와 $\beta$는 그 지역을 각 지도에서 찾는 방법입니다.

그래서 융합곱에서 나가는 준동형을 만들 때에는 확인할 것이 하나 생깁니다. $A$에서 정한 값과 $B$에서 정한 값이 $C$ 위에서 맞아야 합니다. (5)는 $C$의 모든 원소가 아니라 생성하는 원소 몇 개에서만 맞추면 된다고 말해 계산을 줄여 줍니다.

약속을 두면 원래 군이 찌그러질 수 있습니다. $\alpha(c)$와 $\beta(c)$를 같다고 놓았는데 $\beta(c)$가 $B$의 항등원이면, $A$의 원소 $\alpha(c)$도 항등원이 되고 만다는 뜻입니다. (7)의 (i)이 그 극단이고, (11)에서는 $A$ 전체가 사라집니다. $\alpha$와 $\beta$가 둘 다 단사이면 $q_A$와 $q_B$도 단사라는 정리가 있습니다. 그 정리는 이 항목의 진술에 들어 있지 않고, 여기서는 $q_A$나 $q_B$가 단사라고 말하지 않습니다. 책에 따라서는 두 준동형이 단사인 경우만 융합곱이라 부르기도 합니다.

(2)의 조건은 범주론 입문의 밂의 정의에 있는 조건과 같은 꼴이고, 자유곱이 쌍대곱에 해당하는 것과 나란합니다. (4)처럼 $\mathfrak{U}$ 안의 군으로 자리를 정하면 범주의 말 그대로가 됩니다.

## 성질의 증명

:::proof
"자유곱의 ($n$)"은 [[free-product-of-groups|자유곱]], "정규닫힘의 ($n$)"은 [[normal-closure|정규닫힘]], "표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]]의 번호이다. $\pi : A \amalg B \to A \amalg_C B$를 [[canonical-homomorphism|표준 준동형]]이라 하자. $\pi(x) = xN$이고 $\pi$는 전사이며 $q_A = \pi \circ j_A$, $q_B = \pi \circ j_B$이다. $r_c = j_A(\alpha(c))\,j_B(\beta(c))^{-1}$로 쓴다.

**(1)** $q_A$와 $q_B$는 준동형의 합성이다. $c \in C$이면 $r_c \in N$이므로 $\pi(r_c)$는 항등원이고, 따라서 $q_A(\alpha(c)) = q_B(\beta(c))$이다. 자유곱의 (1)에 의해 $j_A(X) \cup j_B(Y)$는 $A \amalg B$를 생성하고 $\pi$는 전사이므로, 부분집합으로 생성한 부분군의 (6)에 의해 그 상 $q_A(X) \cup q_B(Y)$는 $A \amalg_C B$를 생성한다.

**(2)** 그런 $h$가 있으면 (1)에 의해 $f \circ \alpha = h \circ q_A \circ \alpha = h \circ q_B \circ \beta = g \circ \beta$이다. 거꾸로 $f \circ \alpha = g \circ \beta$라 하자. $h_0 : A \amalg B \to G$를 $f$와 $g$를 합친 준동형이라 하면 $h_0(r_c) = f(\alpha(c))g(\beta(c))^{-1}$은 $G$의 항등원이다. 정규닫힘의 (3)에 의해 $h(xN) = h_0(x)$인 준동형 $h$가 있고, $h \circ q_A = h_0 \circ j_A = f$, $h \circ q_B = g$이다. $q_A(A) \cup q_B(B)$가 $A \amalg_C B$를 생성하므로 부분집합으로 생성한 부분군의 (7)에 의해 $h$는 하나뿐이고, (6)에 의해 그 상은 $\langle f(A) \cup g(B) \rangle$이다.

**(3)** $k_A \circ \alpha = k_B \circ \beta$이므로 (2)에 의해 $k_A$와 $k_B$를 합친 준동형 $\theta : A \amalg_C B \to E$가 있다.

(가)를 가정하자. (1)에 의해 $f = q_A$, $g = q_B$는 (가)의 조건을 만족하므로 $\rho \circ k_A = q_A$, $\rho \circ k_B = q_B$인 준동형 $\rho : E \to A \amalg_C B$가 있다. $\rho \circ \theta \circ q_A = q_A$이고 $\rho \circ \theta \circ q_B = q_B$이므로 (2)의 유일성에 의해 $\rho \circ \theta$는 항등함수이다. $\theta \circ \rho \circ k_A = k_A$이고 $\theta \circ \rho \circ k_B = k_B$이므로 $f = k_A$, $g = k_B$에 대한 (가)의 유일성에 의해 $\theta \circ \rho$도 항등함수이다.

(나)를 가정하고 $f \circ \alpha = g \circ \beta$라 하자. $h : E \to G$가 준동형일 때 $h \circ k_A = f$이고 $h \circ k_B = g$인 것은 $h \circ \theta$가 $f$와 $g$를 합친 준동형 $h_1$이라는 것과 같고, 곧 $h = h_1 \circ \theta^{-1}$이라는 것과 같다. 그런 $h$는 정확히 하나 있다.

**(4)** $\theta \circ q_A$와 $\theta \circ q_B$를 합친 준동형은 $\theta$이므로 (3)의 (나)와 (가)가 성립한다. (1)에 의해 $\theta \circ q_A \circ \alpha = \theta \circ q_B \circ \beta$이고, $G$가 $\mathbf{Grp}_{\mathfrak{U}}$의 대상인 경우의 (가)와 함께 이것은 밂의 정의이다. 밂의 유일성, 곧 쌍대극한·쌍대동등자·밂의 (4)의 (ii)에 의해 다른 밂의 대상은 $\mathbf{Grp}_{\mathfrak{U}}$에서 $E$와 동형이고, [[isomorphism-in-a-category|범주의 동형사상]]의 정의에 의해 군으로도 동형이다.

**(5)** 첫 식은 정규닫힘의 (7)을 $G = A \amalg B$와 두 준동형 $j_A \circ \alpha$, $j_B \circ \beta$에 쓴 것이다. $f \circ \alpha$와 $g \circ \beta$는 $C$에서 나가는 두 준동형이므로 $C_0$에서 값이 같으면 같다(부분집합으로 생성한 부분군의 (7)).

**(6)** 모든 $c \in C$에서 $r_c$가 항등원이므로 정규닫힘의 (8)에 의해 $N$은 항등원만으로 이루어진다. $\pi$는 전사이고 핵이 $N$이므로 동형사상이다.

**(7)** $\alpha$가 전사인 경우를 보인다. $K = \operatorname{Ker} \alpha$, $M = \operatorname{Ncl}_B(\beta(K))$라 하고 $\pi_M : B \to B/M$을 표준 준동형이라 하자. $\beta(K) \subseteq M$이므로 $K \subseteq \operatorname{Ker}(\pi_M \circ \beta)$이다. $a \in A$이면 $\alpha(c) = a$인 $c \in C$가 있고, $\alpha(c) = \alpha(c')$이면 $c^{-1}c' \in K$이므로 $\pi_M(\beta(c)) = \pi_M(\beta(c'))$이다. 따라서 $k(\alpha(c)) = \pi_M(\beta(c))$ ($c \in C$)인 함수 $k : A \to B/M$이 하나로 정해지고, $\alpha$, $\beta$, $\pi_M$이 준동형이므로 $k$도 준동형이다. 곧 $k \circ \alpha = \pi_M \circ \beta$이다.

$E = B/M$, $k_A = k$, $k_B = \pi_M$이 (3)의 (가)를 만족함을 보이자. $f \circ \alpha = g \circ \beta$라 하자. $c \in K$이면 $g(\beta(c)) = f(\alpha(c))$는 $G$의 항등원이므로, 정규닫힘의 (3)에 의해 $h \circ \pi_M = g$인 준동형 $h : B/M \to G$가 정확히 하나 있다. 이 $h$는 $h(k(\alpha(c))) = h(\pi_M(\beta(c))) = g(\beta(c)) = f(\alpha(c))$를 만족하고 $\alpha$가 전사이므로 $h \circ k = f$이다. 따라서 (3)에 의해 $\theta \circ q_B = \pi_M$인 동형사상 $\theta : A \amalg_C B \to B/M$이 있다. $q_B = \theta^{-1} \circ \pi_M$은 전사이고 핵이 $M$이다.

$\beta$가 전사인 경우는 $A$와 $B$를 맞바꾼 같은 논법이다. $B$가 자명군이면 $\beta$는 전사이고 $\operatorname{Ker} \beta = C$이므로 핵은 $\operatorname{Ncl}_A(\alpha(C))$이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)이 (i)의 동형을 준다. $A$가 자명군인 경우도 같다. $\beta$가 동형사상이면 $\alpha(\operatorname{Ker} \beta)$는 항등원만으로 이루어지므로 정규닫힘의 (8)에 의해 $q_A$의 핵도 그렇다. $\alpha$가 동형사상인 경우도 같다.

**(8)** (1)에 의해
$$
\begin{aligned}
q_{A'} \circ u \circ \alpha &= q_{A'} \circ \alpha' \circ w \\
&= q_{B'} \circ \beta' \circ w \\
&= q_{B'} \circ v \circ \beta
\end{aligned}
$$
이므로 (2)에 의해 첫 준동형 $\zeta$가 정확히 하나 있다. $u$와 $v$가 동형사상이고 $w$가 전사라 하자. $c' = w(c) \in C'$이면 $u^{-1}(\alpha'(c')) = u^{-1}(u(\alpha(c))) = \alpha(c)$이고 마찬가지로 $v^{-1}(\beta'(c')) = \beta(c)$이므로
$$
\begin{aligned}
q_A(u^{-1}(\alpha'(c'))) &= q_A(\alpha(c)) \\
&= q_B(\beta(c)) \\
&= q_B(v^{-1}(\beta'(c')))
\end{aligned}
$$
이다. $w$가 전사이므로 이것은 모든 $c' \in C'$에서 성립하고, (2)에 의해 $q_A \circ u^{-1}$과 $q_B \circ v^{-1}$을 합친 준동형 $A' \amalg_{C'} B' \to A \amalg_C B$가 있다. 이것과 $\zeta$의 두 합성은 딸린 준동형을 바꾸지 않으므로 (2)의 유일성에 의해 항등함수이다.

$B \amalg_C A$에 딸린 준동형을 $q'_B$, $q'_A$로 쓰면 $q'_A \circ \alpha = q'_B \circ \beta$이므로, 양쪽 방향으로 (2)를 쓰고 두 합성이 항등함수임을 같은 방법으로 보면 마지막 문장이 나온다.

**(9)** $S = S_1 \cup S_2$, $R = R_1 \cup R_2$, $Q = \{\mu(c)\nu(c)^{-1} : c \in C_0\}$이라 하고, $\varphi : S \to A \amalg B$를 $s \in S_1$에서 $j_A(\varphi_1(s))$, $t \in S_2$에서 $j_B(\varphi_2(t))$를 값으로 하는 함수라 하자. 자유곱의 (7)에 의해 $\overline{g}$를 $\widehat{\varphi}(g)$로 보내는 동형사상 $\langle S \mid R \rangle \to A \amalg B$가 있다. 자유군의 보편 성질의 (3)의 (ii)와 (i)에 의해 $F(S_1)$에서는 $\widehat{\varphi} = j_A \circ \widehat{\varphi_1}$이고 $F(S_2)$에서는 $\widehat{\varphi} = j_B \circ \widehat{\varphi_2}$이므로
$$
\begin{aligned}
&\widehat{\varphi}(\mu(c)\nu(c)^{-1}) \\
&\quad = j_A(\alpha(c))\,j_B(\beta(c))^{-1} \\
&\quad = r_c
\end{aligned}
$$
이다. 그래서 $\pi \circ \widehat{\varphi}$는 $R \cup Q$의 원소를 모두 항등원으로 보낸다. 곧 함수 $\pi \circ \varphi$는 $R \cup Q$의 관계를 지키고, 표시의 (3)에 의해 $\overline{g}$를 $\pi(\widehat{\varphi}(g))$로 보내는 준동형 $\lambda : \langle S \mid R \cup Q \rangle \to A \amalg_C B$가 있다.

$\lambda$가 동형사상임을 보인다. $\pi$와 $\widehat{\varphi}$가 전사이므로 $\lambda$는 전사이다. $\pi(\widehat{\varphi}(g))$가 항등원이라 하자. 그러면 $\widehat{\varphi}(g) \in N$이다. $\widehat{\varphi}$는 전사이고 $\widehat{\varphi}(Q) = \{r_c : c \in C_0\}$이므로 정규닫힘의 (4)와 이 항목의 (5)에 의해
$$
\widehat{\varphi}(\operatorname{Ncl}_{F(S)}(Q)) = N
$$
이다. 따라서 $\widehat{\varphi}(g) = \widehat{\varphi}(g')$인 $g' \in \operatorname{Ncl}_{F(S)}(Q)$가 있고, $g g'^{-1} \in \operatorname{Ker} \widehat{\varphi} = \operatorname{Ncl}_{F(S)}(R)$이다(표시의 (6)). $\operatorname{Ncl}_{F(S)}(R)$과 $\operatorname{Ncl}_{F(S)}(Q)$는 $\operatorname{Ncl}_{F(S)}(R \cup Q)$의 부분집합이므로 $g = (gg'^{-1})g'$도 여기에 속하고, $\overline{g}$는 $\langle S \mid R \cup Q \rangle$의 항등원이다. $\lambda(\overline{s}) = \pi(\varphi(s))$이므로 진술의 함수로 표시를 갖는다.

**(10)** 첫 문장은 (1)이다. $A$와 $B$가 유한 표시를 가지면 [[changing-a-presentation|표시를 바꾸는 방법]]의 (3)으로 이름을 바꾸어 (9)의 $S_1$, $S_2$를 서로소인 유한집합으로, $R_1$, $R_2$를 유한집합으로 잡을 수 있다. $C_0$을 $C$를 생성하는 유한집합이라 하자. $\varphi_1(S_1)$이 $A$를 생성하므로 $\widehat{\varphi_1}$은 전사이고, 모든 $c \in C_0$에 대하여 $\widehat{\varphi_1}(x) = \alpha(c)$인 $x \in F(S_1)$이 있다. $C_0$이 유한집합이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 (9)의 $\mu$가 있고, $\nu$도 그렇다. (9)의 표시의 생성원과 관계는 유한 개이다.

**(11)** (7)의 (i)에 의해 $A \amalg_C B \cong \mathbb{Z}/\operatorname{Ncl}_{\mathbb{Z}}(\mathbb{Z})$이고 이것은 자명군이다. $\mathbb{Z}$는 자명군이 아니므로 $q_A$는 단사가 아니다.
:::

## 예시와 반례

:::example[두 무한 순환군을 배수로 붙이기]
$A = B = C = \mathbb{Z}$이고 $\alpha(n) = 2n$, $\beta(n) = 3n$이라 합시다. $A$는 $a$에서의 값이 $1$인 함수로 표시 $\langle a \mid \ \rangle$을, $B$는 $b$에서의 값이 $1$인 함수로 표시 $\langle b \mid \ \rangle$을 갖습니다. $C$는 $1$ 하나로 생성되므로 (9)에서 $C_0 = \{1\}$, $\mu(1) = a^2$, $\nu(1) = b^3$으로 둘 수 있고, 융합곱은
$$
\langle a, b \mid a^2 = b^3 \rangle
$$
을 표시로 갖습니다. 관계는 하나뿐입니다. $c = 2$에서 나오는 등식 $a^4 = b^6$은 $a^2 = b^3$을 두 번 쓴 것이라 따로 적지 않아도 되고, 이것이 (5)입니다.
:::

:::example[$\mathbb{Z}_4$와 $\mathbb{Z}_6$을 $\mathbb{Z}_2$로 붙인 군에서 $\mathbb{Z}_{12}$로]
$C = \mathbb{Z}_2$, $A = \mathbb{Z}_4$, $B = \mathbb{Z}_6$이고 $\alpha([1]) = [2]$, $\beta([1]) = [3]$이라 합시다. $f([1]) = [3]$, $g([1]) = [2]$인 준동형 $f : \mathbb{Z}_4 \to \mathbb{Z}_{12}$, $g : \mathbb{Z}_6 \to \mathbb{Z}_{12}$가 있습니다. $4 \cdot 3$과 $6 \cdot 2$가 $12$의 배수이기 때문입니다. (5)에 의해 $C$의 생성원 $[1]$에서만 맞추어 보면 됩니다. $f(\alpha([1])) = f([2]) = [6]$이고 $g(\beta([1])) = g([3]) = [6]$이므로 값이 맞고, $f$와 $g$를 합친 준동형 $A \amalg_C B \to \mathbb{Z}_{12}$가 있습니다. $[3] - [2] = [1]$이 상에 속하므로 이 준동형은 전사입니다.
:::

:::counterexample[$C$ 위에서 값이 맞지 않는 두 준동형]
첫째 예시의 $\alpha$, $\beta$에서 $f$와 $g$를 둘 다 항등함수 $\mathbb{Z} \to \mathbb{Z}$로 두면 $f(\alpha(1)) = 2$이고 $g(\beta(1)) = 3$입니다. 자유곱 $\mathbb{Z} \amalg \mathbb{Z}$에서는 $f$와 $g$를 합칠 수 있지만, (2)에 의해 융합곱에서 나가는 준동형 $h$로서 $h \circ q_1 = f$, $h \circ q_2 = g$인 것은 없습니다. $f(n) = 3n$, $g(n) = 2n$으로 바꾸면 두 값이 모두 $6$이 되어 합칠 수 있습니다.
:::

:::counterexample[같은 세 군, 다른 두 준동형]
$A = C = \mathbb{Z}$이고 $B$가 자명군이라 합시다. $\alpha$가 항등함수이면 (11)에 의해 융합곱은 자명군입니다. $\alpha(n) = 2n$이면 (7)의 (i)에 의해 융합곱은 $\mathbb{Z}/2\mathbb{Z}$이고 원소가 둘입니다. 두 경우의 기호는 똑같이 $A \amalg_C B$이므로, 준동형을 밝히지 않은 기호만으로는 군이 정해지지 않습니다.
:::

## 확인 질문

:::check[$A = B = C$이고 $\alpha$와 $\beta$가 둘 다 항등함수이면 $A \amalg_C B$는 어떤 군인가?]
$\beta$가 동형사상이므로 (7)의 (ii)에 의해 $q_1 : A \to A \amalg_C A$는 동형사상이고, 융합곱은 $A$와 동형입니다. 두 벌의 $A$를 원소마다 같다고 놓았으니 한 벌만 남은 것입니다. $C$를 자명군으로 바꾸면 (6)에 의해 $A \amalg A$가 됩니다. $A$가 자명군이 아니면 두 벌이 그대로 남습니다.
:::

:::check[$A = \mathbb{Z}_4$, $C = \mathbb{Z}_2$, $B$가 자명군이고 $\alpha([1]) = [2]$이면 $A \amalg_C B$의 원소는 몇 개인가?]
(7)의 (i)에 의해 $\mathbb{Z}_4/\operatorname{Ncl}(\{[0], [2]\})$와 동형입니다. $\mathbb{Z}_4$는 아벨군이므로 정규닫힘은 생성한 부분군 $\{[0], [2]\}$ 그대로이고, 몫군의 원소는 $4/2 = 2$개입니다.
:::
