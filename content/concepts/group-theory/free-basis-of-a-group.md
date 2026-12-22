---
title: 자유 기저
title_en: Free Basis of a Group
aliases: [자유롭다, 자유로운 부분집합, 자유군인 군, 군의 자유 기저, free basis, free subset, free generating set, freely generated group]
kind: definition
field: group-theory
msc: ["20E05"]
level: undergrad
summary: 군 G 의 부분집합 B 의 원소와 역원을 줄인 꼴로 곱한 것이 항등원이 되는 일이 길이 0 말고는 없으면 B 는 자유롭다고 한다. 자유로우면서 G 를 생성하는 부분집합이 자유 기저이고, 자유 기저를 갖는 군을 자유군이라 한다. 자유 기저인 것은 B 에서 나가는 함수가 모두 준동형으로 한 가지로 늘어나는 것과 같다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, image-and-preimage, group, group-basic-properties, power-in-a-group, subgroup, number-groups, order-of-an-element, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, finite-product-in-a-group, subgroup-generated-by-a-subset, word-and-reduced-word, free-group, universal-property-of-free-groups]
sources:
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "3절 첫머리, p. 5; Lemma 6.1 과 그 증명, p. 12–13; Definition 6.4, p. 14"
    checked: original
    note: "출처는 3절 첫머리에서 free basis 라는 말을 쓴다. Lemma 6.1 의 증명은 어떤 집합이 부분군의 자유 기저임을 보일 때 그 집합 위의 길이가 1 이상인 줄인 낱말이 자명하지 않은 원소를 준다는 것을 보이며, 이것이 (1)의 (i)의 판정이다. Definition 6.4 는 S ∩ S⁻¹ = ∅ 이고 항등원을 품지 않는 부분집합 S 만 다루며, (2)의 (iv)는 자유로운 부분집합이 이 두 조건을 만족한다는 말이다."
  - ref: mathlib4-free-groups
    loc: "FreeGroup/Basic.lean:707–730 (range_lift_eq_closure, lift_surjective_iff_closure_range_eq_top, closure_eq_range, closure_range_of), 740–847 (map, freeGroupCongr)"
    checked: original
    note: "출처의 lift 를 B 에서 G 로의 포함 함수에 쓴 것이 이 항목의 λ_B 이고, 그 상이 B 가 생성하는 부분군이라는 것이 range_lift_eq_closure 이다."
  - ref: macdonald-modern-algebra
    loc: "Free Groups 절, Definition 'Free Group' 과 Theorem 'Universal Mapping Property for Free Groups', source/main.ptx:6445–6458, 6476–6496"
    checked: original
    note: "출처는 집합 A 에서 만든 자유군 F(A) 를 다룬다. (3)의 첫 문장과 (4)의 (가) ⇒ (나)는 F(A) 와 그 보편 성질을 아무 군과 그 부분집합의 말로 옮긴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유군 $F(S)$, $\kappa_S$, 글자와 줄인 꼴은 [[free-group|자유군]]과 [[word-and-reduced-word|낱말과 줄인 낱말]]의 것이고, 함수 $\varphi : S \to G$가 정하는 준동형 $\widehat{\varphi} : F(S) \to G$와 $F(h)$는 [[universal-property-of-free-groups|자유군의 보편 성질]]의 것이다. $\langle X \rangle$와 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이고, 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 아래에서 $G$는 군이고 $e$는 그 항등원이다.

$B \subseteq G$라 하자. $b \in B$에서의 값이 $b$인 함수 $B \to G$가 정하는 준동형을 $\lambda_B : F(B) \to G$로 쓴다.

- $\lambda_B$가 단사이면 $B$는 $G$에서 **자유롭다**(free)고 한다.
- $\lambda_B$가 동형사상이면 $B$를 $G$의 **자유 기저**(free basis)라 한다.
- $G$가 자유 기저를 가지면 $G$를 **자유군**(free group)이라 한다.

