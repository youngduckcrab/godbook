---
title: 교환자 부분군
title_en: Commutator Subgroup
aliases: [유도 부분군, commutator subgroup, derived subgroup]
kind: theorem
field: group-theory
msc: ["20F12"]
level: undergrad
summary: 군 G의 교환자 전체가 생성하는 부분군을 G의 교환자 부분군이라 한다. 이것은 교환자의 유한 곱 전체이고 정규부분군이며, 정규부분군 N에 대하여 G/N이 아벨군인 것은 교환자 부분군이 N에 포함될 때이다. 아벨군으로 가는 준동형의 핵은 교환자 부분군을 포함하고, 부분군과 정규부분군의 교환자 부분군에 관한 성질도 다룬다.
requires: [set, subset, function, group, group-basic-properties, finite-product-in-a-group, subgroup, group-homomorphism, homomorphism-kernel-and-image, normal-subgroup, left-coset, quotient-group, group-action-examples, commutator, subgroup-generated-by-a-subset, homomorphism-through-a-quotient, symmetric-group, cycle-permutation, alternating-group, sign-of-a-permutation, cyclic-subgroup, order-of-cyclic-subgroup, order-divides-group-order, prime-number, subset-of-finite-set, subgroup-examples, number-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "10.4 Exercises, 연습문제 14 (p.132); 15.2절 Examples and Applications, Theorem 15.13 과 Example 15.14 (p.185); 15.3 Reading Questions, 4 (p.187); 15.4 Exercises, 연습문제 26 (p.188)과 그 힌트 (p.329); 13.4 Exercises, 연습문제 20 (p.166); 5.4 Exercises, 연습문제 36 (p.73)"
    checked: original
    note: "정의는 출처 연습문제 10.4.14(p.132)의 'G′ = ⟨aba⁻¹b⁻¹⟩, 곧 aba⁻¹b⁻¹ 꼴의 원소의 유한 곱 전체인 부분군'이고, 출처는 이것을 commutator subgroup 이라 부른다. 이 사이트는 기호 G′ 를 쓰지 않는다(G′ 는 다른 군의 이름으로 쓰인다). 그 연습문제는 '유한 곱'에 교환자의 역원을 넣지 않아도 되는 까닭을 적지 않는다. 이 항목의 (1)이 그것이다. (2)와 (3)은 출처 연습문제 10.4.14 (a), (b)이고, 출처 Theorem 15.13(p.185)은 'G′ 는 정규부분군이고 G/G′ 는 아벨군'이라 진술하고 증명을 그 연습문제로 돌린다. 연습문제 15.4.26(p.188)도 같은 것을 보이게 하고, 교환자 전체의 집합 {aba⁻¹b⁻¹ : a, b ∈ G} 가 군이 아닐 수 있는 예를 찾게 한다. 그 힌트(p.329)는 (aG′)(bG′) = abG′ = ab(b⁻¹a⁻¹ba)G′ = baG′ 로 G/G′ 가 아벨군임을 보이는데, 이것은 (3)의 '특히'와 같은 계산이다. 출처 13.4절 연습문제 20(p.166)은 교환자 부분군을 a⁻¹b⁻¹ab 꼴의 원소로 생성한 부분군이라 적는다. (1)의 둘째 문장이 두 꼴의 집합이 같다는 것이다. (4)는 출처 15.3절 읽기 문제 4(p.187, 'G 가 아벨군이면 교환자 부분군은 무엇인가')에 답한다. 출처 Example 15.14(p.185)는 몫군 G/H₁ 이 아벨군이라는 것에서 교환자 부분군이 H 에 든다고 적는데, 이것은 (3)을 쓰는 곳이다. 확인 질문 '대칭군 $S_X$($X$는 유한집합)의 교환자 부분군은 $A_X$에 포함되는가?'는 출처 연습문제 5.4.36(p.73, α⁻¹β⁻¹αβ 는 짝치환)과 같은 결론이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(교환자 집합 기호를 Comm 으로 바꿈, 제2 동형 정리 메모의 출처 주장 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 교환자는 [[commutator|교환자]], $\langle S \rangle$와 생성은 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], 부분군은 [[subgroup|부분군]], 준동형과 핵은 [[group-homomorphism|군 준동형]]과 [[homomorphism-kernel-and-image|준동형의 핵과 상]], 정규부분군은 [[normal-subgroup|정규부분군]], 몫군 $G/N$은 [[quotient-group|몫군]]의 것이다.

$G$의 교환자 전체의 집합을 $\operatorname{Comm}(G) = \{aba^{-1}b^{-1} : a, b \in G\}$로 쓴다. $\operatorname{Comm}(G)$가 생성하는 부분군 $\langle \operatorname{Comm}(G) \rangle$를 $G$의 **교환자 부분군**(commutator subgroup)이라 한다. 교환자 부분군에는 따로 기호를 두지 않고 $\langle \operatorname{Comm}(G) \rangle$로 쓴다. $A$가 $G$의 부분집합이면 $\operatorname{Comm}(A) = \{aba^{-1}b^{-1} : a, b \in A\}$로 쓴다. 곧 $\operatorname{Comm}(G)$는 $A = G$인 경우이다.

1. (교환자의 곱) 교환자의 역원은 교환자이다. 따라서 $\langle \operatorname{Comm}(G) \rangle$는 정확히 교환자로 된 길이 $0$ 이상인 열의 곱 전체이다. 또 $\operatorname{Comm}(G) = \{a^{-1}b^{-1}ab : a, b \in G\}$이다.
2. (정규부분군) $g, a, b \in G$이면 $g(aba^{-1}b^{-1})g^{-1}$은 $gag^{-1}$과 $gbg^{-1}$의 교환자이다. 따라서 $\langle \operatorname{Comm}(G) \rangle$는 $G$의 정규부분군이다.
3. (몫군이 아벨군일 조건) $N$이 $G$의 정규부분군이면, 몫군 $G/N$이 아벨군인 것은 정확히 $\langle \operatorname{Comm}(G) \rangle \subseteq N$일 때이다. 특히 몫군 $G/\langle \operatorname{Comm}(G) \rangle$는 아벨군이다.
4. (아벨군) $G$가 아벨군인 것은 정확히 $\langle \operatorname{Comm}(G) \rangle = \{e\}$일 때이다.
5. (준동형) $G'$이 군이고 $\varphi : G \to G'$이 준동형이면 $\varphi(\operatorname{Comm}(G)) = \operatorname{Comm}(\varphi(G))$이고 $\varphi(\langle \operatorname{Comm}(G) \rangle) = \langle \operatorname{Comm}(\varphi(G)) \rangle$이다. 여기서 $\operatorname{Comm}(\varphi(G))$는 $G'$의 부분군 $\varphi(G)$의 교환자 전체이다. 특히 $\varphi(\langle \operatorname{Comm}(G) \rangle) \subseteq \langle \operatorname{Comm}(G') \rangle$이다. $G'$이 아벨군이면 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \varphi$이고, $\varphi$가 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)의 뜻으로 몫군 $G/\langle \operatorname{Comm}(G) \rangle$에 준동형을 유도한다.
6. (부분군의 교환자 부분군) $K$가 $G$의 부분군이면 $\operatorname{Comm}(K)$는 군 $K$의 교환자 전체와 같은 집합이고, 군 $K$의 교환자 부분군은 $G$에서 만든 $\langle \operatorname{Comm}(K) \rangle$와 같은 집합이다. $K \subseteq L$인 $G$의 부분군 $K$, $L$에 대하여 $\operatorname{Comm}(K) \subseteq \operatorname{Comm}(L)$이고 $\langle \operatorname{Comm}(K) \rangle \subseteq \langle \operatorname{Comm}(L) \rangle$이다. 특히 $\langle \operatorname{Comm}(K) \rangle \subseteq \langle \operatorname{Comm}(G) \rangle$이다.
7. (정규부분군의 교환자 부분군) $N$이 $G$의 정규부분군이면 $\langle \operatorname{Comm}(N) \rangle$, 곧 군 $N$의 교환자 부분군은 $G$의 정규부분군이다.
:::

