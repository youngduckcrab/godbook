---
title: 내부 직곱
title_en: Internal Direct Product
aliases: [내부 직접곱, 군을 두 부분군으로 나누기, internal direct product]
kind: theorem
field: group-theory
msc: ["20A05"]
level: undergrad
summary: 군 G가 두 부분군 H, K의 내부 직곱이라는 것은 G = HK, H ∩ K = {e}이고 H와 K의 원소끼리 교환된다는 것이다. 이것은 (h, k)를 hk로 보내는 함수가 직곱 H × K에서 G로의 동형사상이라는 것과 같고, H와 K가 정규부분군이고 교집합이 {e}이며 곱이 G라는 것과도 같다. 유한군에서는 원소의 개수로 판정할 수 있다.
requires: [set, subset, function, injective-surjective-bijective, cartesian-product, finite-set, number-of-elements-is-unique, subset-of-finite-set, group, group-basic-properties, finite-product-in-a-group, subgroup, subgroup-examples, normal-subgroup, quotient-group, canonical-homomorphism, group-homomorphism, homomorphism-kernel-and-image, power-in-a-group, group-isomorphism, product-of-subsets-of-a-group, product-formula-for-subgroups, commuting-elements-of-coprime-order, external-direct-product, cyclic-subgroup, classification-of-cyclic-groups, direct-product-of-cyclic-groups, integers-modulo-n, group-of-units-modulo-n, number-groups, symmetric-group, cycle-permutation, alternating-group, divisibility]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.2절 Direct Products 의 Internal Direct Products, 내부 직곱의 정의(번호 없음), Example 9.24, 9.26, Theorem 9.27 과 그 증명 (p.120–121), Example 9.28 (p.121); 9.4 Exercises, 연습문제 22, 45 (p.123); 11.4 Exercises, 연습문제 16 (p.139); 15.2절, Theorem 15.10 의 증명 (p.184)"
    checked: original
    note: "정의는 출처 9.2절(p.120)의 세 조건 G = HK, H ∩ K = {e}, 모든 h ∈ H, k ∈ K 에서 hk = kh 와 같다. 출처 Theorem 9.27(p.120)은 'G 가 부분군 H 와 K 의 내부 직곱이면 G 는 H × K 와 동형'이다. 출처의 증명은 g = hk 로 써서 ϕ : G → H × K, ϕ(g) = (h, k) 로 정의하고, 잘 정의됨(h 와 k 가 g 로 하나로 정해진다)과 준동형을 보인 뒤 단사와 전사는 연습문제로 남긴다고 적는다(연습문제 9.4.45, p.123 이 그것이다). 이 항목은 반대 방향의 μ : H × K → G, μ(h, k) = hk 를 쓴다. μ 는 식으로 정해지는 함수이므로 원소마다 짝 (h, k) 를 고를 필요가 없고, (1)에서 세 조건이 각각 μ 의 단사·전사·준동형과 같다는 것을 보여 (2)의 동형을 얻는다. (4)의 정규부분군으로 쓴 판정과 (5)의 원소의 개수에 의한 판정은 출처에 명제로 없다(책 전체에서 'H ∩ K = {e}' 2건 — 9.2절의 정의와 연습문제 11.4.16, 'normal subgroups of G' 5건 — 대응 정리, 제3 동형 정리, 연습문제 11.4.15–16, '|H| · |K| = |G|' 0건, 'HK = G' 0건, 'criteria' 5건 가운데 이 주제는 Theorem 15.10 의 증명뿐이다. 9.4 연습문제는 처음부터 읽었다). 출처 Theorem 15.10 의 증명(p.184)은 위수 pq 인 군에서 'we can easily show that G satisfies the criteria, given in Chapter 9, for the internal direct product of H and K' 라고 적는다. 출처 연습문제 9.4.22(p.123)는 위수 20 인 군에서 위수 4, 5 인 부분군의 원소끼리 교환되면 내부 직곱임을 보이라고 한다. 가정은 정규부분군이 아니라 원소끼리의 교환이고, 위수가 서로소이며 곱이 |G| 라는 셈은 (5)의 '특히'와 같다. (8)은 출처 연습문제 11.4.16(p.139, H, K 가 정규부분군이고 H ∩ K = {e} 이면 G 는 G/H × G/K 의 부분군과 동형)이다. 덧셈 표기의 내부 직곱은 출처 Example 9.28(p.121, ℤ₆ 은 {0, 2, 4} 와 {0, 3} 의 내부 직곱)에 있다. 예시 '$U(15)$를 원소 $4$개, $2$개인 부분군으로 나누기'는 출처 Example 9.24(p.120, U(8) 은 {1, 3} 과 {1, 5} 의 내부 직곱)와 같은 발상이다. 반례 '$S_3$의 $A_3$과 $\\{i, (1\\ 2)\\}$'는 출처 Example 9.26(p.120, S₃ 은 진부분군 둘의 내부 직곱이 아니다 — 원소 3 개인 부분군과 원소 2 개인 부분군의 원소가 교환되지 않는다)과 같은 대상, 같은 결론이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(|G×H| 출처 주장 대조, 출처 2.4.25 의 음수 반례). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $H$와 $K$가 $G$의 [[subgroup|부분군]]이라 하자. $HK = \{hk : h \in H,\ k \in K\}$는 [[product-of-subsets-of-a-group|부분집합의 곱]]의 것이고, $H$와 $K$는 제한한 연산으로 군이며, $H \times K$는 그 두 군의 [[external-direct-product|직곱]]이다. 정규부분군은 [[normal-subgroup|정규부분군]], 몫군은 [[quotient-group|몫군]], 준동형과 동형사상과 $\cong$은 [[group-homomorphism|군 준동형]]과 [[group-isomorphism|군의 동형]]의 것이다.