$n \ge 1$인 정수 $n$과 $b_1, \dots, b_n \in B$, $\delta_1, \dots, \delta_n \in \{1, -1\}$에 대하여, $1 \le i \le n - 1$이고 $b_i = b_{i+1}$인 모든 $i$에서 $\delta_i = \delta_{i+1}$이면, $b_1^{\delta_1} \cdots b_n^{\delta_n}$을 $B$의 원소로 된 길이 $n$인 **줄인 곱**이라 한다.

다음이 성립한다. 아래에서 $B \subseteq G$이다.

1. (줄인 곱으로 하는 판정)
   - (i) $B$가 자유로운 것은 정확히 $n \ge 1$인 모든 정수 $n$에 대하여 $B$의 원소로 된 길이 $n$인 줄인 곱이 모두 $G$에서 $e$가 아닐 때이다.
   - (ii) $B$가 자유 기저인 것은 정확히 $B$가 자유롭고 $G$를 생성할 때이다.
   - (iii) $B$가 자유 기저인 것은 정확히, $e$가 아닌 모든 $g \in G$에 대하여 $g = b_1^{\delta_1} \cdots b_n^{\delta_n}$이고 오른쪽이 줄인 곱인 정수 $n \ge 1$과 열 $(b_1, \delta_1), \dots, (b_n, \delta_n)$이 정확히 하나 있고, $e$에 대해서는 그런 것이 없을 때이다.
2. (자유로운 부분집합)
   - (i) $B$가 자유로우면 $B$는 부분군 $\langle B \rangle$의 자유 기저이고, $B$의 부분집합도 자유롭다.
   - (ii) $\emptyset$은 자유롭다. $\emptyset$이 $G$의 자유 기저인 것은 정확히 $G = \{e\}$일 때이다.
   - (iii) $a \in G$에 대하여 $\{a\}$가 자유로운 것은 정확히 $a$의 [[order-of-an-element|위수]]가 무한할 때이다.
   - (iv) $B$가 자유로우면 $e \notin B$이고, $b \in B$이면 $b^{-1} \notin B$이며, $B$의 원소의 위수는 모두 무한하다.
3. ($F(S)$와의 관계) $S$가 집합이면 $\kappa_S(S)$는 $F(S)$의 자유 기저이다. $\varphi : S \to G$가 함수이면, $\widehat{\varphi}$가 단사인 것은 정확히 $\varphi$가 단사이고 $\varphi(S)$가 자유로울 때이고, $\widehat{\varphi}$가 동형사상인 것은 정확히 $\varphi$가 단사이고 $\varphi(S)$가 $G$의 자유 기저일 때이다. 따라서 $G$가 자유군인 것은 정확히 $G \cong F(S)$인 집합 $S$가 있을 때이다.
4. (보편 성질로 하는 판정) 다음 네 조건은 서로 같다.
   - (가) $B$는 $G$의 자유 기저이다.
   - (나) 모든 군 $K$와 모든 함수 $\varphi : B \to K$에 대하여, 모든 $b \in B$에서 $f(b) = \varphi(b)$인 준동형 $f : G \to K$가 정확히 하나 있다.
   - (다) $B$는 $G$를 생성하고, 모든 군 $K$와 모든 함수 $\varphi : B \to K$에 대하여 모든 $b \in B$에서 $f(b) = \varphi(b)$인 준동형 $f : G \to K$가 있다.
   - (라) $B$는 $G$를 생성하고, 모든 $b \in B$에서 $r(b) = \kappa_B(b)$인 준동형 $r : G \to F(B)$가 있다.
5. (준동형으로 옮기기) $\psi : G \to G'$이 군의 준동형이라 하자.
   - (i) $\psi$를 $B$로 제한한 것이 단사이고 $\psi(B)$가 $G'$에서 자유로우면 $B$는 $G$에서 자유롭다.
   - (ii) $\psi$가 단사이면, $B$가 자유로운 것은 정확히 $\psi(B)$가 자유로울 때이다. 특히 $B$가 $G$의 부분군 $H$의 부분집합이면, $B$가 $H$에서 자유로운 것은 정확히 $G$에서 자유로울 때이다.
   - (iii) $\psi$가 동형사상이면, $B$가 $G$의 자유 기저인 것은 정확히 $\psi(B)$가 $G'$의 자유 기저일 때이다.
