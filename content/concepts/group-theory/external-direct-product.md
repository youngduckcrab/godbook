---
title: 두 군의 직곱
title_en: Direct Product of Two Groups
aliases: [직곱, 외부 직곱, 군의 직곱, direct product, external direct product, direct product of groups]
kind: theorem
field: group-theory
msc: ["20A05"]
level: undergrad
summary: 두 군 G, H의 곱집합 G × H에 성분마다의 곱 (g₁, h₁)(g₂, h₂) = (g₁g₂, h₁h₂)를 주면 군이 되고, 이것을 G와 H의 직곱이라 한다. 거듭제곱은 성분마다 계산되고 원소의 위수는 두 성분의 위수의 최소공배수이며, 사영과 포함은 준동형이고, 동형인 군끼리의 직곱은 동형이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, cartesian-product, finite-set, number-of-elements-is-unique, number-of-elements-of-finite-vector-space, binary-operation, group, group-basic-properties, subgroup, subgroup-criteria, subgroup-examples, power-in-a-group, order-of-an-element, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, normal-subgroup, number-groups, integers-modulo-n, divisibility, prime-number, well-ordering-principle, least-common-multiple, greatest-common-divisor, symmetric-group, order-of-symmetric-group, cycle-permutation]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.2절 Direct Products 의 External Direct Products, Proposition 9.13 과 그 증명, Example 9.14, 9.15, 직곱의 이름(번호 없음) (p.118), Theorem 9.17 과 그 증명, Example 9.19 (p.119); 9.4 Exercises, 연습문제 47, 48, 50, 52 (p.124); 3.3절 Example 3.28 (p.39); 13.1절 Example 13.1 (p.158); 13.4 Exercises, 연습문제 4 (e) (p.166)와 그 힌트 (p.327); 9.3 Reading Questions, 1 (p.121); 9.4 Exercises, 연습문제 16 (a) (p.122)"
    checked: original
    note: "(1)은 출처 Proposition 9.13(p.118, 군 G 와 H 에 대하여 곱집합 G × H 는 (g₁, h₁)(g₂, h₂) = (g₁g₂, h₁h₂) 로 군이다)이고, 이름은 출처가 그 뒤 문단(p.118)에서 붙인 'external direct product' 이다. 이 항목은 '직곱'이라 부르고, 다른 항목의 '내부 직곱'과 구별할 때만 '외부'를 붙인다. 출처의 증명은 항등원 (e_G, e_H) 와 역원 (g⁻¹, h⁻¹) 을 적고 결합법칙은 'follows directly from the associativity of G and H' 로 넘긴다. 이 항목은 결합법칙도 성분마다 쓴다. (2)의 위수는 출처 Theorem 9.17(p.119, g 와 h 의 위수가 유한한 r, s 이면 (g, h) 의 위수는 r 과 s 의 최소공배수)이다. 출처의 증명은 (g, h)^m = (g^m, h^m) 을 증명 없이 쓰고 'n must divide m' 의 근거를 적지 않는다. 이 항목은 (g, h)^k = (g^k, h^k) 를 모든 정수 k 에서 사영의 준동형 성질로 보이고, 나머지는 최소공배수의 (2)로 한다. 또 위수가 유한한 것이 두 성분의 위수가 모두 유한할 때라는 것도 진술한다(출처는 유한한 경우만 진술한다). (6)의 동형은 출처 연습문제 9.4.47(p.124, 'If G ≅ Ḡ and H ≅ H̄, show that G × H ≅ Ḡ × H̄' — pdftotext 에서는 윗줄이 지워지므로 PDF 그 쪽의 그림으로 확인했다)과 9.4.48(p.124, G × H ≅ H × G)이고, (7)은 연습문제 9.4.50(p.124, A × B 는 아벨군일 필요충분조건은 A 와 B 가 아벨군)이며, (8)의 첫 문장은 연습문제 9.4.52(p.124, H₁, H₂ 가 G₁, G₂ 의 부분군이면 H₁ × H₂ 는 G₁ × G₂ 의 부분군)이다. (3)의 원소의 개수, (4)의 사영·포함과 그 핵, (5)의 두 준동형의 짝, (9)의 결합은 출처에 명제로 없다(검색어 'projection', '|G × H', 'order of G × H', '(G × H) × K', '{e} × H', 'coordinate' 로 책 전체를 찾았고 9.4 연습문제를 처음부터 읽었다). 덧셈 표기의 직곱의 성분마다의 합은 출처 Example 9.14(p.118, ℝ × ℝ)와 3.3절 Example 3.28(p.39, ℤ₂ × ℤ₂ 의 'coordinatewise' 연산)에 있다. 예시 '$S_3 \\times \\mathbb{Z}_4$의 원소의 위수'는 출처 Example 9.19(p.119, (8, 56) ∈ ℤ₁₂ × ℤ₆₀ 의 위수 15)와 같은 종류의 계산이고, S₃ × ℤ₄ 는 출처 연습문제 13.4.4 (e)(p.166)에 나오는 군이다. 출처 9.3절 읽기 문제 1(p.121, ℤ₄ × ℤ₈ 에서 (1, 2) 의 위수)과 연습문제 9.4.16 (a)(p.122, ℤ₄ × ℤ₆ 에서 (3, 4) 의 위수)도 (2)를 쓰는 같은 종류의 계산이다. 연습문제 13.4.4 (e) 의 힌트(p.327)는 S₃ × ℤ₄ 의 부분군 S₃ × {0}, S₃ × ⟨2⟩ 를 적는데, 이것은 (8)의 첫 문장의 H₁ × H₂ 꼴이다. 예시 '$\\mathbb{Z} \\times \\mathbb{Z}_2$에서 위수가 무한한 원소'의 군과 같은 꼴의 ℤ × ℤ_n 은 출처 Example 13.1(p.158, ℤ × ℤ_n 은 무한군이지만 {(1, 0), (0, 1)} 로 유한 생성된다)에 나온다. 반례 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_2$의 부분군 $\\{([0], [0]), ([1], [1])\\}$'의 부분군은 출처 Example 3.28(p.39)의 H₃ = {(0, 0), (1, 1)} 과 같은 대상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(|G×H| 출처 주장 대조, 출처 2.4.25 의 음수 반례). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$와 $H$가 [[group|군]]이고 $e$, $e'$이 각각 그 항등원이라 하자. 곱집합 $G \times H$와 순서쌍의 같음은 [[cartesian-product|순서쌍과 곱집합]]의 것이고, 준동형, 핵, 동형사상과 $\cong$은 [[group-homomorphism|군 준동형]], [[homomorphism-kernel-and-image|준동형의 핵과 상]], [[group-isomorphism|군의 동형]]의 것이다. $G \times H$ 위의 [[binary-operation|이항연산]]을 모든 $g_1, g_2 \in G$와 $h_1, h_2 \in H$에서