:::english
Let $G$ be a group with identity $e$. Commutators, $\langle S \rangle$ and generation, subgroups, homomorphisms and kernels, normal subgroups, and quotient groups $G/N$ are as in the corresponding entries.

Write $\operatorname{Comm}(G) = \{aba^{-1}b^{-1} : a, b \in G\}$ for the set of all commutators of $G$. The subgroup $\langle \operatorname{Comm}(G) \rangle$ generated by $\operatorname{Comm}(G)$ is called the **commutator subgroup** of $G$. No separate symbol is used for it; it is written $\langle \operatorname{Comm}(G) \rangle$. For a subset $A$ of $G$ write $\operatorname{Comm}(A) = \{aba^{-1}b^{-1} : a, b \in A\}$; thus $\operatorname{Comm}(G)$ is the case $A = G$.

1. (Products of commutators) The inverse of a commutator is a commutator. Hence $\langle \operatorname{Comm}(G) \rangle$ is exactly the set of products of sequences of commutators of length $0$ or more. Also $\operatorname{Comm}(G) = \{a^{-1}b^{-1}ab : a, b \in G\}$.
2. (Normal subgroup) If $g, a, b \in G$, then $g(aba^{-1}b^{-1})g^{-1}$ is the commutator of $gag^{-1}$ and $gbg^{-1}$. Hence $\langle \operatorname{Comm}(G) \rangle$ is a normal subgroup of $G$.
3. (When a quotient group is abelian) If $N$ is a normal subgroup of $G$, then the quotient group $G/N$ is abelian exactly when $\langle \operatorname{Comm}(G) \rangle \subseteq N$. In particular, the quotient group $G/\langle \operatorname{Comm}(G) \rangle$ is abelian.
4. (Abelian groups) $G$ is abelian exactly when $\langle \operatorname{Comm}(G) \rangle = \{e\}$.
5. (Homomorphisms) If $G'$ is a group and $\varphi : G \to G'$ is a homomorphism, then $\varphi(\operatorname{Comm}(G)) = \operatorname{Comm}(\varphi(G))$ and $\varphi(\langle \operatorname{Comm}(G) \rangle) = \langle \operatorname{Comm}(\varphi(G)) \rangle$. Here $\operatorname{Comm}(\varphi(G))$ is the set of commutators of the subgroup $\varphi(G)$ of $G'$. In particular $\varphi(\langle \operatorname{Comm}(G) \rangle) \subseteq \langle \operatorname{Comm}(G') \rangle$. If $G'$ is abelian, then $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \varphi$, and $\varphi$ induces a homomorphism on the quotient group $G/\langle \operatorname{Comm}(G) \rangle$ in the sense of item (1) of the entry on homomorphisms through a quotient group.
6. (Commutator subgroups of subgroups) If $K$ is a subgroup of $G$, then $\operatorname{Comm}(K)$ is the same set as the set of commutators of the group $K$, and the commutator subgroup of the group $K$ is the same set as $\langle \operatorname{Comm}(K) \rangle$ formed in $G$. For subgroups $K \subseteq L$ of $G$, $\operatorname{Comm}(K) \subseteq \operatorname{Comm}(L)$ and $\langle \operatorname{Comm}(K) \rangle \subseteq \langle \operatorname{Comm}(L) \rangle$. In particular $\langle \operatorname{Comm}(K) \rangle \subseteq \langle \operatorname{Comm}(G) \rangle$.
7. (Commutator subgroup of a normal subgroup) If $N$ is a normal subgroup of $G$, then $\langle \operatorname{Comm}(N) \rangle$, that is, the commutator subgroup of the group $N$, is a normal subgroup of $G$.
:::