6. (원소 하나 바꾸기) $B$가 $G$의 자유 기저이고 $c \in B$, $B_0 = B - \{c\}$라 하자. $B_0 \cup \{c^{-1}\}$은 $G$의 자유 기저이다. $b \in B_0$이면 $B_0 \cup \{bc\}$와 $B_0 \cup \{cb\}$도 $G$의 자유 기저이다.
:::

:::english
The free group $F(S)$, the function $\kappa_S$, letters and reduced forms are as in the entries on free groups and on words and reduced words. The homomorphism $\widehat{\varphi} : F(S) \to G$ determined by a function $\varphi : S \to G$, and $F(h)$, are as in the entry on the universal property of free groups. Let $G$ be a group with identity $e$.

Let $B \subseteq G$. Let $\lambda_B : F(B) \to G$ be the homomorphism determined by the function $B \to G$ whose value at $b$ is $b$. If $\lambda_B$ is injective, $B$ is **free** in $G$. If $\lambda_B$ is an isomorphism, $B$ is a **free basis** of $G$. If $G$ has a free basis, $G$ is a **free group**.

For an integer $n \ge 1$, $b_1, \dots, b_n \in B$ and $\delta_1, \dots, \delta_n \in \{1, -1\}$, if $\delta_i = \delta_{i+1}$ for all $i$ with $1 \le i \le n - 1$ and $b_i = b_{i+1}$, then $b_1^{\delta_1} \cdots b_n^{\delta_n}$ is called a **reduced product** of length $n$ of elements of $B$.

The following hold for $B \subseteq G$.

(1) (i) $B$ is free if and only if for every integer $n \ge 1$ no reduced product of length $n$ of elements of $B$ equals $e$ in $G$. (ii) $B$ is a free basis if and only if $B$ is free and generates $G$. (iii) $B$ is a free basis if and only if every $g \in G$ with $g \ne e$ is a reduced product $b_1^{\delta_1} \cdots b_n^{\delta_n}$ for exactly one integer $n \ge 1$ and one sequence $(b_1, \delta_1), \dots, (b_n, \delta_n)$, and $e$ is not such a product.

(2) (i) If $B$ is free, then $B$ is a free basis of the subgroup $\langle B \rangle$, and every subset of $B$ is free. (ii) $\emptyset$ is free. $\emptyset$ is a free basis of $G$ if and only if $G = \{e\}$. (iii) For $a \in G$, the set $\{a\}$ is free if and only if $a$ has infinite order. (iv) If $B$ is free, then $e \notin B$, $b^{-1} \notin B$ for $b \in B$, and every element of $B$ has infinite order.

(3) If $S$ is a set, $\kappa_S(S)$ is a free basis of $F(S)$. For a function $\varphi : S \to G$, $\widehat{\varphi}$ is injective if and only if $\varphi$ is injective and $\varphi(S)$ is free, and $\widehat{\varphi}$ is an isomorphism if and only if $\varphi$ is injective and $\varphi(S)$ is a free basis of $G$. Hence $G$ is a free group if and only if $G \cong F(S)$ for some set $S$.

(4) The following four conditions are equivalent. (a) $B$ is a free basis of $G$. (b) For every group $K$ and every function $\varphi : B \to K$ there is exactly one homomorphism $f : G \to K$ with $f(b) = \varphi(b)$ for all $b \in B$. (c) $B$ generates $G$, and for every group $K$ and every function $\varphi : B \to K$ there is a homomorphism $f : G \to K$ with $f(b) = \varphi(b)$ for all $b \in B$. (d) $B$ generates $G$, and there is a homomorphism $r : G \to F(B)$ with $r(b) = \kappa_B(b)$ for all $b \in B$.