$$(g_1, h_1)(g_2, h_2) = (g_1g_2, h_1h_2)$$
로 정한다. 곧 첫째 성분은 $G$에서, 둘째 성분은 $H$에서 곱한다. $G$나 $H$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 아벨군이면 그 성분의 곱은 합으로 읽는다.

1. (군) 이 연산으로 $G \times H$는 군이고, 항등원은 $(e, e')$이며 $(g, h)$의 역원은 $(g^{-1}, h^{-1})$이다. 이 군을 $G$와 $H$의 **직곱**(direct product)이라 하고 같은 기호 $G \times H$로 쓴다. $G$와 $H$가 둘 다 덧셈 표기로 쓰는 아벨군이면 $G \times H$도 아벨군이고((7)), 덧셈 표기로 $(a, b) + (c, d) = (a + c, b + d)$, 항등원 $(0, 0)$, $-(a, b) = (-a, -b)$로 쓴다.
2. (거듭제곱과 위수) $(g, h) \in G \times H$이면 모든 정수 $k$에서 $(g, h)^k = (g^k, h^k)$이다([[power-in-a-group|군의 거듭제곱]]). $(g, h)$의 위수가 유한한 것은 정확히 $g$와 $h$의 위수가 둘 다 유한할 때이고([[order-of-an-element|원소의 위수]]), 그때
   $$\operatorname{ord}(g, h) = \operatorname{lcm}(\operatorname{ord}(g), \operatorname{ord}(h))$$
   이다. 최소공배수는 [[least-common-multiple|최소공배수]]의 것이다.
3. (원소의 개수) $G$와 $H$가 유한군이면 $G \times H$는 유한군이고 $|G \times H| = |G| \cdot |H|$이다.
4. (사영과 포함) 함수 $p_1 : G \times H \to G$, $p_2 : G \times H \to H$를 $p_1(g, h) = g$, $p_2(g, h) = h$로, $\iota_1 : G \to G \times H$, $\iota_2 : H \to G \times H$를 $\iota_1(g) = (g, e')$, $\iota_2(h) = (e, h)$로 정한다.
   - (i) $p_1$과 $p_2$는 전사인 준동형이고, $\operatorname{Ker} p_1 = \{e\} \times H$, $\operatorname{Ker} p_2 = G \times \{e'\}$이다.
   - (ii) $\iota_1$과 $\iota_2$는 단사인 준동형이고, 그 상은 각각 $G \times \{e'\}$와 $\{e\} \times H$이다.
   - (iii) $G \times \{e'\}$와 $\{e\} \times H$는 $G \times H$의 [[normal-subgroup|정규부분군]]이고, 군으로서 $G \times \{e'\} \cong G$, $\{e\} \times H \cong H$이다.
5. (두 준동형의 짝) $K$가 군이고 $\alpha : K \to G$와 $\beta : K \to H$가 준동형이면, 각 $x \in K$에서의 값이 $(\alpha(x), \beta(x))$인 함수 $K \to G \times H$는 준동형이고 그 핵은 $\operatorname{Ker} \alpha \cap \operatorname{Ker} \beta$이다.
6. (준동형의 곱과 동형) $G'$과 $H'$이 군이고 $\varphi : G \to G'$, $\psi : H \to H'$이 준동형이면, 각 $(g, h)$에서의 값이 $(\varphi(g), \psi(h))$인 함수 $G \times H \to G' \times H'$은 준동형이다. $\varphi$와 $\psi$가 동형사상이면 이 함수도 동형사상이다. 따라서 $G \cong G'$이고 $H \cong H'$이면 $G \times H \cong G' \times H'$이다. 또 각 $(g, h)$에서의 값이 $(h, g)$인 함수 $G \times H \to H \times G$는 동형사상이고, 따라서 $G \times H \cong H \times G$이다.
7. (아벨군) $G \times H$가 아벨군인 것은 정확히 $G$와 $H$가 둘 다 아벨군일 때이다.
8. (부분군의 직곱) $A$가 $G$의 [[subgroup|부분군]]이고 $B$가 $H$의 부분군이면 $A \times B$는 $G \times H$의 부분군이고, $G \times H$의 연산을 $A \times B$로 제한한 연산은 군 $A$와 군 $B$의 직곱의 연산과 같다. $A$와 $B$가 각각 $G$와 $H$의 정규부분군이면 $A \times B$는 $G \times H$의 정규부분군이다.
9. (결합) $K$가 군이면 각 $((g, h), k)$에서의 값이 $(g, (h, k))$인 함수 $(G \times H) \times K \to G \times (H \times K)$는 동형사상이다.
:::

:::english
Let $G$ and $H$ be groups with identities $e$ and $e'$. The Cartesian product $G \times H$ and equality of ordered pairs are as in the entry on Cartesian products, and homomorphisms, kernels, isomorphisms and $\cong$ are as in the corresponding entries. Define a binary operation on $G \times H$ by
$$(g_1, h_1)(g_2, h_2) = (g_1g_2, h_1h_2)$$
for all $g_1, g_2 \in G$ and $h_1, h_2 \in H$; that is, first components are multiplied in $G$ and second components in $H$. If $G$ or $H$ is an abelian group written additively as in the entry on groups of numbers, the product in that component is read as a sum.

1. (Group) With this operation $G \times H$ is a group, its identity is $(e, e')$, and the inverse of $(g, h)$ is $(g^{-1}, h^{-1})$. This group is called the **direct product** of $G$ and $H$ and is denoted by the same symbol $G \times H$. If $G$ and $H$ are both abelian groups written additively, then $G \times H$ is also abelian (by (7)), and we write it additively: $(a, b) + (c, d) = (a + c, b + d)$, identity $(0, 0)$, $-(a, b) = (-a, -b)$.
2. (Powers and orders) If $(g, h) \in G \times H$, then $(g, h)^k = (g^k, h^k)$ for every integer $k$. The element $(g, h)$ has finite order if and only if both $g$ and $h$ have finite order, and in that case
   $$\operatorname{ord}(g, h) = \operatorname{lcm}(\operatorname{ord}(g), \operatorname{ord}(h)),$$
   where the least common multiple is as in the entry on least common multiples.
3. (Number of elements) If $G$ and $H$ are finite groups, then $G \times H$ is a finite group and $|G \times H| = |G| \cdot |H|$.
4. (Projections and inclusions) Define $p_1 : G \times H \to G$, $p_2 : G \times H \to H$ by $p_1(g, h) = g$, $p_2(g, h) = h$, and $\iota_1 : G \to G \times H$, $\iota_2 : H \to G \times H$ by $\iota_1(g) = (g, e')$, $\iota_2(h) = (e, h)$.
   - (i) $p_1$ and $p_2$ are surjective homomorphisms, with $\operatorname{Ker} p_1 = \{e\} \times H$ and $\operatorname{Ker} p_2 = G \times \{e'\}$.
   - (ii) $\iota_1$ and $\iota_2$ are injective homomorphisms whose images are $G \times \{e'\}$ and $\{e\} \times H$, respectively.
   - (iii) $G \times \{e'\}$ and $\{e\} \times H$ are normal subgroups of $G \times H$, and as groups $G \times \{e'\} \cong G$ and $\{e\} \times H \cong H$.
5. (Pairing two homomorphisms) If $K$ is a group and $\alpha : K \to G$ and $\beta : K \to H$ are homomorphisms, then the function $K \to G \times H$ whose value at each $x \in K$ is $(\alpha(x), \beta(x))$ is a homomorphism, and its kernel is $\operatorname{Ker} \alpha \cap \operatorname{Ker} \beta$.
6. (Products of homomorphisms and isomorphisms) If $G'$ and $H'$ are groups and $\varphi : G \to G'$, $\psi : H \to H'$ are homomorphisms, then the function $G \times H \to G' \times H'$ whose value at each $(g, h)$ is $(\varphi(g), \psi(h))$ is a homomorphism. If $\varphi$ and $\psi$ are isomorphisms, so is this function. Hence $G \cong G'$ and $H \cong H'$ imply $G \times H \cong G' \times H'$. Moreover, the function $G \times H \to H \times G$ whose value at each $(g, h)$ is $(h, g)$ is an isomorphism, so $G \times H \cong H \times G$.
7. (Abelian groups) $G \times H$ is abelian if and only if both $G$ and $H$ are abelian.
8. (Products of subgroups) If $A$ is a subgroup of $G$ and $B$ is a subgroup of $H$, then $A \times B$ is a subgroup of $G \times H$, and the operation of $G \times H$ restricted to $A \times B$ is the operation of the direct product of the groups $A$ and $B$. If $A$ and $B$ are normal subgroups of $G$ and $H$, respectively, then $A \times B$ is a normal subgroup of $G \times H$.
9. (Associativity) If $K$ is a group, then the function $(G \times H) \times K \to G \times (H \times K)$ whose value at each $((g, h), k)$ is $(g, (h, k))$ is an isomorphism.
:::

## 직관

번호 자물쇠에 다이얼이 두 개 있고, 왼쪽 다이얼과 오른쪽 다이얼이 따로 돈다고 합시다. 자물쇠의 상태는 두 다이얼의 상태의 짝이고, 두 동작을 잇따라 하는 것은 왼쪽은 왼쪽끼리, 오른쪽은 오른쪽끼리 잇는 것입니다. 직곱 $G \times H$가 바로 이것입니다. 왼쪽 다이얼의 동작이 $G$의 원소, 오른쪽이 $H$의 원소이고, 곱이 성분마다 따로 계산된다는 것이 비유의 "따로 돈다"에 해당합니다.

같은 동작을 되풀이해 자물쇠가 처음 상태로 돌아오려면 두 다이얼이 동시에 처음 상태여야 합니다. 왼쪽이 $r$번마다, 오른쪽이 $s$번마다 돌아온다면 둘이 함께 돌아오는 횟수는 $r$과 $s$의 공배수이고, 가장 처음은 최소공배수입니다. 이것이 (2)입니다. 한쪽이 끝내 돌아오지 않으면 자물쇠도 돌아오지 않습니다.

직곱 안에는 $G$와 $H$가 $G \times \{e'\}$와 $\{e\} \times H$로 들어 있고((4)), 두 다이얼은 서로 간섭하지 않으므로 이 두 부분군의 원소끼리는 교환됩니다(아래 확인 질문). 이 성질이 다음 항목들에서 군을 직곱으로 나누는 기준이 됩니다.

## 증명

:::idea
모든 성질이 성분마다의 계산으로 $G$와 $H$의 성질로 돌아간다. 두 순서쌍은 성분이 모두 같을 때 같으므로, 등식은 두 사영을 거쳐 확인한다.
:::

:::hint
(2)의 첫 등식은 $p_1$과 $p_2$가 준동형이라는 것과 [[group-homomorphism|군 준동형]]의 (3)으로 얻을 수 있습니다.
:::

:::hint
위수는 "$(g, h)^k = (e, e')$인 것은 정확히 $g^k = e$이고 $h^k = e'$일 때"를 [[order-of-an-element|원소의 위수]]의 (2)와 [[least-common-multiple|최소공배수]]의 (2)로 바꿔 쓰면 됩니다.
:::

:::proof
아래에서 두 순서쌍 $(x, y)$, $(x', y')$이 같은 것은 정확히 $x = x'$이고 $y = y'$일 때라는 [[cartesian-product|곱집합]]의 정의를 "순서쌍의 같음"이라 부른다.

**연산.** $(g_1, h_1), (g_2, h_2) \in G \times H$이면 $g_1g_2 \in G$, $h_1h_2 \in H$가 하나씩 정해지므로 $(g_1g_2, h_1h_2)$는 $G \times H$의 원소 하나로 정해진다. 따라서 위의 규칙은 [[function|함수]] $(G \times H) \times (G \times H) \to G \times H$, 곧 [[binary-operation|이항연산]]이다.

**(1)** *결합법칙.* [[group|군]]의 (1)을 $G$와 $H$에 쓰면
$$\begin{aligned} &\bigl((g_1, h_1)(g_2, h_2)\bigr)(g_3, h_3) \\ &\quad = ((g_1g_2)g_3, (h_1h_2)h_3) \\ &\quad = (g_1(g_2g_3), h_1(h_2h_3)) \\ &\quad = (g_1, h_1)\bigl((g_2, h_2)(g_3, h_3)\bigr) \end{aligned}$$
이다. *항등원.* $(e, e')(g, h) = (eg, e'h) = (g, h)$이고 $(g, h)(e, e') = (g, h)$이다. *역원.* $(g, h)(g^{-1}, h^{-1}) = (gg^{-1}, hh^{-1}) = (e, e')$이고 $(g^{-1}, h^{-1})(g, h) = (e, e')$이다. 따라서 군의 (1)–(3)이 성립해 $G \times H$는 군이고, 항등원과 역원은 하나뿐이므로([[binary-operation|이항연산]]의 (1)과 (2)) 그 항등원은 $(e, e')$, $(g, h)$의 역원은 $(g^{-1}, h^{-1})$이다. 두 군이 덧셈 표기로 쓰는 아벨군이면 (7)에 의해 $G \times H$도 아벨군이므로 덧셈 표기를 쓸 수 있다.

**(4)** (i) $p_1((g_1, h_1)(g_2, h_2)) = p_1(g_1g_2, h_1h_2) = g_1g_2 = p_1(g_1, h_1)p_1(g_2, h_2)$이므로 $p_1$은 준동형이고, $g \in G$이면 $g = p_1(g, e')$이므로 전사이다. $p_1(g, h) = e$인 것은 정확히 $g = e$일 때이므로 $\operatorname{Ker} p_1 = \{(e, h) : h \in H\} = \{e\} \times H$이다. $p_2$도 같은 계산으로, $p_2((g_1, h_1)(g_2, h_2)) = h_1h_2$, $h = p_2(e, h)$, $p_2(g, h) = e'$인 것은 정확히 $h = e'$일 때이므로 전사인 준동형이고 $\operatorname{Ker} p_2 = G \times \{e'\}$이다.

(ii) $\iota_1(g_1g_2) = (g_1g_2, e') = (g_1g_2, e'e') = (g_1, e')(g_2, e') = \iota_1(g_1)\iota_1(g_2)$이므로 $\iota_1$은 준동형이고, $\iota_1(g_1) = \iota_1(g_2)$이면 순서쌍의 같음에 의해 $g_1 = g_2$이므로 단사이다. 상은 $\{(g, e') : g \in G\} = G \times \{e'\}$이다. $\iota_2(h_1h_2) = (ee, h_1h_2) = \iota_2(h_1)\iota_2(h_2)$이고 같은 까닭으로 $\iota_2$는 단사인 준동형이며 상은 $\{e\} \times H$이다.

(iii) (i)과 [[normal-subgroup|정규부분군]]의 (4)에 의해 두 핵 $\{e\} \times H$와 $G \times \{e'\}$은 $G \times H$의 정규부분군이다. (ii)와 [[group-isomorphism|군의 동형]]의 (4)에 의해 $G \cong \iota_1(G) = G \times \{e'\}$이고 $H \cong \iota_2(H) = \{e\} \times H$이며, 같은 항목의 (2)의 대칭에 의해 $G \times \{e'\} \cong G$, $\{e\} \times H \cong H$이다. 여기서 $G \times \{e'\}$와 $\{e\} \times H$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]에 의해 부분군이고 제한한 연산으로 군이다.

**(2)** $k$가 정수이면 (4)의 (i)과 [[group-homomorphism|군 준동형]]의 (3)에 의해 $p_1((g, h)^k) = p_1(g, h)^k = g^k$이고 $p_2((g, h)^k) = h^k$이다. $(g, h)^k$는 $G \times H$의 원소이므로 어떤 $(x, y)$이고, $x = p_1(x, y) = g^k$, $y = h^k$이다. 따라서 $(g, h)^k = (g^k, h^k)$이다.

그러므로 (1)과 순서쌍의 같음에 의해, 정수 $k$에서 $(g, h)^k = (e, e')$인 것은 정확히 $g^k = e$이고 $h^k = e'$일 때이다. 이것을 (가)라 부른다.

$(g, h)$의 위수가 유한하면 $(g, h)^N = (e, e')$인 자연수 $N$이 있고, (가)에 의해 $g^N = e$, $h^N = e'$이므로 $g$와 $h$의 위수가 유한하다. 거꾸로 $g$와 $h$의 위수가 유한하고 $r = \operatorname{ord}(g)$, $s = \operatorname{ord}(h)$, $L = \operatorname{lcm}(r, s)$라 하자. 정수 $k$에 대하여 (가)와 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $(g, h)^k = (e, e')$인 것은 정확히 $r \mid k$이고 $s \mid k$일 때이고, [[least-common-multiple|최소공배수]]의 (2)에 의해 그것은 정확히 $L \mid k$일 때이다. $L \mid L$이므로 $(g, h)^L = (e, e')$이고 $L$은 자연수이다. $n$이 $(g, h)^n = (e, e')$인 자연수이면 $L \mid n$이고, $L$은 자연수 $n$의 양의 약수이므로 [[prime-number|소수]]의 진술에 의해 $L \le n$이다. 원소의 위수의 정의의 마지막 문장에 의해 $(g, h)$의 위수는 유한하고 $\operatorname{ord}(g, h) = L$이다.

**(3)** [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 $G \times H$는 유한집합이고 $|G \times H| = |G| \cdot |H|$이다.

**(5)** $f : K \to G \times H$를 $f(x) = (\alpha(x), \beta(x))$로 두면, $x, y \in K$에서
$$\begin{aligned} f(xy) &= (\alpha(xy), \beta(xy)) \\ &= (\alpha(x)\alpha(y), \beta(x)\beta(y)) \\ &= (\alpha(x), \beta(x))(\alpha(y), \beta(y)) \\ &= f(x)f(y) \end{aligned}$$
이므로 $f$는 준동형이다. (1)과 순서쌍의 같음에 의해 $f(x) = (e, e')$인 것은 정확히 $\alpha(x) = e$이고 $\beta(x) = e'$일 때이므로 $\operatorname{Ker} f = \operatorname{Ker} \alpha \cap \operatorname{Ker} \beta$이다.

**(6)** $F(g, h) = (\varphi(g), \psi(h))$로 두면
$$\begin{aligned} &F\bigl((g_1, h_1)(g_2, h_2)\bigr) \\ &\quad = (\varphi(g_1g_2), \psi(h_1h_2)) \\ &\quad = (\varphi(g_1)\varphi(g_2), \psi(h_1)\psi(h_2)) \\ &\quad = F(g_1, h_1)F(g_2, h_2) \end{aligned}$$
이므로 $F$는 $G \times H$에서 $G' \times H'$으로의 준동형이다. $\varphi$와 $\psi$가 동형사상, 곧 전단사인 준동형이라 하자. $F(g_1, h_1) = F(g_2, h_2)$이면 순서쌍의 같음에 의해 $\varphi(g_1) = \varphi(g_2)$, $\psi(h_1) = \psi(h_2)$이고 단사이므로 $g_1 = g_2$, $h_1 = h_2$이다. $(x, y) \in G' \times H'$이면 전사이므로 $x = \varphi(g)$, $y = \psi(h)$인 $g$, $h$가 있고 $(x, y) = F(g, h)$이다. 따라서 $F$는 [[injective-surjective-bijective|전단사]]이고 동형사상이다. $G \cong G'$, $H \cong H'$이면 동형사상 $\varphi$, $\psi$가 있으므로 $G \times H \cong G' \times H'$이다.

$\tau(g, h) = (h, g)$로 두면 $\tau((g_1, h_1)(g_2, h_2)) = (h_1h_2, g_1g_2) = (h_1, g_1)(h_2, g_2) = \tau(g_1, h_1)\tau(g_2, h_2)$이므로 $\tau$는 준동형이다. 같은 식으로 정한 $\tau' : H \times G \to G \times H$, $\tau'(h, g) = (g, h)$에 대하여 $\tau' \circ \tau$와 $\tau \circ \tau'$는 항등함수이므로 [[inverse-function|역함수]]의 성질에 의해 $\tau$는 전단사이다. 따라서 $\tau$는 동형사상이다.

**(7)** $G$와 $H$가 아벨군이면 $(g_1, h_1)(g_2, h_2) = (g_1g_2, h_1h_2) = (g_2g_1, h_2h_1) = (g_2, h_2)(g_1, h_1)$이다. 거꾸로 $G \times H$가 아벨군이고 $g_1, g_2 \in G$이면 $(g_1g_2, e') = (g_1, e')(g_2, e') = (g_2, e')(g_1, e') = (g_2g_1, e')$이므로 순서쌍의 같음에 의해 $g_1g_2 = g_2g_1$이다. $h_1, h_2 \in H$이면 같은 계산을 $(e, h_1)$, $(e, h_2)$에 하여 $h_1h_2 = h_2h_1$을 얻는다.

**(8)** [[subgroup-criteria|부분군 판정법]]의 (1)을 쓴다. [[subgroup|부분군]]의 (1)에 의해 $e \in A$, $e' \in B$이므로 $(e, e') \in A \times B$이다. $(a_1, b_1), (a_2, b_2) \in A \times B$이면 $a_1a_2 \in A$, $b_1b_2 \in B$이므로 곱 $(a_1a_2, b_1b_2)$가 $A \times B$에 든다. $(a, b) \in A \times B$이면 부분군의 (2)에 의해 $a^{-1} \in A$, $b^{-1} \in B$이므로 (1)의 역원 $(a^{-1}, b^{-1})$이 $A \times B$에 든다. 따라서 $A \times B$는 $G \times H$의 부분군이다. 부분군의 (3)에 의해 군 $A$의 곱 $a_1a_2$는 $G$의 곱과 같고 $B$도 마찬가지이므로, 제한한 연산의 $((a_1, b_1), (a_2, b_2))$에서의 값 $(a_1a_2, b_1b_2)$는 군 $A$와 $B$의 직곱의 연산의 값과 같다. 따라서 두 이항연산은 같다.

$A$와 $B$가 정규부분군이면, $(g, h) \in G \times H$와 $(a, b) \in A \times B$에서 (1)에 의해 $(g, h)(a, b)(g, h)^{-1} = (gag^{-1}, hbh^{-1})$이고, [[normal-subgroup|정규부분군]]의 정의에 의해 $gag^{-1} \in A$, $hbh^{-1} \in B$이므로 이것은 $A \times B$에 든다.

**(9)** $\theta((g, h), k) = (g, (h, k))$로 두면
$$\begin{aligned} &\theta\bigl(((g_1, h_1), k_1)((g_2, h_2), k_2)\bigr) \\ &\quad = \theta((g_1g_2, h_1h_2), k_1k_2) \\ &\quad = (g_1g_2, (h_1h_2, k_1k_2)) \\ &\quad = (g_1, (h_1, k_1))(g_2, (h_2, k_2)) \end{aligned}$$
이므로 $\theta$는 준동형이다. 같은 식으로 정한 $\theta'(g, (h, k)) = ((g, h), k)$에 대하여 $\theta' \circ \theta$와 $\theta \circ \theta'$는 항등함수이므로 $\theta$는 전단사이고 동형사상이다. $\blacksquare$
:::

## 예시와 반례

:::example[$S_3 \times \mathbb{Z}_4$의 원소의 위수]
$G = S_3$([[symmetric-group|대칭군]])이고 $H = (\mathbb{Z}_4, +)$라 합시다. 둘째 성분은 덧셈으로 계산하므로 $((1\ 2\ 3), [2])((1\ 2\ 3), [2]) = ((1\ 2\ 3)(1\ 2\ 3), [2] + [2]) = ((1\ 3\ 2), [0])$입니다.

[[cycle-permutation|순환치환]]의 (4)에 의해 $\operatorname{ord}((1\ 2\ 3)) = 3$이고, $\mathbb{Z}_4$에서 $1 \cdot [2] = [2] \ne [0]$, $2 \cdot [2] = [4] = [0]$이므로 $\operatorname{ord}([2]) = 2$입니다. $\gcd(3, 2) = 1$이므로 [[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{lcm}(3, 2) = 6$이고, (2)에 의해 $((1\ 2\ 3), [2])$의 위수는 $6$입니다.

호환 $(1\ 2)$의 위수는 $2$이고($(1\ 2)$는 순환치환의 (5)) $[1]$의 위수는 $4$입니다([[order-of-an-element|원소의 위수]]의 (7)). $2 \mid 4$이므로 최소공배수의 (4)의 (v)에 의해 $\operatorname{lcm}(2, 4) = 4$이고, $((1\ 2), [1])$의 위수는 $4$입니다. [[order-of-symmetric-group|대칭군의 위수]]의 (6)에 의해 $|S_3| = 6$이므로 (3)에 의해 $|S_3 \times \mathbb{Z}_4| = 24$입니다.
:::

:::example[$\mathbb{Z} \times \mathbb{Z}_2$에서 위수가 무한한 원소]
$G = (\mathbb{Z}, +)$, $H = (\mathbb{Z}_2, +)$의 직곱은 덧셈 표기로 씁니다. (2)와 [[power-in-a-group|군의 거듭제곱]]의 (6), (7)에 의해 정수 $k$에서 $k \cdot (1, [1]) = (k \cdot 1, k \cdot [1]) = (k, [k])$이고, 이것이 $(0, [0])$인 것은 $k = 0$일 때뿐입니다. 따라서 $(1, [1])$의 위수는 무한합니다. [[order-of-an-element|원소의 위수]]의 (7)에 의해 $0$이 아닌 정수 $1$의 위수가 무한하기 때문이고, 둘째 성분 $[1]$의 위수가 $2$로 유한해도 마찬가지입니다. 반면 $(0, [1])$은 $1 \cdot (0, [1]) \ne (0, [0])$, $2 \cdot (0, [1]) = (0, [2]) = (0, [0])$이므로 위수가 $2$이고, $\operatorname{lcm}(1, 2) = 2$와 맞습니다.
:::

:::counterexample[$\mathbb{Z}_2 \times \mathbb{Z}_2$의 부분군 $\{([0], [0]), ([1], [1])\}$]
(8)은 부분군의 직곱이 부분군이라는 것이고, 직곱의 부분군이 모두 그런 꼴이라는 것은 아닙니다. $(\mathbb{Z}_2, +)$의 부분군은 $[0]$을 품어야 하므로([[subgroup|부분군]]의 (1)) $\{[0]\}$과 $\mathbb{Z}_2 = \{[0], [1]\}$뿐이고, 따라서 $A \times B$ 꼴의 부분군은
$$\begin{gathered} \{([0], [0])\}, \quad \{[0]\} \times \mathbb{Z}_2, \\ \mathbb{Z}_2 \times \{[0]\}, \quad \mathbb{Z}_2 \times \mathbb{Z}_2 \end{gathered}$$
의 넷입니다. 원소가 둘인 것은 $\{([0], [0]), ([0], [1])\}$과 $\{([0], [0]), ([1], [0])\}$입니다.

그런데 $D = \{([0], [0]), ([1], [1])\}$은 덧셈에 닫혀 있습니다. 항등원 $([0], [0])$을 더해도 그대로이고 $([1], [1]) + ([1], [1]) = ([2], [2]) = ([0], [0])$이기 때문입니다. $\mathbb{Z}_2 \times \mathbb{Z}_2$는 (3)에 의해 유한군이므로 [[subgroup-criteria|부분군 판정법]]의 (4)에 의해 $D$는 부분군입니다. $D$는 $([1], [1])$을 품으므로 $\{([0], [0])\}$과 원소가 둘인 위의 두 부분군과 다르고, $([0], [1]) \notin D$이므로 $\mathbb{Z}_2 \times \mathbb{Z}_2$와도 다릅니다.
:::

## 확인 질문

:::check[$G \times \{e'\}$의 원소와 $\{e\} \times H$의 원소는 서로 교환되는가?]
그렇습니다. $g \in G$, $h \in H$이면 $(g, e')(e, h) = (ge, e'h) = (g, h)$이고 $(e, h)(g, e') = (eg, he') = (g, h)$입니다. 곧 $G \times H$의 모든 원소는 $G \times \{e'\}$의 원소와 $\{e\} \times H$의 원소의 곱이고, 두 부분군의 원소끼리는 교환됩니다.
:::

:::check[$G \times H$의 중심 $Z(G \times H)$는 무엇인가?]
$Z(G) \times Z(H)$입니다([[subgroup-examples|부분군의 예]]의 (5)의 중심). $(a, b)$가 모든 $(g, h)$와 교환되는 것은 정확히 모든 $g$, $h$에서 $(ag, bh) = (ga, hb)$, 곧 $ag = ga$이고 $bh = hb$일 때입니다. 따라서 $(a, b) \in Z(G) \times Z(H)$이면 중심에 듭니다. 거꾸로 $(a, b)$가 중심에 들면 $(g, e')$와 교환되므로 모든 $g$에서 $ag = ga$, 곧 $a \in Z(G)$이고, $(e, h)$와 교환되므로 $b \in Z(H)$입니다.
:::