## 직관

교환자 $aba^{-1}b^{-1}$은 $a$와 $b$가 교환되지 않는 정도를 담은 원소였습니다. 교환자 부분군은 그런 원소를 모두 모아 곱해 얻는 부분군으로, 군 전체가 교환법칙에서 얼마나 벗어나 있는지를 하나의 부분군으로 나타냅니다. 아벨군에서는 이것이 $\{e\}$뿐이고((4)), 교환되지 않는 원소가 많을수록 커질 수 있습니다.

비유로, 여러 사람이 함께 쓰는 문서에서 "고친 순서를 바꾸면 결과가 달라지는 곳"을 모두 표시한다고 생각할 수 있습니다. 그 표시들을 모두 지워 버린 판(몫군 $G/\langle \operatorname{Comm}(G) \rangle$)에서는 순서를 바꿔도 결과가 같습니다. 더 많이 지우는 것($\langle \operatorname{Comm}(G) \rangle \subseteq N$인 $N$으로 나누는 것)도 순서에 따른 차이를 남기지 않지만, 표시 하나라도 남기면($N$이 교환자를 하나라도 놓치면) 순서에 따른 차이가 남습니다. 이것이 (3)입니다.

(3)은 [[commutator|교환자]]의 (5) "모든 교환자가 $N$에 든다"를 부분군의 말로 바꾼 것입니다. 정규부분군 $N$은 부분군이므로, 교환자를 모두 품는 것과 교환자가 생성하는 부분군을 품는 것은 같은 조건입니다.

## 증명