(5) Let $\psi : G \to G'$ be a homomorphism of groups. (i) If the restriction of $\psi$ to $B$ is injective and $\psi(B)$ is free in $G'$, then $B$ is free in $G$. (ii) If $\psi$ is injective, then $B$ is free if and only if $\psi(B)$ is free. In particular, if $B$ is a subset of a subgroup $H$ of $G$, then $B$ is free in $H$ if and only if it is free in $G$. (iii) If $\psi$ is an isomorphism, then $B$ is a free basis of $G$ if and only if $\psi(B)$ is a free basis of $G'$.

(6) Let $B$ be a free basis of $G$, $c \in B$ and $B_0 = B - \{c\}$. Then $B_0 \cup \{c^{-1}\}$ is a free basis of $G$. If $b \in B_0$, then $B_0 \cup \{bc\}$ and $B_0 \cup \{cb\}$ are free bases of $G$ too.
:::

## 직관

$F(S)$는 집합 $S$에서 만들어 낸 군입니다. 그런데 이미 있는 군 $G$ 안에서 부분집합 $B$가 $F(B)$의 글자들처럼 행동하는지를 묻고 싶을 때가 많습니다. $\lambda_B$는 $B$의 원소로 쓴 형식적인 식을 $G$에서 실제로 계산하는 준동형입니다. 이것이 단사라는 것은 서로 다른 줄인 꼴이 $G$에서 다른 값을 갖는다는 것, 곧 $B$의 원소 사이에 군이면 늘 성립하는 등식 말고는 등식이 없다는 것입니다.

벡터공간의 기저와 견주면 "자유롭다"는 일차독립에, "생성한다"는 생성에 해당하고, (4)는 기저에서 정한 값이 선형사상 하나로 늘어난다는 성질에 해당합니다. 다만 닮은 점은 여기까지입니다. 아래 반례처럼, 자유로운 부분집합을 넓혀 자유 기저로 만들 수 없는 경우가 있습니다.

실제로 자유로움을 확인할 때는 (1)의 (i)이나 (4)의 (라)를 씁니다. 앞의 것은 줄인 곱을 직접 계산하는 길이고, 뒤의 것은 원소를 다시 식으로 읽어 내는 준동형 $r$을 만드는 길입니다.

## 성질의 증명

:::proof
"자유군의 ($n$)"은 [[free-group|자유군]], "보편 성질의 ($n$)"은 [[universal-property-of-free-groups|자유군의 보편 성질]]의 번호이다. 줄인 곱의 조건은 $\langle (b_1, \delta_1), \dots, (b_n, \delta_n) \rangle$이 줄인 낱말이라는 것이고(자유군의 (3)의 (ii)), 보편 성질의 (1)에 의해 이 낱말의 $\lambda_B$에서의 값이 $b_1^{\delta_1} \cdots b_n^{\delta_n}$이다. 포함 함수의 상은 $B$이므로 보편 성질의 (2)의 (i)에 의해 $\lambda_B$의 상은 $\langle B \rangle$이다.

**(1)** (i) 포함 함수에 대한 보편 성질의 (2)의 (ii)이다. (ii) 동형사상은 전단사인 준동형이고 $\lambda_B$가 전사인 것은 $\langle B \rangle = G$인 것과 같다. (iii) $\varepsilon$이 아닌 $F(B)$의 원소는 길이가 $1$ 이상인 줄인 낱말이다. $B$가 자유 기저이면 $\lambda_B$는 전단사이고 $\lambda_B(\varepsilon) = e$이므로 조건이 성립한다. 거꾸로 조건이 성립하면, $e$에 대한 조건과 (i)에 의해 $B$는 자유롭고, $e$가 아닌 $g$에 대한 조건과 $\lambda_B(\varepsilon) = e$에 의해 $\lambda_B$는 전사이므로 (ii)에 의해 자유 기저이다.