$G$가 $H$와 $K$의 **내부 직곱**(internal direct product)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (i) $G = HK$이다.
- (ii) $H \cap K = \{e\}$이다.
- (iii) 모든 $h \in H$와 모든 $k \in K$에서 $hk = kh$이다.

함수 $\mu : H \times K \to G$를 $\mu(h, k) = hk$로 정한다.

1. (세 조건과 $\mu$) $\mu$가 [[injective-surjective-bijective|단사]]인 것은 정확히 (ii)가 성립할 때이고, $\mu : H \times K \to G$가 전사인 것은 정확히 (i)이 성립할 때이며, $\mu$가 군 $H \times K$에서 군 $G$로의 준동형인 것은 정확히 (iii)이 성립할 때이다.
2. (동형) $G$가 $H$와 $K$의 내부 직곱인 것은 정확히 $\mu$가 동형사상일 때이다. 따라서 그때 $H \times K \cong G$이고 $G \cong H \times K$이다.
3. (표현의 유일성) $G$가 $H$와 $K$의 내부 직곱이면, 모든 $g \in G$에 대하여 $g = hk$인 $h \in H$와 $k \in K$의 쌍 $(h, k)$가 정확히 하나 있다.
4. (정규부분군으로 쓴 판정) $G$가 $H$와 $K$의 내부 직곱인 것은 정확히 $H$와 $K$가 $G$의 정규부분군이고 $H \cap K = \{e\}$이며 $HK = G$일 때이다.
5. (유한군의 판정) $G$가 유한군이고 $H$와 $K$가 $G$의 정규부분군이며 $H \cap K = \{e\}$이고 $|H| \cdot |K| = |G|$이면, $G$는 $H$와 $K$의 내부 직곱이다. 특히 $H$와 $K$가 $G$의 정규부분군이고 $\gcd(|H|, |K|) = 1$이며 $|H| \cdot |K| = |G|$이면 $G$는 $H$와 $K$의 내부 직곱이다.
6. (아벨군) $G$가 아벨군이면, $G$가 $H$와 $K$의 내부 직곱인 것은 정확히 $H \cap K = \{e\}$이고 $HK = G$일 때이다. $G$가 유한 아벨군이고 $H \cap K = \{e\}$이며 $|H| \cdot |K| = |G|$이면 $G$는 $H$와 $K$의 내부 직곱이다. 덧셈 표기로 쓰는 아벨군에서는 $HK$를 $H + K$로, $\{e\}$를 $\{0\}$으로 쓴다.
7. (외부 직곱) $A$와 $B$가 군이고 $e_A$, $e_B$가 각각 그 항등원이면, 직곱 $A \times B$는 그 부분군 $A \times \{e_B\}$와 $\{e_A\} \times B$의 내부 직곱이다.
8. (두 몫군의 직곱 안으로) $H$와 $K$가 $G$의 정규부분군이고 $H \cap K = \{e\}$이면, 각 $g \in G$에서의 값이 $(gH, gK)$인 함수 $G \to G/H \times G/K$는 단사인 준동형이다. 따라서 $G$는 $G/H \times G/K$의 부분군인 그 상과 동형이다.
:::

