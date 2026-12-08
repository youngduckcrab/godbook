---
title: 유한생성 아벨군
title_en: Finitely Generated Abelian Group
aliases: [유한 개로 생성되는 아벨군, 아벨군의 꼬임 원소, finitely generated abelian group, torsion elements of an abelian group]
kind: definition
field: ring-theory
msc: ["20K25"]
level: undergrad
summary: 유한 부분집합으로 생성되는 아벨군을 유한생성 아벨군이라 한다. 아벨군을 ℤ-가군으로 보면 유한생성 아벨군은 정확히 유한생성 ℤ-가군이고, 꼬임 원소는 정확히 위수가 유한한 원소이다. 유한 아벨군과 ℤⁿ 은 유한생성이고, 유한생성 아벨군의 준동형의 상과 몫군, 두 유한생성 아벨군의 직곱도 유한생성이다. 두 아벨군의 직곱은 ℤ-가군으로 그 직합과 동형이다.
requires: [cyclic-module-and-annihilator, direct-sum-of-modules, external-direct-product, finite-direct-product, finite-set, finitely-generated-module-is-quotient-of-free, generated-submodule, group, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, image-of-finite-set, module-homomorphism, modules-vector-spaces-and-abelian-groups, number-groups, order-of-an-element, quotient-module, subgroup-generated-by-a-subset, submodule, submodule-examples, torsion-submodule, torsion-subsets-of-abelian-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, 생성원과 유한생성의 정의(번호 없음) p.158, Example 13.1 p.158, Example 13.2 p.159; 4.5 Exercises, 연습문제 31 (p.57); 9.4 Exercises, 연습문제 16 (p.122)"
    checked: original
    note: "출처는 첨수 집합 I 로 첨수를 붙인 원소 {g_i} 가 생성하는 가장 작은 부분군이 G 이면 G 가 {g_i : i ∈ I} 로 생성된다고 하고, 'If there is a finite set {g_i : i ∈ I} that generates G, then G is finitely generated' 라고 정의한다. Example 13.1 은 '모든 유한군은 유한생성'이라 하고 ℤ × ℤ_n 이 {(1, 0), (0, 1)} 로 생성된다고 한다((3)의 (i)과 같은 말이다). 연습문제 4.5.31 은 아벨군에서 위수가 유한한 원소 전체가 부분군임을 보이라 하고 이것을 torsion subgroup 이라 부른다((2)의 부분군 주장과 같다). 반례 '덧셈군 ℚ'는 출처 Example 13.2(p.159)와 같은 대상이다. 출처는 분모들을 나누지 않는 소수 p 를 잡아 1/p 가 생성되지 않음을 보인다. 예시 'ℤ × ℤ₆ 의 꼬임 원소'의 군은 Example 13.1 의 ℤ × ℤ_n 에서 n = 6 인 것이고 같은 생성원 (1, 0), (0, 1) 을 쓴다. 확인 질문 'ℤ₄ × ℤ₆ 에서 꼬임 원소가 아닌 원소가 있는가?'는 연습문제 9.4.16(a)가 원소 (3, 4) 의 위수를 묻는 군 ℤ₄ × ℤ₆ 과 같은 대상이다."
  - ref: macdonald-modern-algebra
    loc: "Generators, Cyclic Groups 장, Generated Subgroups 절의 Generational Wealth 소절: 'Finitely Generated Group'(def-fg-group), source/main.ptx:4013–4018. Intro to Groups 장, Subgroups 절: 'Torsion Subgroups'(exe-torsion-subgroup), 3585–3605. Intro to Modules 장, Modules and Algebras 절: 'Abelian Groups are \\Z-modules'(thm-abelian-groups-are-z-modules), 13518–13540; Module Homomorphisms 절의 Quotient Modules 소절: '\\Z-modules and Quotients'(exe-z-modules-and-quotients), 14203–14208. Bases, Free Modules, Vector Spaces 장, Generated Modules 소절, 14535; 같은 소절의 'Standard Free Module Finitely Generated'(ex-standard-free-module-finitely-generated), 14593–14604; 'Finite Generation and Quotient Modules'(lem-fg-quotient-mod), 14606–14643. Intro to Groups 장, Order and Power 절의 Order 소절: 'Order'(ex-order), 1621–1640"
    checked: original
    note: "출처는 G = ⟨S⟩ 인 유한집합 S 가 있을 때 G 를 finitely generated 라 한다(4016). 'Torsion Subgroups' 는 아벨군에서 위수가 유한한 원소 전체 T 가 부분군임을 보이라는 연습이다. 아벨군과 ℤ-가군이 같은 것이라는 정리의 증명은 출처에 'Coming soon!' 으로만 있고(13518 의 정리), 14205–14206 은 ℤ-가군의 부분가군과 몫가군이 부분군과 몫군과 같은 것이라고 말하며, 14535 는 순환 ℤ-가군이 순환군과 같은 것이라고 말한다. 이 항목의 (1)은 이 말들을 유한생성으로 옮긴 것이다. (3)의 (ii)의 ℤⁿ 이 유한생성이라는 것은 예 'Standard Free Module Finitely Generated'(14596)가 Rⁿ 이 e_1, …, e_n 으로 생성된다고 하는 것을 R = ℤ 에 쓴 것과 같고, (4)의 몫군 부분은 lem-fg-quotient-mod 의 (1)(14612–14614)을 R = ℤ 에 쓴 것과 같다. 반례 '덧셈군 ℚ'의 끝 문장(ℚ 는 꼬임 없는 가군이다)은 예 'Order'(1638)가 덧셈군 ℤ, ℚ, ℝ, ℂ 에서 0 이 아닌 원소의 위수가 무한하다고 하고 각주에서 그런 군을 torsion-free 라 부르는 것과 같은 사실이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$(G, +)$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 [[group|아벨군]]이고 영원을 $0$으로 쓴다고 하자. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 $G$를 $\mathbb{Z}$-가군으로 보고, 그 정수배를 $n \cdot x$ 또는 $nx$로 쓴다. 생성하는 부분군 $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이고, 원소의 위수 $\operatorname{ord}(x)$는 [[order-of-an-element|원소의 위수]]의 것이며, $T_m(G)$는 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 것을 덧셈 표기로 읽은 것이다(곧 $T_m(G) = \{x \in G : m \cdot x = 0\}$). 유한집합은 [[finite-set|유한집합]]의 것이다. $\operatorname{span}_{\mathbb{Z}}$와 유한생성 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이고, 꼬임 원소, $G_{\mathrm{tor}}$, 꼬임 없는 가군, 꼬임 가군은 [[torsion-submodule|꼬임 부분가군]]의 것이다. 준동형과 상 $\varphi(G)$는 [[group-homomorphism|군 준동형]]과 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 것이고, 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. 두 군의 직곱 $G \times H$는 [[external-direct-product|두 군의 직곱]]의 것이고, 직합 $G \oplus H$와 $\mathbb{Z}^n$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이며, 덧셈군 $(\mathbb{Z}_n, +)$는 수로 이루어진 군의 것이다.

**정의.** $G$가 **유한생성 아벨군**(finitely generated abelian group)인 것은 정확히 $G$의 유한 부분집합 $S$로서 $\langle S \rangle = G$인 것이 있을 때이다.

다음이 성립한다.

1. (생성원의 열과 $\mathbb{Z}$-가군)
   - (i) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n$이 $G$의 원소의 열이면 $\operatorname{span}_{\mathbb{Z}}(x_1, \dots, x_n) = \langle \{x_1, \dots, x_n\} \rangle$이다.
   - (ii) 다음 셋은 서로 동치이다. (a) $G$가 유한생성 아벨군이다. (b) $0$ 이상인 정수 $n$과 $G$의 원소의 열 $x_1, \dots, x_n$으로서 $\langle \{x_1, \dots, x_n\} \rangle = G$인 것이 있다. (c) $\mathbb{Z}$-가군 $G$가 유한생성 가군이다. 더 자세히, 열 $x_1, \dots, x_n$에 대하여 $\langle \{x_1, \dots, x_n\} \rangle = G$인 것은 정확히 그 열이 $\mathbb{Z}$-가군 $G$를 생성할 때이다.
   - (iii) $H$가 $G$의 부분군이면, 아벨군 $H$가 유한생성 아벨군인 것은 정확히 $H$가 $\mathbb{Z}$-가군 $G$의 유한생성 부분가군일 때이다.
2. (꼬임 원소와 위수) $x \in G$에 대하여 다음 셋은 서로 동치이다. (a) $x$가 $\mathbb{Z}$-가군 $G$의 꼬임 원소이다. (b) $x$의 위수가 유한하다. (c) 어떤 자연수 $m$에서 $x \in T_m(G)$이다. 따라서 $G_{\mathrm{tor}}$는 위수가 유한한 $G$의 원소 전체의 집합이고, $G$의 부분군이다. $G$가 꼬임 없는 가군인 것은 정확히 $0$이 아닌 $G$의 모든 원소의 위수가 무한할 때이고, $G$가 꼬임 가군인 것은 정확히 $G$의 모든 원소의 위수가 유한할 때이다.
3. (예)
   - (i) 유한 아벨군은 유한생성 아벨군이고 꼬임 가군이다.
   - (ii) $n$이 $0$ 이상인 정수이면 덧셈군 $\mathbb{Z}^n$은 유한생성 아벨군이고 꼬임 없는 가군이다. $n$이 자연수이면 $\mathbb{Z}_n = \langle \{[1]\} \rangle$은 유한생성 아벨군이다.
4. (준동형의 상과 몫군) $(G', +)$도 아벨군이고 $\varphi : G \to G'$이 준동형이라 하자. $G$가 유한생성 아벨군이면 $\varphi(G)$도 유한생성 아벨군이다. 특히 $\varphi$가 전사이면 $G'$도 유한생성 아벨군이고, $G \cong G'$이면 $G$가 유한생성 아벨군인 것은 정확히 $G'$이 유한생성 아벨군일 때이다. 또 $G$가 유한생성 아벨군이고 $H$가 $G$의 부분군이면 몫군 $G/H$는 유한생성 아벨군이다.
5. (두 군의 직곱과 직합) $(H, +)$도 아벨군이라 하자. 각 $x \in G \oplus H$를 $(x_1, x_2) \in G \times H$로 보내는 함수 $G \oplus H \to G \times H$는 군의 동형사상이고 $\mathbb{Z}$-가군의 동형사상이다. 따라서 $\mathbb{Z}$-가군으로 $G \oplus H \cong G \times H$이다. $G$와 $H$가 유한생성 아벨군이면 $G \times H$도 유한생성 아벨군이다.
:::

:::english
Let $(G, +)$ be an abelian group written additively as in the entry on groups of numbers, with zero $0$. By (2) of the entry on modules, vector spaces and abelian groups we regard $G$ as a $\mathbb{Z}$-module and write its integer multiples as $n \cdot x$ or $nx$. The generated subgroup $\langle S \rangle$ is that of the entry on the subgroup generated by a subset, the order $\operatorname{ord}(x)$ is that of the entry on the order of an element, and $T_m(G)$ is that of the entry on the $m$-torsion and $m$-th power subgroups, read additively (so $T_m(G) = \{x \in G : m \cdot x = 0\}$). Finite sets are those of the entry on finite sets. $\operatorname{span}_{\mathbb{Z}}$ and finitely generated modules are those of the entry on generated submodules, and torsion elements, $G_{\mathrm{tor}}$, torsion-free modules and torsion modules are those of the entry on the torsion submodule. Homomorphisms and images $\varphi(G)$ are those of the entries on group homomorphisms and their kernels and images, and isomorphism and $\cong$ that of the entry on isomorphisms of groups. The direct product $G \times H$ of two groups is that of the entry on the direct product of two groups, the direct sum $G \oplus H$ and $\mathbb{Z}^n$ are those of the entry on finite direct sums of modules, and the additive group $(\mathbb{Z}_n, +)$ is that of the entry on groups of numbers.

**Definition.** $G$ is a **finitely generated abelian group** exactly when there is a finite subset $S$ of $G$ with $\langle S \rangle = G$.

The following hold.

1. (Sequences of generators and $\mathbb{Z}$-modules)
   - (i) If $n$ is an integer $\ge 0$ and $x_1, \dots, x_n$ is a sequence of elements of $G$, then $\operatorname{span}_{\mathbb{Z}}(x_1, \dots, x_n) = \langle \{x_1, \dots, x_n\} \rangle$.
   - (ii) The following three are equivalent. (a) $G$ is a finitely generated abelian group. (b) There are an integer $n \ge 0$ and a sequence $x_1, \dots, x_n$ of elements of $G$ with $\langle \{x_1, \dots, x_n\} \rangle = G$. (c) The $\mathbb{Z}$-module $G$ is finitely generated. More precisely, for a sequence $x_1, \dots, x_n$ we have $\langle \{x_1, \dots, x_n\} \rangle = G$ exactly when the sequence generates the $\mathbb{Z}$-module $G$.
   - (iii) If $H$ is a subgroup of $G$, the abelian group $H$ is finitely generated exactly when $H$ is a finitely generated submodule of the $\mathbb{Z}$-module $G$.
2. (Torsion elements and order) For $x \in G$ the following three are equivalent. (a) $x$ is a torsion element of the $\mathbb{Z}$-module $G$. (b) $x$ has finite order. (c) $x \in T_m(G)$ for some natural number $m$. Hence $G_{\mathrm{tor}}$ is the set of all elements of $G$ of finite order, and it is a subgroup of $G$. $G$ is torsion-free exactly when every nonzero element of $G$ has infinite order, and $G$ is a torsion module exactly when every element of $G$ has finite order.
3. (Examples)
   - (i) A finite abelian group is a finitely generated abelian group and a torsion module.
   - (ii) If $n$ is an integer $\ge 0$, the additive group $\mathbb{Z}^n$ is a finitely generated abelian group and torsion-free. If $n$ is a natural number, $\mathbb{Z}_n = \langle \{[1]\} \rangle$ is a finitely generated abelian group.
4. (Images of homomorphisms and quotient groups) Let $(G', +)$ also be an abelian group and $\varphi : G \to G'$ a homomorphism. If $G$ is finitely generated, so is $\varphi(G)$. In particular, if $\varphi$ is surjective then $G'$ is finitely generated, and if $G \cong G'$ then $G$ is finitely generated exactly when $G'$ is. Also, if $G$ is finitely generated and $H$ is a subgroup of $G$, the quotient group $G/H$ is finitely generated.
5. (Direct products and direct sums of two groups) Let $(H, +)$ also be an abelian group. The function $G \oplus H \to G \times H$ sending each $x \in G \oplus H$ to $(x_1, x_2) \in G \times H$ is an isomorphism of groups and an isomorphism of $\mathbb{Z}$-modules. Hence $G \oplus H \cong G \times H$ as $\mathbb{Z}$-modules. If $G$ and $H$ are finitely generated abelian groups, so is $G \times H$.
:::

## 직관

아벨군을 $\mathbb{Z}$-가군으로 보는 순간, 군에서 쓰던 말과 가군에서 쓰던 말이 하나씩 짝을 이룹니다. 부분군은 부분가군, 준동형은 $\mathbb{Z}$-준동형, 몫군은 몫가군이고, 이것은 1단원과 2단원에서 이미 보았습니다. 이 항목은 남은 두 짝을 맞춥니다. "유한 개로 생성된다"는 군에서는 원소와 그 역원을 늘어놓아 더한 것, 가군에서는 정수 계수의 일차결합인데, 아벨군에서는 둘이 같은 것입니다. 원소를 $n$번 더한 것이 곧 $n$을 곱한 것이기 때문입니다. 또 "영이 아닌 정수를 곱해 $0$이 된다"는 꼬임 원소의 조건은 곧 "위수가 유한하다"는 군의 조건입니다.

이 짝 덕분에 3단원부터 6단원까지 유클리드 정역 위에서 세운 정리가 모두 $D = \mathbb{Z}$에서 아벨군의 정리가 됩니다. 다음 항목의 유한생성 아벨군의 기본정리가 그 첫째입니다.

## 증명

:::proof
**(1)의 증명.** (i) $G$는 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 본 $\mathbb{Z}$-가군이므로, [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (iii)에 의해 $\operatorname{span}_{\mathbb{Z}}(x_1, \dots, x_n) = \langle \{x_1, \dots, x_n\} \rangle$이다.

(ii) 마지막 문장은 (i)과 생성한 부분가군의 정의("열이 $G$를 생성한다"는 것은 정확히 $\operatorname{span}_{\mathbb{Z}}(x_1, \dots, x_n) = G$일 때)에서 바로 나온다. 그러면 (b)와 (c)는 같은 말이다. 생성한 부분가군의 (4)의 (i)에 의해 (c)는 "$G$를 생성하는 길이 $n$인 열이 있다"는 뜻이기 때문이다.

(a)에서 (b): $S$가 유한집합이고 $\langle S \rangle = G$라 하자. [[finite-set|유한집합]]의 정의에 의해 $0$ 이상인 정수 $n$과 전단사 $h : \{1, \dots, n\} \to S$가 있다. $x_k = h(k)$로 두면 $h$가 전사이므로 $\{x_1, \dots, x_n\} = S$이고, $\langle \{x_1, \dots, x_n\} \rangle = \langle S \rangle = G$이다.

(b)에서 (a): 정의역이 $\{1, \dots, n\}$이고 $k$에서의 값이 $x_k$인 함수의 치역이 $\{x_1, \dots, x_n\}$이다. $\{1, \dots, n\}$은 유한집합의 (F2)에 의해 유한집합이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $\{x_1, \dots, x_n\}$은 유한집합이고, 이것이 $G$를 생성한다.

(iii) [[submodule|부분가군]]의 (8)에 의해 $H$는 $\mathbb{Z}$-가군 $G$의 부분가군이고, 부분가군의 (2)에 의해 제한한 연산으로 $\mathbb{Z}$-가군이다. 이 스칼라배는 $G$의 정수배를 $H$로 제한한 것이고, $H$의 원소의 정수배를 $H$에서 계산한 것과 $G$에서 계산한 것은 같다(정수배는 덧셈만으로 정해지고 $H$의 덧셈은 $G$의 덧셈을 제한한 것이다). 그래서 가군과 벡터공간·아벨군의 (2)의 (ii)에 의해 이 구조는 아벨군 $H$를 같은 항목의 (2)로 본 $\mathbb{Z}$-가군의 구조와 같다. (ii)를 아벨군 $H$에 쓰면 $H$가 유한생성 아벨군인 것은 정확히 $\mathbb{Z}$-가군 $H$가 유한생성 가군일 때이고, 생성한 부분가군의 (4)의 (iii)에 의해 이것은 정확히 $H$가 $G$의 유한생성 부분가군일 때이다.

**(2)의 증명.** (a)와 (b): [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (9)의 (ii)에 의해, $x$의 위수가 유한하면 $\operatorname{Ann}_{\mathbb{Z}}(x) = \operatorname{ord}(x)\mathbb{Z}$이고 $\operatorname{ord}(x) \ge 1$이므로 $\operatorname{ord}(x) \in \operatorname{Ann}_{\mathbb{Z}}(x)$는 $0$이 아니다. 그래서 $\operatorname{Ann}_{\mathbb{Z}}(x) \ne \{0\}$이고 $x$는 꼬임 원소이다. 위수가 무한하면 $\operatorname{Ann}_{\mathbb{Z}}(x) = \{0\}$이므로 [[torsion-submodule|꼬임 부분가군]]의 정의에 의해 $x$는 꼬임 원소가 아니다.

(b)와 (c): [[order-of-an-element|원소의 위수]]의 (7)에 의해 $x$의 위수가 유한한 것은 정확히 $m \cdot x = 0$인 자연수 $m$이 있을 때이고, $m \cdot x = 0$인 것은 정확히 $x \in T_m(G)$일 때이다.

따라서 $G_{\mathrm{tor}}$는 위수가 유한한 원소 전체의 집합이다. 꼬임 부분가군의 (1)에 의해 이것은 $G$의 부분가군이고, 부분가군의 (8)에 의해 $G$의 부분군이다. 원소의 위수의 (1)에 의해 $0$의 위수는 $1$로 유한하므로, $G_{\mathrm{tor}} = \{0\}$인 것은 정확히 $0$이 아닌 원소의 위수가 모두 무한할 때이고, $G_{\mathrm{tor}} = G$인 것은 정확히 모든 원소의 위수가 유한할 때이다.

**(3)의 증명.** (i) $G$가 유한이면 $S = G$는 유한 부분집합이고 생성하는 부분군의 (4)에 의해 $\langle G \rangle = G$이다. 원소의 위수의 (6)에 의해 $G$의 모든 원소의 위수는 유한하므로 (2)에 의해 $G$는 꼬임 가군이다.

(ii) $n = 0$이면 [[direct-sum-of-modules|가군의 유한 직합]]의 (3)에 의해 $\mathbb{Z}^0$은 영가군이고, 길이 $0$인 열이 생성한 부분가군은 생성한 부분가군의 (2)의 (i)에 의해 $\{0\}$이므로 영가군은 유한생성 가군이다. $n \ge 1$이면 생성한 부분가군의 (4)의 (ii)에 의해 $\mathbb{Z}^n$은 유한생성 가군이다. 두 경우 모두 (1)의 (ii)에 의해 $\mathbb{Z}^n$은 유한생성 아벨군이다. 꼬임 부분가군의 (6)의 (ii)에 의해 $\mathbb{Z}^n$은 꼬임 없는 가군이다. 수로 이루어진 군의 (4)에 의해 $(\mathbb{Z}_n, +)$는 유한 아벨군이므로 (i)에 의해 유한생성 아벨군이다. 또 가군과 벡터공간·아벨군의 (2)의 (iv)에 의해 모든 정수 $a$에서 $a \cdot [1] = [a \cdot 1] = [a]$이므로 $\mathbb{Z}[1] = \mathbb{Z}_n$이고, 생성한 부분가군의 (5)의 (iii)과 생성하는 부분군의 (3)에 의해 $\mathbb{Z}[1] = \langle [1] \rangle = \langle \{[1]\} \rangle$이다.

**(4)의 증명.** $S$가 유한 부분집합이고 $\langle S \rangle = G$라 하자. 생성하는 부분군의 (6)에 의해 $\varphi(G) = \varphi(\langle S \rangle) = \langle \varphi(S) \rangle$이고, 유한집합의 상의 (1)에 의해 $\varphi(S)$는 유한집합이다. 생성하는 부분군의 (5)에 의해 $\langle \varphi(S) \rangle$를 부분군 $\varphi(G)$에서 만들어도 같은 집합이므로, 아벨군 $\varphi(G)$는 유한 부분집합 $\varphi(S)$로 생성된다. $\varphi$가 전사이면 $\varphi(G) = G'$이다. $G \cong G'$이면 [[group-isomorphism|군의 동형]]에 의해 $G$에서 $G'$으로의 동형사상과 $G'$에서 $G$로의 동형사상이 있고, 둘 다 전사인 준동형이므로 두 방향이 모두 나온다.

몫군: $G$가 유한생성이면 (1)의 (ii)에 의해 $\mathbb{Z}$-가군 $G$는 유한생성 가군이고, 부분가군의 (8)에 의해 $H$는 부분가군이다. [[quotient-module|몫가군]]의 (4)의 (i)에 의해 $\mathbb{Z}$-가군 $G/H$는 유한생성 가군이고, 몫가군의 (7)의 (ii)에 의해 이것은 몫군 $G/H$를 가군과 벡터공간·아벨군의 (2)로 본 $\mathbb{Z}$-가군이다. (1)의 (ii)에 의해 몫군 $G/H$는 유한생성 아벨군이다.

**(5)의 증명.** 가군의 유한 직합의 (1)에 의해 덧셈군 $(G \oplus H, +)$는 길이 $2$인 덧셈군의 열 $G, H$의 직곱 $\prod_{i=1}^{2}$과 같은 군이고, [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 각 $x$를 $(x(1), x(2)) = (x_1, x_2)$로 보내는 함수는 이 직곱에서 $G \times H$로의 동형사상이다. $G \times H$는 두 군의 직곱의 (7)에 의해 아벨군이므로 가군과 벡터공간·아벨군의 (2)로 $\mathbb{Z}$-가군으로 보고, [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 이 함수는 $\mathbb{Z}$-가군의 동형사상이다.

$G$와 $H$가 유한생성이면 (1)의 (ii)에 의해 두 $\mathbb{Z}$-가군이 유한생성 가군이고, [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (3)의 (ii)에 의해 $G \oplus H$는 유한생성 가군이다. (1)의 (ii)에 의해 아벨군 $G \oplus H$는 유한생성이고, 앞 문단의 동형사상과 (4)에 의해 $G \times H$도 유한생성 아벨군이다.
:::

## 예시와 반례

:::example[ℤ × ℤ₆ 의 꼬임 원소]
$G = \mathbb{Z} \times \mathbb{Z}_6$이라 합시다. (3)의 (ii)와 (5)에 의해 $G$는 유한생성 아벨군이고, $(1, [0])$과 $(0, [1])$이 $G$를 생성합니다: $(a, [b]) = a \cdot (1, [0]) + b \cdot (0, [1])$입니다. 원소 $(a, [b])$에 자연수 $m$을 곱하면 $(ma, [mb])$이므로, $a \ne 0$이면 첫째 성분 $ma$가 $0$이 아니어서 위수가 무한하고, $a = 0$이면 $6 \cdot (0, [b]) = (0, [6b]) = (0, [0])$이어서 위수가 유한합니다. (2)에 의해
$$
G_{\mathrm{tor}} = \{(0, [b]) : b \in \mathbb{Z}\}
$$
이고 원소가 $6$개입니다. 예를 들어 $(2, [3])$은 꼬임 원소가 아니고 $(0, [3])$은 위수가 $2$인 꼬임 원소입니다.
:::

:::counterexample[덧셈군 ℚ]
유리수의 덧셈군 $\mathbb{Q}$는 유한생성 아벨군이 아닙니다. [[submodule-examples|부분가군의 예]]의 (2)의 (i)에 의해 $\mathbb{Z}$-가군 $\mathbb{Q}$는 유한생성 가군이 아니고, (1)의 (ii)에 의해 아벨군으로도 유한생성이 아닙니다. 한편 $\mathbb{Q}$는 꼬임 없는 가군입니다. $q \ne 0$이고 $n \ne 0$이면 $nq \ne 0$이기 때문입니다. 그래서 "꼬임 없음"만으로는 유한생성이 따라오지 않습니다.
:::

## 확인 질문

:::check[ℤ₄ × ℤ₆ 에서 꼬임 원소가 아닌 원소가 있는가?]
없습니다. $\mathbb{Z}_4 \times \mathbb{Z}_6$은 원소가 $24$개인 유한 아벨군이므로 (3)의 (i)에 의해 꼬임 가군입니다. 실제로 모든 원소 $x$에서 $12 \cdot x = 0$입니다.
:::

:::check[ℤ² 의 부분군 H = {(2a, 3b) : a, b ∈ ℤ} 는 유한생성인가?]
그렇습니다. $(2a, 3b) = a \cdot (2, 0) + b \cdot (0, 3)$이므로 $H = \operatorname{span}_{\mathbb{Z}}((2, 0), (0, 3))$이고, (1)의 (i)에 의해 $H = \langle \{(2, 0), (0, 3)\} \rangle$입니다. 유한 부분집합 $\{(2, 0), (0, 3)\}$이 $H$를 생성합니다.
:::