**(3)** $B = \varphi(S)$로 두고 $h : S \to B$를 $\varphi$의 공역을 $B$로 줄인 전사함수라 하자. $\lambda_B$를 정하는 포함 함수와 $h$의 합성이 $\varphi$이므로 보편 성질의 (4)의 (i)에 의해 $\widehat{\varphi} = \lambda_B \circ F(h)$이다. $\varphi$가 단사이면 $h$는 전단사이고, 보편 성질의 (4)의 (iv)에 의해 $F(h)$는 동형사상이다. 따라서 이때 $\widehat{\varphi}$가 단사인 것은 $\lambda_B$가 단사인 것과 같고, 동형사상인 것도 서로 같다. $\widehat{\varphi}$가 단사이면 보편 성질의 (2)의 (ii)에 의해 $\varphi$는 단사이다. 이것으로 $\varphi$에 대한 두 문장이 증명된다.

$\varphi = \kappa_S$이면 보편 성질의 (3)의 (iii)에 의해 $\widehat{\kappa_S}$는 항등함수, 곧 동형사상이므로 $\kappa_S(S)$는 $F(S)$의 자유 기저이다. $G$가 자유 기저 $B$를 가지면 $\lambda_B$에 의해 $G \cong F(B)$이다. 거꾸로 $\theta : F(S) \to G$가 동형사상이면 $\varphi = \theta \circ \kappa_S$로 둘 때 보편 성질의 (1)의 유일성에 의해 $\widehat{\varphi} = \theta$이므로 $\varphi(S)$는 $G$의 자유 기저이다.

**(5)** (i) $\psi$의 $B$로의 제한을 $\varphi : B \to G'$이라 하자. 보편 성질의 (3)의 (i)에 의해 $\psi \circ \lambda_B = \widehat{\varphi}$이다. 가정과 (3)에 의해 $\widehat{\varphi}$는 단사이므로 $\lambda_B$도 단사이다. (ii) $\psi$가 단사이면 $\varphi$도 단사이고, $\psi \circ \lambda_B = \widehat{\varphi}$가 단사인 것은 $\lambda_B$가 단사인 것과 같으므로 (3)이 결론이다. 둘째 문장은 $\psi$가 $H$에서 $G$로의 포함인 경우이다. (iii) $\psi$가 동형사상이면 $\widehat{\varphi} = \psi \circ \lambda_B$가 동형사상인 것은 $\lambda_B$가 동형사상인 것과 같으므로 다시 (3)이다.

**(2)** (i) $B$가 자유로우면 (5)의 (ii)에 의해 $\langle B \rangle$에서도 자유롭고, 그 안에서 $B$가 생성하는 부분군은 $\langle B \rangle$이므로(부분집합으로 생성한 부분군의 (5)) (1)의 (ii)에 의해 자유 기저이다. $B' \subseteq B$이면 $B'$의 원소로 된 줄인 곱은 $B$의 원소로 된 줄인 곱이므로 (1)의 (i)에 의해 $B'$도 자유롭다. (ii) $\emptyset$의 원소로 된 길이 $1$ 이상의 줄인 곱은 없으므로 $\emptyset$은 자유롭다. $\langle \emptyset \rangle = \{e\}$이므로 (1)의 (ii)에 의해 둘째 문장이 성립한다.

(iii) $\{a\}$의 원소로 된 줄인 곱에서는 이웃한 두 항이 같으므로 모든 $\delta_i$가 같고, 그 값은 $a^n$이거나 $a^{-n}$이다($n \ge 1$). $a^{-n} = (a^n)^{-1}$이므로 이것들이 모두 $e$가 아닌 것은 $n \ge 1$인 모든 $n$에서 $a^n \ne e$인 것, 곧 $a$의 위수가 무한한 것과 같다. (iv) $b \in B$이면 (i)에 의해 $\{b\}$가 자유로우므로 (iii)에 의해 $b$의 위수는 무한하고, 특히 $b \ne e$이고 $b^2 \ne e$이다. $b^{-1} \in B$라 하고 $c = b^{-1}$로 두자. $b^2 \ne e$이므로 $b \ne c$이고, 그래서 $b^1 c^1$은 길이가 $2$인 줄인 곱인데 그 값이 $e$이므로 (1)의 (i)에 어긋난다.