:::english
Let $G$ be a group with identity $e$, and let $H$ and $K$ be subgroups of $G$. $HK = \{hk : h \in H,\ k \in K\}$ is as in the entry on products of subsets, $H$ and $K$ are groups under the restricted operation, and $H \times K$ is the direct product of these two groups. Normal subgroups, quotient groups, homomorphisms, isomorphisms and $\cong$ are as in the corresponding entries.

$G$ is the **internal direct product** of $H$ and $K$ if and only if all three of the following conditions hold.

- (i) $G = HK$.
- (ii) $H \cap K = \{e\}$.
- (iii) $hk = kh$ for every $h \in H$ and every $k \in K$.

Define $\mu : H \times K \to G$ by $\mu(h, k) = hk$.

1. (The three conditions and $\mu$) $\mu$ is injective if and only if (ii) holds, $\mu : H \times K \to G$ is surjective if and only if (i) holds, and $\mu$ is a homomorphism from the group $H \times K$ to the group $G$ if and only if (iii) holds.
2. (Isomorphism) $G$ is the internal direct product of $H$ and $K$ if and only if $\mu$ is an isomorphism. Hence in that case $H \times K \cong G$ and $G \cong H \times K$.
3. (Uniqueness of representation) If $G$ is the internal direct product of $H$ and $K$, then for every $g \in G$ there is exactly one pair $(h, k)$ with $h \in H$, $k \in K$ and $g = hk$.
4. (Criterion with normal subgroups) $G$ is the internal direct product of $H$ and $K$ if and only if $H$ and $K$ are normal subgroups of $G$, $H \cap K = \{e\}$ and $HK = G$.
5. (Criterion for finite groups) If $G$ is a finite group, $H$ and $K$ are normal subgroups of $G$, $H \cap K = \{e\}$ and $|H| \cdot |K| = |G|$, then $G$ is the internal direct product of $H$ and $K$. In particular, if $H$ and $K$ are normal subgroups of $G$ with $\gcd(|H|, |K|) = 1$ and $|H| \cdot |K| = |G|$, then $G$ is the internal direct product of $H$ and $K$.
6. (Abelian groups) If $G$ is abelian, then $G$ is the internal direct product of $H$ and $K$ if and only if $H \cap K = \{e\}$ and $HK = G$. If $G$ is a finite abelian group, $H \cap K = \{e\}$ and $|H| \cdot |K| = |G|$, then $G$ is the internal direct product of $H$ and $K$. In an abelian group written additively, $HK$ is written $H + K$ and $\{e\}$ is written $\{0\}$.
7. (External direct products) If $A$ and $B$ are groups with identities $e_A$ and $e_B$, then the direct product $A \times B$ is the internal direct product of its subgroups $A \times \{e_B\}$ and $\{e_A\} \times B$.
8. (Into the product of two quotient groups) If $H$ and $K$ are normal subgroups of $G$ and $H \cap K = \{e\}$, then the function $G \to G/H \times G/K$ whose value at each $g \in G$ is $(gH, gK)$ is an injective homomorphism. Hence $G$ is isomorphic to its image, which is a subgroup of $G/H \times G/K$.
:::

## 직관

[[external-direct-product|두 군의 직곱]]은 두 군을 나란히 놓아 큰 군을 만드는 것이었습니다. 내부 직곱은 거꾸로 주어진 군 안에서 그런 두 조각을 찾는 것입니다. 비유로, 방 안의 전등이 스위치 둘로 조절되는데 하나는 밝기, 하나는 색을 정한다고 합시다. 모든 상태가 두 스위치의 조합으로 나오고((i)), 두 스위치가 같은 효과를 내는 동작을 공유하지 않으며((ii)), 어느 스위치를 먼저 돌려도 결과가 같다면((iii)), 전등의 상태는 "밝기와 색의 짝"과 똑같이 다룰 수 있습니다. 그 "똑같이 다룰 수 있다"가 (2)의 동형사상 $\mu$입니다.

세 조건은 $\mu$의 세 성질과 하나씩 짝지어집니다((1)). 곱해서 모든 원소가 나온다는 것이 전사, 교집합이 자명하다는 것이 단사, 원소끼리 교환된다는 것이 준동형입니다. 세 조건을 함께 놓으면 셋째 조건을 "두 부분군이 정규부분군이다"로 바꿔도 같은 뜻이 되고((4)), 유한군에서는 원소를 세어 첫째 조건을 확인할 수 있습니다((5)). $H \cap K = \{e\}$이면 $HK$의 원소가 정확히 $|H| \cdot |K|$개이기 때문입니다.