:::idea
"$\langle \operatorname{Comm}(G) \rangle$가 부분군 $H$에 든다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 "모든 교환자가 $H$에 든다"와 같다. 정규성은 켤레가 교환자를 교환자로 보낸다는 것과 그 항목의 (9)로, 준동형의 상은 그 항목의 (6)으로 보인다.
:::

:::hint
$(aba^{-1}b^{-1})^{-1} = bab^{-1}a^{-1}$이고, $a^{-1}b^{-1}ab$는 $a^{-1}$과 $b^{-1}$의 교환자이다.
:::

:::hint
(2): $c_g(x) = gxg^{-1}$은 준동형이므로 [[commutator|교환자]]의 (4)를 쓴다.
:::

:::proof
아래에서 "생성의 ($k$)"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 ($k$), "교환자의 ($k$)"는 [[commutator|교환자]]의 ($k$), "기본 성질의 ($k$)"는 [[group-basic-properties|군의 기본 성질]]의 ($k$)이다. $A \subseteq G$이면 $\operatorname{Comm}(A)$는 $G$의 원소 가운데 조건 "어떤 $a, b \in A$에 대하여 $aba^{-1}b^{-1}$과 같다"를 만족하는 것을 모은 집합이므로 $G$의 부분집합이다.

**(1)** $c = aba^{-1}b^{-1}$이면 [[finite-product-in-a-group|군의 유한 곱]]의 (5)와 기본 성질의 (5)에 의해 $c^{-1} = (b^{-1})^{-1}(a^{-1})^{-1}b^{-1}a^{-1} = bab^{-1}a^{-1}$이고, 이것은 $b$와 $a$의 교환자이다. 생성의 정의에 의해 $\langle \operatorname{Comm}(G) \rangle$의 원소는 각 항 $c_i$가 $c_i \in \operatorname{Comm}(G)$이거나 $c_i^{-1} \in \operatorname{Comm}(G)$인 열의 곱이다. 앞 문장에 의해 $c_i^{-1} \in \operatorname{Comm}(G)$이면 $c_i = (c_i^{-1})^{-1} \in \operatorname{Comm}(G)$이므로(기본 성질의 (5)), 이 조건은 "$c_i \in \operatorname{Comm}(G)$"와 같다. 따라서 $\langle \operatorname{Comm}(G) \rangle$는 교환자로 된 열의 곱 전체이다.

$a, b \in G$이면 기본 성질의 (5)에 의해 $a^{-1}b^{-1}ab = a^{-1}b^{-1}(a^{-1})^{-1}(b^{-1})^{-1}$이고, 이것은 $a^{-1}$과 $b^{-1}$의 교환자이므로 $\operatorname{Comm}(G)$에 든다. 거꾸로 $aba^{-1}b^{-1} = (a^{-1})^{-1}(b^{-1})^{-1}(a^{-1})(b^{-1})$은 $x = a^{-1}$, $y = b^{-1}$에 대한 $x^{-1}y^{-1}xy$ 꼴이다. 따라서 두 집합은 같다.

**(2)** $g \in G$라 하고 $c_g : G \to G$를 [[group-action-examples|군의 작용의 예]]의 (4)의 함수, 곧 $c_g(x) = gxg^{-1}$이라 하자. 그 항목의 (4)의 (iii)에 의해 $c_g$는 준동형이다. 교환자의 (4)에 의해 $c_g(aba^{-1}b^{-1}) = c_g(a)c_g(b)c_g(a)^{-1}c_g(b)^{-1}$이고, 이것은 $gag^{-1}$과 $gbg^{-1}$의 교환자이다. 따라서 모든 $g \in G$에서 $gC(G)g^{-1} \subseteq \operatorname{Comm}(G)$이고, 생성의 (9)에 의해 $\langle \operatorname{Comm}(G) \rangle$는 $G$의 정규부분군이다.

**(3)** 교환자의 (5)에 의해 $G/N$이 아벨군인 것은 정확히 $\operatorname{Comm}(G) \subseteq N$일 때이다. $N$은 부분군이므로 생성의 (2)에 의해 $\operatorname{Comm}(G) \subseteq N$인 것은 정확히 $\langle \operatorname{Comm}(G) \rangle \subseteq N$일 때이다. (2)에 의해 $\langle \operatorname{Comm}(G) \rangle$는 정규부분군이고 $\langle \operatorname{Comm}(G) \rangle \subseteq \langle \operatorname{Comm}(G) \rangle$이므로 $G/\langle \operatorname{Comm}(G) \rangle$는 아벨군이다.