**(4)** 포함 함수 $B \to G$를 $j$로 쓰면 $\widehat{j} = \lambda_B$이고, $f(b) = \varphi(b)$가 모든 $b \in B$에서 성립한다는 것은 $f \circ j = \varphi$이다. 그래서 (가)와 (나)가 서로 같다는 것은 보편 성질의 (5)이다. (나)이면 (가)이므로 (1)의 (ii)에 의해 $B$는 $G$를 생성하고, 따라서 (다)이다. (다)에서 $K = F(B)$, $\varphi = \kappa_B$로 두면 (라)이다. (라)를 가정하자. $r \circ \lambda_B \circ \kappa_B = r \circ j = \kappa_B$이므로 보편 성질의 (1)의 유일성에 의해 $r \circ \lambda_B$는 $F(B)$의 항등함수이다. 따라서 $\lambda_B$는 단사이고, $B$가 $G$를 생성하므로 (1)의 (ii)에 의해 (가)이다.

**(6)** (4)의 (나)에 의해, $B_0$의 원소에서는 그 원소 자신을, $c$에서는 $d \in G$를 값으로 하는 준동형 $G \to G$가 정확히 하나 있다. 이것을 $\alpha_d$로 쓰자. $\alpha_c$는 항등함수이다.

$\alpha_{c^{-1}}(\alpha_{c^{-1}}(c)) = \alpha_{c^{-1}}(c)^{-1} = c$이므로 (나)의 유일성에 의해 $\alpha_{c^{-1}} \circ \alpha_{c^{-1}}$은 항등함수이다. $b \in B_0$이면
$$
\begin{aligned}
\alpha_{bc}(\alpha_{b^{-1}c}(c)) &= \alpha_{bc}(b)^{-1} \alpha_{bc}(c) \\
&= b^{-1} b c = c, \\
\alpha_{b^{-1}c}(\alpha_{bc}(c)) &= b\, b^{-1} c = c
\end{aligned}
$$
이고 두 준동형은 $B_0$의 원소를 움직이지 않으므로 $\alpha_{bc}$와 $\alpha_{b^{-1}c}$는 서로 역함수이다. 같은 방법으로 $\alpha_{cb}(\alpha_{cb^{-1}}(c)) = cb\,b^{-1} = c$, $\alpha_{cb^{-1}}(\alpha_{cb}(c)) = cb^{-1}b = c$이므로 $\alpha_{cb}$와 $\alpha_{cb^{-1}}$은 서로 역함수이다. 그러므로 $\alpha_{c^{-1}}$, $\alpha_{bc}$, $\alpha_{cb}$는 $G$에서 $G$로의 동형사상이고, (5)의 (iii)에 의해 $B$의 상 $B_0 \cup \{c^{-1}\}$, $B_0 \cup \{bc\}$, $B_0 \cup \{cb\}$는 $G$의 자유 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[정수의 덧셈군]
$(\mathbb{Z}, +)$에서 $\{1\}$과 $\{-1\}$은 자유 기저입니다. $1$과 $-1$의 위수가 무한하고 각각 $\mathbb{Z}$를 생성하기 때문입니다. 서로 다른 두 정수 $a$, $b$를 원소로 갖는 부분집합은 자유롭지 않습니다. 네 항의 곱 $a b a^{-1} b^{-1}$은 줄인 곱인데, 덧셈으로 쓰면 그 값이 $a + b - a - b = 0$이기 때문입니다. 따라서 $\mathbb{Z}$의 자유 기저는 원소가 하나이고 $\mathbb{Z}$를 생성해야 하므로 위의 둘뿐입니다.
:::