$H = G$이고 $K = \{e\}$인 극단적인 경우에도 세 조건이 성립하므로, 모든 군은 자기 자신과 자명한 부분군의 내부 직곱입니다(아래 확인 질문). 이 개념이 쓸모 있는 것은 두 부분군이 모두 진부분군일 때입니다.

## 증명

:::idea
$\mu(h, k) = \mu(h', k')$는 $h'^{-1}h = k'k^{-1}$와 같아서 단사는 교집합과, $\mu$의 상은 $HK$와, $\mu$의 곱셈 보존은 $k_1h_2 = h_2k_1$과 같은 말이다. 정규성은 $g = hk$로 쓴 켤레에서 교환되는 부분이 사라지는 것으로 보인다.
:::

:::hint
$\mu$가 준동형이면 $\mu((e, k)(h, e))$를 두 가지로 계산해 보세요.
:::

:::hint
(5)에서는 [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (3)으로 $|HK| = |G|$를 얻고, 원소의 개수가 같은 부분집합은 전체와 같다는 것을 씁니다.
:::

:::proof
아래에서 네 개 이상의 원소의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이고, 괄호를 옮기는 것은 그 (3)의 일반 결합법칙이다. "직곱의 ($k$)"는 [[external-direct-product|두 군의 직곱]]의 ($k$)이다. [[subgroup|부분군]]의 (1)–(3)에 의해 군 $H$와 $K$의 항등원, 역원, 곱은 $G$의 것과 같다.

**(1)** *단사.* (ii)를 가정하고 $\mu(h, k) = \mu(h', k')$, 곧 $hk = h'k'$이라 하자. 왼쪽에 $h'^{-1}$, 오른쪽에 $k^{-1}$을 곱하면 $h'^{-1}hkk^{-1} = h'^{-1}h'k'k^{-1}$, 곧 $h'^{-1}h = k'k^{-1}$이다. 왼쪽은 $H$에, 오른쪽은 $K$에 들므로 이 원소는 $H \cap K = \{e\}$에 들고, $h'^{-1}h = e$에서 $h = h'$, $k'k^{-1} = e$에서 $k = k'$이다([[group-basic-properties|군의 기본 성질]]의 (3)과 (5)). 따라서 순서쌍 $(h, k) = (h', k')$이고 $\mu$는 단사이다. 거꾸로 $\mu$가 단사이고 $x \in H \cap K$이면 $(x, e)$와 $(e, x)$는 $H \times K$의 원소이고 $\mu(x, e) = x = \mu(e, x)$이므로 $(x, e) = (e, x)$, 곧 $x = e$이다. [[subgroup|부분군]]의 (1)에 의해 $e \in H \cap K$이므로 $H \cap K = \{e\}$이다.

*전사.* $\mu$의 상은 $\{hk : h \in H,\ k \in K\} = HK$이므로, $\mu : H \times K \to G$가 전사인 것은 정확히 $HK = G$일 때이다.

*준동형.* $(h_1, k_1), (h_2, k_2) \in H \times K$이면 직곱의 연산에 의해
$$\begin{aligned} \mu\bigl((h_1, k_1)(h_2, k_2)\bigr) &= \mu(h_1h_2, k_1k_2) \\ &= h_1h_2k_1k_2, \\ \mu(h_1, k_1)\,\mu(h_2, k_2) &= h_1k_1h_2k_2 \end{aligned}$$
이다. (iii)이 성립하면 $k_1h_2 = h_2k_1$이므로 일반 결합법칙에 의해 $h_1k_1h_2k_2 = h_1(k_1h_2)k_2 = h_1(h_2k_1)k_2 = h_1h_2k_1k_2$이고, $\mu$는 준동형이다. 거꾸로 $\mu$가 준동형이고 $h \in H$, $k \in K$이면, 직곱의 (1)에 의해 $(e, k)(h, e) = (eh, ke) = (h, k)$이므로
$$\begin{aligned} hk &= \mu(h, k) = \mu\bigl((e, k)(h, e)\bigr) \\ &= \mu(e, k)\,\mu(h, e) \\ &= (ek)(he) = kh \end{aligned}$$
이다.

**(2)** [[group-isomorphism|군의 동형]]의 정의에 의해 $\mu$가 동형사상인 것은 정확히 $\mu$가 준동형이고 전단사일 때이고, (1)에 의해 그것은 정확히 (iii), (ii), (i)이 모두 성립할 때이다. 그때 $H \times K \cong G$이고, 군의 동형의 (1)에 의해 $\mu^{-1}$이 동형사상이므로 $G \cong H \times K$이다.

**(3)** (2)에 의해 $\mu$는 전단사이다. 전사이므로 $g = \mu(h, k) = hk$인 $(h, k)$가 있고, 단사이므로 그런 쌍은 하나뿐이다.

**(4)** *내부 직곱이면.* (i), (ii)는 정의에 있다. $H$가 정규부분군임을 보이자. $g \in G$, $x \in H$라 하면 (i)에 의해 $g = hk$인 $h \in H$, $k \in K$가 있고, 군의 기본 성질의 (6)에 의해 $g^{-1} = k^{-1}h^{-1}$이다. (iii)에 의해 $kx = xk$이므로
$$\begin{aligned} gxg^{-1} &= hkxk^{-1}h^{-1} \\ &= hxkk^{-1}h^{-1} = hxh^{-1} \end{aligned}$$
이고, $h$, $x$, $h^{-1}$이 모두 $H$에 드므로 $gxg^{-1} \in H$이다. $y \in K$이면 $y' = kyk^{-1} \in K$이고, (iii)에 의해 $hy' = y'h$이므로
$$\begin{aligned} gyg^{-1} &= h(kyk^{-1})h^{-1} = hy'h^{-1} \\ &= y'hh^{-1} = y' \in K \end{aligned}$$
이다. 따라서 $H$와 $K$는 정규부분군이다.

*거꾸로.* $H$와 $K$가 정규부분군이고 $H \cap K = \{e\}$이며 $HK = G$이면, (i)과 (ii)가 성립하고 [[commuting-elements-of-coprime-order|서로소인 위수와 교환되는 원소]]의 (2)에 의해 (iii)이 성립한다.

**(5)** $G$는 유한군이므로 [[subgroup|부분군]]의 (8)에 의해 $H$와 $K$는 유한집합이다. $H \cap K = \{e\}$이므로 [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (3)에 의해 $|HK| = |H| \cdot |K| = |G|$이다. $HK \subseteq G$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $HK = G$이고, (4)에 의해 $G$는 $H$와 $K$의 내부 직곱이다. $\gcd(|H|, |K|) = 1$이면 서로소인 위수와 교환되는 원소의 (1)에 의해 $H \cap K = \{e\}$이므로 앞의 경우가 된다.

**(6)** $G$가 아벨군이면 (iii)은 늘 성립하므로 첫 문장은 정의에서 나온다. $G$가 유한 아벨군이면 [[normal-subgroup|정규부분군]]의 (3)에 의해 $H$와 $K$는 정규부분군이므로 둘째 문장은 (5)에서 나온다.

**(7)** 직곱의 (4)의 (iii)에 의해 $A \times \{e_B\}$와 $\{e_A\} \times B$는 $A \times B$의 부분군이다. $(a, b) \in A \times B$이면 직곱의 (1)에 의해 $(a, e_B)(e_A, b) = (a, b)$이므로 $A \times B \subseteq (A \times \{e_B\})(\{e_A\} \times B)$이고, 반대쪽 포함은 곱이 $A \times B$의 원소라서 성립한다. $(x, y)$가 두 부분군에 모두 들면 $y = e_B$이고 $x = e_A$이므로 교집합은 $\{(e_A, e_B)\}$이다. 또 $(a, e_B)(e_A, b) = (a, b) = (e_A, b)(a, e_B)$이므로 (iii)도 성립한다.

**(8)** $\pi_H : G \to G/H$, $\pi_K : G \to G/K$를 [[canonical-homomorphism|표준 준동형]]이라 하면 그 (1)에 의해 준동형이고 (2)에 의해 $\operatorname{Ker} \pi_H = H$, $\operatorname{Ker} \pi_K = K$이다. 직곱의 (5)에 의해 각 $g$에서의 값이 $(\pi_H(g), \pi_K(g)) = (gH, gK)$인 함수 $f : G \to G/H \times G/K$는 준동형이고 $\operatorname{Ker} f = H \cap K = \{e\}$이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $f$는 단사이고, 그 (4)에 의해 $f(G)$는 $G/H \times G/K$의 부분군이며, [[group-isomorphism|군의 동형]]의 (4)에 의해 $G \cong f(G)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$U(15)$를 원소 $4$개, $2$개인 부분군으로 나누기]
[[group-of-units-modulo-n|법 n의 단원군]] $U(15)$는 $1 \le a \le 14$이고 $\gcd(a, 15) = 1$인 $a$의 동치류 $[1], [2], [4], [7], [8], [11], [13], [14]$의 여덟 원소로 된 아벨군입니다. $H = \langle [2] \rangle$, $K = \langle [14] \rangle$라 합시다([[cyclic-subgroup|순환 부분군]]). [[power-in-a-group|군의 거듭제곱]]의 (8)에 의해 $[2]^2 = [4]$, $[2]^3 = [8]$, $[2]^4 = [16] = [1]$이므로 $H = \{[1], [2], [4], [8]\}$이고, $[14]^2 = [196] = [1]$($196 - 1 = 15 \cdot 13$)이므로 $K = \{[1], [14]\}$입니다. $[14] \notin H$이므로 $H \cap K = \{[1]\}$이고, $|H| \cdot |K| = 8 = |U(15)|$입니다.

(6)에 의해 $U(15)$는 $H$와 $K$의 내부 직곱이고, (2)에 의해 $U(15) \cong H \times K$입니다. 실제로 $H$의 원소에 $[14]$를 곱하면 $[14]$, $[28] = [13]$, $[56] = [11]$, $[112] = [7]$로 나머지 네 원소가 나옵니다. [[classification-of-cyclic-groups|순환군의 분류]]의 (3)에 의해 $H \cong \mathbb{Z}_4$, $K \cong \mathbb{Z}_2$이므로 직곱의 (6)과 [[group-isomorphism|군의 동형]]의 (2)에 의해 $U(15) \cong \mathbb{Z}_4 \times \mathbb{Z}_2$입니다. $\gcd(4, 2) = 2$이므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $\mathbb{Z}_4 \times \mathbb{Z}_2$는 순환군이 아니고, 따라서 군의 동형의 (3)의 (ii)에 의해 $U(15)$도 순환군이 아닙니다.
:::

:::counterexample[$S_3$의 $A_3$과 $\{i, (1\ 2)\}$]
$G = S_3$, $H = A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$([[alternating-group|교대군]]의 (4)), $K = \{i, (1\ 2)\}$라 합시다. $(1\ 2)$는 교대군의 (7)에 의해 홀치환이라 $A_3$에 들지 않으므로 $H \cap K = \{i\}$이고, $|H| \cdot |K| = 6 = |S_3|$입니다. [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (3)에 의해 $|HK| = 6$이므로 $HK = S_3$입니다. 곧 (i)과 (ii)는 성립합니다.

그러나 (iii)은 깨집니다. 오른쪽 치환을 먼저 하면 $(1\ 2\ 3)(1\ 2)$는 $1 \to 2 \to 3$, $2 \to 1 \to 2$, $3 \to 3 \to 1$이므로 $(1\ 3)$이고, $(1\ 2)(1\ 2\ 3)$은 $1 \to 2 \to 1$, $2 \to 3 \to 3$, $3 \to 1 \to 2$이므로 $(2\ 3)$입니다. 따라서 $S_3$은 $H$와 $K$의 내부 직곱이 아니고, (4)에 비추어 보면 $K$가 정규부분군이 아닌 것과 맞습니다. (5)에서 두 부분군이 정규부분군이라는 가정을 뺄 수 없음을 이 예가 보입니다.
:::

## 확인 질문

:::check[$(\mathbb{Z}, +)$에서 $2\mathbb{Z}$와 $3\mathbb{Z}$는 내부 직곱을 이루는가?]
이루지 않습니다. [[subgroup-examples|부분군의 예]]의 (1)에 의해 둘 다 부분군이고, $1 = 3 - 2 = 3 \cdot 1 + 2 \cdot (-1)$이므로 모든 정수 $x = 2(-x) + 3x$가 $2\mathbb{Z} + 3\mathbb{Z}$에 들어 (i)은 성립합니다. 그러나 $6 = 2 \cdot 3 = 3 \cdot 2$는 $2\mathbb{Z} \cap 3\mathbb{Z}$에 드는 $0$이 아닌 정수이므로 (ii)가 깨집니다.
:::

:::check[모든 군 $G$는 $G$ 자신과 $\{e\}$의 내부 직곱인가?]
그렇습니다. $H = G$, $K = \{e\}$이면 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (2)에 의해 $G\{e\} = Ge = G$이고, $G \cap \{e\} = \{e\}$이며, 모든 $h \in G$에서 $he = h = eh$입니다. (2)에 의해 $(h, e)$를 $h$로 보내는 $\mu : G \times \{e\} \to G$가 동형사상입니다.
:::