**(4)** 교환자의 (2)에 의해 $G$가 아벨군인 것은 정확히 $\operatorname{Comm}(G) \subseteq \{e\}$일 때이다. [[subgroup|부분군]]의 (4)에 의해 $\{e\}$는 부분군이므로 생성의 (2)에 의해 이것은 $\langle \operatorname{Comm}(G) \rangle \subseteq \{e\}$와 같다. 생성의 (1)과 부분군의 (1)에 의해 $e \in \langle \operatorname{Comm}(G) \rangle$이므로 이것은 $\langle \operatorname{Comm}(G) \rangle = \{e\}$와 같다.

**(5)** $y \in \varphi(\operatorname{Comm}(G))$이면 $y = \varphi(aba^{-1}b^{-1})$인 $a, b \in G$가 있고, 교환자의 (4)에 의해 $y = \varphi(a)\varphi(b)\varphi(a)^{-1}\varphi(b)^{-1}$이며 $\varphi(a), \varphi(b) \in \varphi(G)$이므로 $y \in \operatorname{Comm}(\varphi(G))$이다. 거꾸로 $u, v \in \varphi(G)$이면 $u = \varphi(a)$, $v = \varphi(b)$인 $a, b$가 있고, 같은 식으로 $uvu^{-1}v^{-1} = \varphi(aba^{-1}b^{-1}) \in \varphi(\operatorname{Comm}(G))$이다. 따라서 $\varphi(\operatorname{Comm}(G)) = \operatorname{Comm}(\varphi(G))$이고, 생성의 (6)에 의해 $\varphi(\langle \operatorname{Comm}(G) \rangle) = \langle \varphi(\operatorname{Comm}(G)) \rangle = \langle \operatorname{Comm}(\varphi(G)) \rangle$이다. $\varphi(G) \subseteq G'$이므로 $\operatorname{Comm}(\varphi(G)) \subseteq \operatorname{Comm}(G')$이고, 생성의 (4)에 의해 $\langle \operatorname{Comm}(\varphi(G)) \rangle \subseteq \langle \operatorname{Comm}(G') \rangle$이다.

$G'$이 아벨군이면 (4)에 의해 $\langle \operatorname{Comm}(G') \rangle = \{e'\}$($e'$은 $G'$의 항등원)이므로, 앞 문단에 의해 $\varphi(\langle \operatorname{Comm}(G) \rangle) \subseteq \{e'\}$, 곧 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \varphi$이다. (2)에 의해 $\langle \operatorname{Comm}(G) \rangle$는 정규부분군이므로 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)을 쓸 수 있다.

**(6)** 교환자의 (3)에 의해 $a, b \in K$이면 $aba^{-1}b^{-1} \in K$이고 이것은 군 $K$에서 만든 $a$와 $b$의 교환자와 같다. 따라서 $\operatorname{Comm}(K)$는 군 $K$의 교환자 전체의 집합이고 $\operatorname{Comm}(K) \subseteq K$이다. 생성의 (5)에 의해 군 $K$에서 만든 $\langle \operatorname{Comm}(K) \rangle$, 곧 군 $K$의 교환자 부분군은 $G$에서 만든 $\langle \operatorname{Comm}(K) \rangle$와 같다. $K \subseteq L$이면 $\operatorname{Comm}(K)$의 원소 $aba^{-1}b^{-1}$($a, b \in K$)은 $a, b \in L$이므로 $\operatorname{Comm}(L)$에 들고, 생성의 (4)에 의해 $\langle \operatorname{Comm}(K) \rangle \subseteq \langle \operatorname{Comm}(L) \rangle$이다. $L = G$로 두면 마지막 문장이 나온다.

**(7)** $g \in G$이고 $a, b \in N$이라 하자. (2)의 계산에 의해 $g(aba^{-1}b^{-1})g^{-1}$은 $gag^{-1}$과 $gbg^{-1}$의 교환자이고, [[normal-subgroup|정규부분군]]의 정의에 의해 $gag^{-1}, gbg^{-1} \in N$이므로 이 원소는 $\operatorname{Comm}(N)$에 든다. 곧 모든 $g \in G$에서 $gC(N)g^{-1} \subseteq \operatorname{Comm}(N)$이고, 생성의 (9)에 의해 $\langle \operatorname{Comm}(N) \rangle$는 $G$의 정규부분군이다. (6)에 의해 이것은 군 $N$의 교환자 부분군이다. $\blacksquare$
:::