:::example[두 원소로 만든 자유군의 여러 자유 기저]
$S = \{x, y\}$, $x \ne y$라 하면 (3)에 의해 $\{x, y\}$는 $F(S)$의 자유 기저이고, (6)을 되풀이하면 $\{x, xy\}$, $\{x, x^2y\}$, $\{x, x^3y\}$, …도 자유 기저입니다. $x$와 $xy$로 $y$를 쓰면 $y = x^{-1}(xy)$입니다. 이 자유 기저들은 두 번째 원소의 길이가 서로 다르므로 모두 다릅니다.
:::

:::counterexample[자유롭지만 자유 기저로 넓힐 수 없는 부분집합]
$(\mathbb{Z}, +)$에서 $\{2\}$는 위수가 무한한 원소 하나이므로 자유롭지만, 생성하는 부분군이 짝수 전체이므로 자유 기저가 아닙니다. $\{2\}$에 원소를 더 넣으면 위의 예시에서 본 대로 자유롭지 않게 되므로, $\{2\}$를 품는 자유 기저는 없습니다.
:::

:::counterexample[생성하지만 자유롭지 않은 부분집합]
$(\mathbb{Z}, +)$에서 $\{2, 3\}$은 $1 = 3 - 2$이므로 $\mathbb{Z}$를 생성하지만, 원소가 둘이므로 자유롭지 않습니다. $\{2, 3\}$의 진부분집합 $\emptyset$, $\{2\}$, $\{3\}$은 어느 것도 $\mathbb{Z}$를 생성하지 않으므로, 이 집합에서 원소를 빼서 자유 기저를 얻을 수도 없습니다.
:::

:::counterexample[원소가 둘 이상인 유한군은 자유군이 아니다]
유한군 $G$의 원소는 위수가 유한하므로 (2)의 (iv)에 의해 자유로운 부분집합은 $\emptyset$뿐입니다. $\emptyset$이 자유 기저인 군은 자명군뿐이므로, 유한군 가운데 자유군은 자명군 하나입니다.
:::

## 확인 질문

:::check[(5)의 (i)에서 "$\psi$를 $B$로 제한한 것이 단사이다"라는 가정이 필요한가?]
필요합니다. $\psi : G \to \mathbb{Z}$가 $G = \mathbb{Z} \times \mathbb{Z}$의 첫째 성분을 주는 준동형이고 $B = \{(1, 0), (1, 1)\}$이면 $\psi(B) = \{1\}$은 $\mathbb{Z}$에서 자유롭습니다. 그러나 $G$는 아벨군이고 $B$의 두 원소 $a \ne b$에 대해 줄인 곱 $a b a^{-1} b^{-1}$이 항등원이므로 $B$는 자유롭지 않습니다.
:::

:::check[$B$와 $C$가 자유로우면 $B \cup C$도 자유로운가?]
그렇지 않을 수 있습니다. $F(\{x\})$에서 $\{x\}$와 $\{x^2\}$은 원소의 위수가 무한하므로 각각 자유롭지만, $b = x$, $c = x^2$으로 두면 $b\,b\,c^{-1}$은 길이가 $3$인 줄인 곱이고 그 값이 항등원입니다.
:::

:::check[(6)에서 $b = c$로 두면 어떻게 되는가?]
$b \in B_0$이라는 가정이 깨집니다. $c$ 대신 $c \cdot c = c^2$을 넣은 $B_0 \cup \{c^2\}$은 자유 기저가 아닙니다. (4)의 (나)에 의해 $B_0$의 원소에서는 $0$, $c$에서는 $1$인 준동형 $f : G \to (\mathbb{Z}, +)$가 있는데, $B_0 \cup \{c^2\}$의 원소에서 $f$의 값은 모두 짝수이므로 그것이 생성하는 부분군은 $f$의 값이 $1$인 $c$를 품지 않습니다.
:::