## 예시와 반례

:::example[$S_3$의 교환자 부분군은 $A_3$]
[[alternating-group|교대군]]의 (1)에 의해 $A_3$은 $S_3$의 정규부분군이고, (2)와 [[quotient-group|몫군]]의 (5)에 의해 $|S_3/A_3| = 2$입니다. $2$는 소수이므로([[prime-number|소수]]) [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (3)에 의해 $S_3/A_3$은 순환군이고, [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 아벨군입니다. 따라서 (3)에 의해 $\langle \operatorname{Comm}(S_3) \rangle \subseteq A_3$입니다.

거꾸로 [[cycle-permutation|순환치환]]의 (5)에 의해 호환은 자기 자신이 역원이므로 $(1\ 2)$와 $(1\ 3)$의 교환자는 $(1\ 2)(1\ 3)(1\ 2)(1\ 3)$입니다. 오른쪽부터 $(1\ 3)$, $(1\ 2)$, $(1\ 3)$, $(1\ 2)$를 차례로 적용하면 $1 \to 3 \to 3 \to 1 \to 2$, $2 \to 2 \to 1 \to 3 \to 3$, $3 \to 1 \to 2 \to 2 \to 1$이므로 이 교환자는 $(1\ 2\ 3)$입니다. 순환치환의 (4)에 의해 $(1\ 2\ 3)$의 위수는 $3$이고, [[order-of-cyclic-subgroup|순환 부분군의 원소의 개수]]의 (1)에 의해 $\langle (1\ 2\ 3) \rangle$는 원소를 $3$개 갖습니다. 이것은 $A_3$의 부분군이고(순환 부분군의 (2)) 교대군의 (4)에 의해 $|A_3| = 3$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle (1\ 2\ 3) \rangle = A_3$입니다. 순환 부분군의 (2)에 의해 $A_3 = \langle (1\ 2\ 3) \rangle \subseteq \langle \operatorname{Comm}(S_3) \rangle$이므로 $\langle \operatorname{Comm}(S_3) \rangle = A_3$입니다.
:::

:::counterexample[부분군 $A_3$의 교환자 부분군은 $A_3$보다 작다]
(6)은 $\langle \operatorname{Comm}(K) \rangle \subseteq \langle \operatorname{Comm}(G) \rangle$만 말하고, 같다고는 말하지 않습니다. $K = A_3$이면 $A_3 = \langle (1\ 2\ 3) \rangle$는 [[cyclic-subgroup|순환 부분군]]의 (3)에 의해 아벨군이므로 (4)를 군 $A_3$에 쓰면 그 교환자 부분군은 $\{i\}$입니다. 한편 위 예시에서 $\langle \operatorname{Comm}(S_3) \rangle = A_3$이므로 $\langle \operatorname{Comm}(S_3) \rangle \cap A_3 = A_3$입니다. 부분군 $K$의 교환자 부분군은 $\langle \operatorname{Comm}(G) \rangle \cap K$보다 작을 수 있습니다.
:::

## 확인 질문

:::check[대칭군 $S_X$($X$는 유한집합)의 교환자 부분군은 $A_X$에 포함되는가?]
그렇습니다. [[sign-of-a-permutation|치환의 부호]]의 (1)에 의해 부호 $\operatorname{sgn} : S_X \to \{1, -1\}$은 준동형입니다. [[subgroup-examples|부분군의 예]]의 (3)에 의해 $\{1, -1\}$은 아벨군 $(\mathbb{R} - \{0\}, \cdot)$([[number-groups|수로 이루어진 군]])의 부분군이므로 [[subgroup|부분군]]의 (7)에 의해 아벨군입니다. (5)에 의해 $\langle \operatorname{Comm}(S_X) \rangle \subseteq \operatorname{Ker} \operatorname{sgn}$이고, [[alternating-group|교대군]]의 (1)에 의해 $\operatorname{Ker} \operatorname{sgn} = A_X$입니다.
:::

:::check[정규부분군 $N$으로 나눈 몫군 $G/N$이 아벨군이 되게 하는 $N$ 가운데 가장 작은 것은 무엇인가?]
교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$입니다. (2)에 의해 이것은 정규부분군이고 (3)에 의해 $G/\langle \operatorname{Comm}(G) \rangle$는 아벨군이며, (3)에 의해 $G/N$이 아벨군인 정규부분군 $N$은 모두 $\langle \operatorname{Comm}(G) \rangle$를 포함합니다.
:::
